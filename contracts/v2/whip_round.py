"""
whip_round.py - Whip Round: many-round tez escrow for public chip-ins
SmartPy v0.24.1 (pinned, same as the other contracts in contracts/v2/)

A whip-round is everyone chipping in to buy one thing. One originated
contract holds many rounds (a match ball ... a Premier League club). Each
round has a payee, a goal, a deadline and its own ledger of chips.

STATUS: written for TESTNET (Shadownet) first. Not audited. Not approved
for mainnet. Only Mike signs an origination, at his own computer.

Properties this contract is built to hold
=========================================
1. Tez leaves the contract only two ways:
     - pay_out:   to the round's payee, exactly `raised`, at most once,
                  only after the deadline and only if raised >= goal;
     - take_back: to the original contributor (sp.sender), exactly the
                  amount recorded for them in that round, then zeroed.
   There is no other sp.transfer/sp.send in the contract, no default
   entrypoint, no admin withdraw, no fee, and no set_delegate.
2. The admin cannot change a round's payee, goal, deadline or min_chip
   after create_round. No entrypoint writes those fields again.
3. Accounting: for every round, `raised` == the sum of its chips entries
   while the round is open or cancelled (take_back lowers both by the same
   amount). So sp.balance == sum of `raised` over rounds that are not
   paid (open + cancelled). Every entrypoint reads and writes only the one
   round named by its round_id, so one round cannot touch another's tez.
   (If someone originates the contract WITH a starting balance, balance
   exceeds that sum by exactly that amount, forever; originate with 0.)
4. A contributor can always get their tez back, except when the round was
   paid out after meeting its goal at the deadline:
     - before the deadline, while open: always;
     - at/after the deadline, while open: if raised < goal;
     - cancelled: always (the admin's only lever on money is cancel, and
       cancel can only send money back toward contributors);
     - paid: never (the pot went to the payee).
   Edge: at/after the deadline with raised >= goal but before anyone has
   called pay_out, a contributor cannot take back; anyone can call pay_out,
   and the admin can still cancel.

Time rule (one clock, no overlap)
---------------------------------
  now <  deadline : chip_in allowed, take_back allowed, pay_out refused
  now >= deadline : chip_in refused, pay_out allowed if goal met,
                    take_back allowed if goal missed
At exactly the deadline second the round is closed (">=" side).

Tezos-specific traps and how they are handled
=============================================
- Failing recipient. On Tezos an outgoing transfer is executed after the
  entrypoint finishes; if the recipient's default entrypoint fails, the
  WHOLE operation reverts (storage changes included). Because refunds are
  pull-based (each contributor calls take_back for themselves), a
  contributor whose contract refuses tez only blocks their own refund,
  never anyone else's.
- Payee that cannot receive. create_round refuses a payee address with no
  `unit` default entrypoint (WR_PAYEE_CANNOT_RECEIVE). A payee contract
  can still fail at pay-out time (its code fails or it was built to
  refuse). Then pay_out reverts and the round stays open with the tez in
  it. Contributors cannot take back (goal was met), so the remedy is the
  admin's cancel_round, after which everyone takes back. If the admin key
  is lost too, those tez stay locked. See DEPLOY_NOTES_WHIP_ROUND.md.
- Zero-amount transfers. Michelson refuses a 0-tez transfer to an
  implicit account. goal > 0 makes pay_out's amount > 0; take_back refuses
  an empty entry (WR_NOTHING_TO_TAKE); min_chip must be > 0, so a 0-tez
  chip_in is refused.
- Mutez underflow/overflow. take_back asserts amount <= raised and then
  subtracts with sp.sub_mutez(...).unwrap_some (fails WR_ACCOUNTING, never
  wraps); the exact-zero case is set directly (see the note in take_back
  about a SmartPy simulator quirk). Michelson mutez addition fails on
  overflow by itself.
- Unknown round id. Every lookup is .get(id, error="WR_NO_SUCH_ROUND").
- Re-entrancy. Michelson runs an entrypoint to completion, commits storage,
  then runs the emitted operations. take_back deletes the chip entry and
  lowers `raised` before the refund runs, and pay_out marks the round paid
  before the payout runs, so a recipient that calls back in sees the
  already-updated storage (nothing to take / round paid). There is no
  "call out mid-function" in Michelson, so the Solidity-style trap does not
  exist; the residual case is a recipient that calls back and fails, which
  reverts its own operation only.
- Tez sent where it should not go. Every entrypoint except chip_in asserts
  sp.amount == 0 (WR_NO_TEZ). There is no %default entrypoint, so a plain
  transfer to the KT1 does not type-check and is refused by the protocol.
- Delegation. The contract has no SET_DELEGATE, so it can never be
  delegated and baking/staking rewards never mix into the balance.

Error codes
===========
  WR_NOT_ADMIN, WR_NOT_PENDING_ADMIN, WR_PAUSED, WR_NO_TEZ,
  WR_NO_SUCH_ROUND, WR_BAD_GOAL, WR_BAD_MIN_CHIP, WR_BAD_DEADLINE,
  WR_PAYEE_IS_SELF, WR_PAYEE_CANNOT_RECEIVE, WR_ROUND_NOT_OPEN,
  WR_ROUND_CLOSED, WR_CHIP_TOO_SMALL, WR_TOO_EARLY, WR_GOAL_NOT_MET,
  WR_GOAL_MET, WR_ROUND_PAID, WR_NOTHING_TO_TAKE, WR_ACCOUNTING

COMPILE + TEST (no network, no keys):
  python3 -m venv /tmp/sp && /tmp/sp/bin/pip install smartpy-tezos==0.24.1
  mkdir -p /tmp/wr && cd /tmp/wr && /tmp/sp/bin/python /abs/contracts/v2/whip_round.py
  Exit 0 = every scenario assertion passed. Output: ./whip_round/
  Copy step_*_cont_0_contract.{json,tz} + _storage.{json,tz} of the first
  scenario into contracts/build/whip_round/.
"""

import smartpy as sp


@sp.module
def m():
    # SmartPy IDE imports user code as `import main`; name the module `m`.

    Round: type = sp.record(
        payee=sp.address,
        goal=sp.mutez,
        deadline=sp.timestamp,
        raised=sp.mutez,
        min_chip=sp.mutez,
        state=sp.nat,
        meta=sp.bytes,
    )

    class WhipRound(sp.Contract):
        """Escrow for many independent chip-in rounds. See module docstring.

        Round.state: 0 = open, 1 = paid, 2 = cancelled.
        """

        def __init__(self, admin, metadata):
            self.data.admin = admin
            self.data.pending_admin = sp.cast(None, sp.option[sp.address])
            self.data.paused = False
            self.data.next_round_id = sp.nat(0)
            self.data.rounds = sp.cast(sp.big_map(), sp.big_map[sp.nat, Round])
            self.data.chips = sp.cast(
                sp.big_map(), sp.big_map[sp.pair[sp.nat, sp.address], sp.mutez]
            )
            self.data.metadata = sp.cast(metadata, sp.big_map[sp.string, sp.bytes])

        # ------------------------------------------------------------------
        # Admin: rounds
        # ------------------------------------------------------------------

        @sp.entrypoint
        def create_round(self, payee, goal, deadline, min_chip, meta):
            sp.cast(payee, sp.address)
            sp.cast(goal, sp.mutez)
            sp.cast(deadline, sp.timestamp)
            sp.cast(min_chip, sp.mutez)
            sp.cast(meta, sp.bytes)
            assert sp.amount == sp.mutez(0), "WR_NO_TEZ"
            assert sp.sender == self.data.admin, "WR_NOT_ADMIN"
            assert not self.data.paused, "WR_PAUSED"
            assert goal > sp.mutez(0), "WR_BAD_GOAL"
            assert min_chip > sp.mutez(0), "WR_BAD_MIN_CHIP"
            assert min_chip <= goal, "WR_BAD_MIN_CHIP"
            assert deadline > sp.now, "WR_BAD_DEADLINE"
            # At most two years (2 * 365 days) out.
            assert deadline <= sp.add_seconds(sp.now, 63_072_000), "WR_BAD_DEADLINE"
            assert payee != sp.self_address, "WR_PAYEE_IS_SELF"
            assert sp.contract(sp.unit, payee).is_some(), "WR_PAYEE_CANNOT_RECEIVE"

            self.data.rounds[self.data.next_round_id] = sp.record(
                payee=payee,
                goal=goal,
                deadline=deadline,
                raised=sp.mutez(0),
                min_chip=min_chip,
                state=0,
                meta=meta,
            )
            self.data.next_round_id += 1

        @sp.entrypoint
        def cancel_round(self, round_id):
            sp.cast(round_id, sp.nat)
            assert sp.amount == sp.mutez(0), "WR_NO_TEZ"
            assert sp.sender == self.data.admin, "WR_NOT_ADMIN"
            r = self.data.rounds.get(round_id, error="WR_NO_SUCH_ROUND")
            assert r.state == 0, "WR_ROUND_NOT_OPEN"
            r.state = 2
            self.data.rounds[round_id] = r

        # ------------------------------------------------------------------
        # Anyone: money in, money out
        # ------------------------------------------------------------------

        @sp.entrypoint
        def chip_in(self, round_id):
            sp.cast(round_id, sp.nat)
            assert not self.data.paused, "WR_PAUSED"
            r = self.data.rounds.get(round_id, error="WR_NO_SUCH_ROUND")
            assert r.state == 0, "WR_ROUND_NOT_OPEN"
            assert sp.now < r.deadline, "WR_ROUND_CLOSED"
            assert sp.amount >= r.min_chip, "WR_CHIP_TOO_SMALL"

            key = (round_id, sp.sender)
            self.data.chips[key] = self.data.chips.get(key, default=sp.mutez(0)) + sp.amount
            r.raised += sp.amount
            self.data.rounds[round_id] = r

        @sp.entrypoint
        def pay_out(self, round_id):
            sp.cast(round_id, sp.nat)
            assert sp.amount == sp.mutez(0), "WR_NO_TEZ"
            r = self.data.rounds.get(round_id, error="WR_NO_SUCH_ROUND")
            assert r.state == 0, "WR_ROUND_NOT_OPEN"
            assert sp.now >= r.deadline, "WR_TOO_EARLY"
            assert r.raised >= r.goal, "WR_GOAL_NOT_MET"

            # Mark paid BEFORE the transfer is emitted (it runs after this
            # entrypoint commits anyway). `raised` is kept as the record of
            # what was paid.
            r.state = 1
            self.data.rounds[round_id] = r
            sp.transfer(
                (),
                r.raised,
                sp.contract(sp.unit, r.payee).unwrap_some(error="WR_PAYEE_CANNOT_RECEIVE"),
            )

        @sp.entrypoint
        def take_back(self, round_id):
            sp.cast(round_id, sp.nat)
            assert sp.amount == sp.mutez(0), "WR_NO_TEZ"
            r = self.data.rounds.get(round_id, error="WR_NO_SUCH_ROUND")
            assert r.state != 1, "WR_ROUND_PAID"
            if r.state == 0:
                if sp.now >= r.deadline:
                    # Deadline passed: only a missed goal frees the tez.
                    assert r.raised < r.goal, "WR_GOAL_MET"
            # state == 2 (cancelled): always allowed.

            key = (round_id, sp.sender)
            amount = self.data.chips.get(key, default=sp.mutez(0))
            assert amount > sp.mutez(0), "WR_NOTHING_TO_TAKE"

            # Pull pattern: zero the entry and lower `raised` first.
            del self.data.chips[key]
            assert amount <= r.raised, "WR_ACCOUNTING"
            # The exact-zero case is set directly: SmartPy 0.24.1 and 0.25.3
            # test interpreters return None for sub_mutez(x, x), although
            # Michelson's SUB_MUTEZ returns Some 0. This branch is correct
            # under both, so the tests exercise the same logic the chain runs.
            if amount == r.raised:
                r.raised = sp.mutez(0)
            else:
                r.raised = sp.sub_mutez(r.raised, amount).unwrap_some(error="WR_ACCOUNTING")
            self.data.rounds[round_id] = r
            sp.transfer(
                (),
                amount,
                sp.contract(sp.unit, sp.sender).unwrap_some(error="WR_CANNOT_REFUND"),
            )

        # ------------------------------------------------------------------
        # Admin: pause and two-step hand-over
        # ------------------------------------------------------------------

        @sp.entrypoint
        def set_paused(self, paused):
            sp.cast(paused, sp.bool)
            assert sp.amount == sp.mutez(0), "WR_NO_TEZ"
            assert sp.sender == self.data.admin, "WR_NOT_ADMIN"
            self.data.paused = paused

        @sp.entrypoint
        def propose_admin(self, candidate):
            sp.cast(candidate, sp.address)
            assert sp.amount == sp.mutez(0), "WR_NO_TEZ"
            assert sp.sender == self.data.admin, "WR_NOT_ADMIN"
            self.data.pending_admin = sp.Some(candidate)

        @sp.entrypoint
        def accept_admin(self):
            assert sp.amount == sp.mutez(0), "WR_NO_TEZ"
            pending = self.data.pending_admin.unwrap_some(error="WR_NOT_PENDING_ADMIN")
            assert sp.sender == pending, "WR_NOT_PENDING_ADMIN"
            self.data.admin = pending
            self.data.pending_admin = None

        # ------------------------------------------------------------------
        # Views (on-chain; also callable off-chain through any RPC/TzKT)
        # ------------------------------------------------------------------

        @sp.onchain_view()
        def get_round(self, round_id):
            sp.cast(round_id, sp.nat)
            return self.data.rounds.get(round_id, error="WR_NO_SUCH_ROUND")

        @sp.onchain_view()
        def get_chip(self, params):
            sp.cast(params, sp.record(round_id=sp.nat, contributor=sp.address))
            return self.data.chips.get(
                (params.round_id, params.contributor), default=sp.mutez(0)
            )


@sp.module
def wr_test():
    # Test-only helper. A contract wallet that can chip in, take back, pay
    # out, refuse incoming tez, or try to re-enter take_back on refund.

    class Wallet(sp.Contract):
        def __init__(self):
            self.data.received = sp.mutez(0)
            self.data.refuse = False
            self.data.reenter = sp.cast(None, sp.option[sp.pair[sp.address, sp.nat]])

        @sp.entrypoint
        def default(self):
            assert not self.data.refuse, "WALLET_REFUSES"
            self.data.received += sp.amount
            if self.data.reenter.is_some():
                pair = self.data.reenter.unwrap_some()
                h = sp.contract(sp.nat, sp.fst(pair), entrypoint="take_back").unwrap_some()
                sp.transfer(sp.snd(pair), sp.mutez(0), h)

        @sp.entrypoint
        def set_refuse(self, refuse):
            sp.cast(refuse, sp.bool)
            self.data.refuse = refuse

        @sp.entrypoint
        def set_reenter(self, reenter):
            sp.cast(reenter, sp.option[sp.pair[sp.address, sp.nat]])
            self.data.reenter = reenter

        @sp.entrypoint
        def chip(self, target, round_id):
            sp.cast(target, sp.address)
            sp.cast(round_id, sp.nat)
            h = sp.contract(sp.nat, target, entrypoint="chip_in").unwrap_some()
            sp.transfer(round_id, sp.amount, h)

        @sp.entrypoint
        def take(self, target, round_id):
            sp.cast(target, sp.address)
            sp.cast(round_id, sp.nat)
            h = sp.contract(sp.nat, target, entrypoint="take_back").unwrap_some()
            sp.transfer(round_id, sp.mutez(0), h)

        @sp.entrypoint
        def poke_default(self, target):
            # Try a plain tez transfer to `target` (its %default).
            sp.cast(target, sp.address)
            h = sp.contract(sp.unit, target).unwrap_some(error="NO_DEFAULT_ENTRYPOINT")
            sp.transfer((), sp.amount, h)

    class NoDefault(sp.Contract):
        # A contract with no unit default: cannot be a payee.
        def __init__(self):
            self.data.x = sp.nat(0)

        @sp.entrypoint
        def a(self, x):
            sp.cast(x, sp.nat)
            self.data.x = x

        @sp.entrypoint
        def b(self, x):
            sp.cast(x, sp.nat)
            self.data.x = x + 1




# ===========================================================================
# Test scenarios (run: python whip_round.py; exit 0 = all assertions passed)
# ===========================================================================
if "main" in __name__:
    import random

    TEZ = sp.tez
    BASE = sp.timestamp_from_utc(2026, 12, 17, 0, 0, 0)
    DAY = 24 * 3600
    PLACEHOLDER_META = "ipfs://PLACEHOLDER-TZIP16"

    def label(text):
        return sp.scenario_utils.bytes_of_string(text)

    def originate(sc, admin):
        c = m.WhipRound(
            admin=admin.address,
            metadata=sp.scenario_utils.metadata_of_url(PLACEHOLDER_META),
        )
        sc += c
        return c

    def check_balance(sc, c, unpaid_ids):
        # Property 3: balance == sum(raised) over rounds that are not paid.
        total = sp.mutez(0)
        for i in unpaid_ids:
            total = total + c.data.rounds[i].raised
        sc.verify(c.balance == total)

    def new_round(c, admin, payee, goal, deadline, min_chip=TEZ(1), name="round", now=BASE):
        c.create_round(
            payee=payee,
            goal=goal,
            deadline=deadline,
            min_chip=min_chip,
            meta=label(name),
            _sender=admin,
            _now=now,
        )

    # -----------------------------------------------------------------------
    # First scenario is origination only: its step_*_cont_0 files are the
    # compiled artifacts copied to contracts/build/whip_round/.
    # -----------------------------------------------------------------------
    @sp.add_test()
    def compile_only():
        sc = sp.test_scenario("whip_round", [m, wr_test])
        sc.h1("Whip Round - origination artifact")
        admin = sp.test_account("Admin")
        originate(sc, admin)

    @sp.add_test()
    def happy_path():
        sc = sp.test_scenario("whip_round_happy", [m, wr_test])
        sc.h1("Happy path: three contributors, goal met, pay-out after deadline")
        admin = sp.test_account("Admin")
        alice = sp.test_account("Alice")
        bob = sp.test_account("Bob")
        carol = sp.test_account("Carol")
        c = originate(sc, admin)
        payee = wr_test.Wallet()
        sc += payee

        dl = BASE.add_days(1)
        new_round(c, admin, payee.address, TEZ(10), dl, name="match ball")
        sc.verify(c.data.next_round_id == 1)
        sc.verify(c.data.rounds[0].state == 0)

        c.chip_in(0, _sender=alice, _amount=TEZ(3), _now=BASE.add_seconds(10))
        check_balance(sc, c, [0])
        c.chip_in(0, _sender=bob, _amount=TEZ(4), _now=BASE.add_seconds(20))
        check_balance(sc, c, [0])
        c.chip_in(0, _sender=carol, _amount=TEZ(5), _now=BASE.add_seconds(30))
        check_balance(sc, c, [0])
        # Goal (10) already passed; still accepted until the deadline.
        c.chip_in(0, _sender=alice, _amount=TEZ(1), _now=BASE.add_seconds(40))
        sc.verify(c.data.rounds[0].raised == TEZ(13))
        sc.verify(c.data.chips[(0, alice.address)] == TEZ(4))
        sc.verify(c.get_round(0).raised == TEZ(13))
        sc.verify(c.get_chip(sp.record(round_id=0, contributor=alice.address)) == TEZ(4))
        sc.verify(c.get_chip(sp.record(round_id=0, contributor=admin.address)) == sp.mutez(0))
        check_balance(sc, c, [0])

        sc.h2("Pay-out before the deadline fails, even one second before")
        c.pay_out(0, _sender=carol, _now=dl.add_seconds(-1), _valid=False, _exception="WR_TOO_EARLY")

        sc.h2("At exactly the deadline second: chip_in closed, pay_out open")
        c.chip_in(0, _sender=bob, _amount=TEZ(1), _now=dl, _valid=False, _exception="WR_ROUND_CLOSED")
        c.take_back(0, _sender=alice, _now=dl, _valid=False, _exception="WR_GOAL_MET")
        c.pay_out(0, _sender=carol, _now=dl)
        sc.verify(payee.data.received == TEZ(13))
        sc.verify(payee.balance == TEZ(13))
        sc.verify(c.balance == sp.mutez(0))
        sc.verify(c.data.rounds[0].state == 1)
        check_balance(sc, c, [])

        sc.h2("Pay-out twice fails; take_back and cancel after paid fail")
        c.pay_out(0, _sender=carol, _now=dl.add_days(1), _valid=False, _exception="WR_ROUND_NOT_OPEN")
        c.take_back(0, _sender=alice, _now=dl.add_days(1), _valid=False, _exception="WR_ROUND_PAID")
        c.cancel_round(0, _sender=admin, _now=dl.add_days(1), _valid=False, _exception="WR_ROUND_NOT_OPEN")
        sc.verify(payee.balance == TEZ(13))

    @sp.add_test()
    def goal_missed_and_early_take_back():
        sc = sp.test_scenario("whip_round_missed", [m, wr_test])
        admin = sp.test_account("Admin")
        alice = sp.test_account("Alice")
        bob = sp.test_account("Bob")
        payee = sp.test_account("Payee")
        c = originate(sc, admin)
        wa = wr_test.Wallet()
        wb = wr_test.Wallet()
        sc += wa
        sc += wb

        sc.h1("Goal missed: everyone takes back, balances exact")
        dl = BASE.add_days(2)
        new_round(c, admin, payee.address, TEZ(10), dl)
        wa.chip(target=c.address, round_id=0, _sender=alice, _amount=TEZ(2), _now=BASE.add_seconds(1))
        wb.chip(target=c.address, round_id=0, _sender=bob, _amount=TEZ(3), _now=BASE.add_seconds(2))
        sc.verify(c.data.chips[(0, wa.address)] == TEZ(2))
        sc.verify(wa.balance == sp.mutez(0))
        check_balance(sc, c, [0])

        c.pay_out(0, _sender=alice, _now=dl, _valid=False, _exception="WR_GOAL_NOT_MET")
        wa.take(target=c.address, round_id=0, _sender=alice, _now=dl)
        sc.verify(wa.balance == TEZ(2))
        sc.verify(c.data.rounds[0].raised == TEZ(3))
        check_balance(sc, c, [0])
        wb.take(target=c.address, round_id=0, _sender=bob, _now=dl.add_seconds(5))
        sc.verify(wb.balance == TEZ(3))
        sc.verify(c.balance == sp.mutez(0))
        check_balance(sc, c, [0])

        sc.h2("Second take-back fails")
        wa.take(target=c.address, round_id=0, _sender=alice, _now=dl.add_seconds(9), _valid=False)
        c.take_back(0, _sender=alice, _now=dl, _valid=False, _exception="WR_NOTHING_TO_TAKE")
        sc.verify(wa.balance == TEZ(2))

        sc.h1("Early take-back before the deadline lowers raised")
        dl1 = BASE.add_days(3)
        new_round(c, admin, payee.address, TEZ(10), dl1)
        c.chip_in(1, _sender=alice, _amount=TEZ(6), _now=BASE.add_seconds(1))
        c.chip_in(1, _sender=bob, _amount=TEZ(5), _now=BASE.add_seconds(2))
        sc.verify(c.data.rounds[1].raised == TEZ(11))
        # Goal was met, but before the deadline anyone may still leave.
        c.take_back(1, _sender=alice, _now=BASE.add_seconds(3))
        sc.verify(c.data.rounds[1].raised == TEZ(5))
        sc.verify(c.get_chip(sp.record(round_id=1, contributor=alice.address)) == sp.mutez(0))
        check_balance(sc, c, [0, 1])
        # Rejoin with less.
        c.chip_in(1, _sender=alice, _amount=TEZ(2), _now=BASE.add_seconds(4))
        sc.verify(c.data.rounds[1].raised == TEZ(7))
        c.pay_out(1, _sender=bob, _now=dl1, _valid=False, _exception="WR_GOAL_NOT_MET")
        c.take_back(1, _sender=alice, _now=dl1)
        c.take_back(1, _sender=bob, _now=dl1)
        sc.verify(c.balance == sp.mutez(0))
        check_balance(sc, c, [0, 1])

    @sp.add_test()
    def cancel_admin_pause():
        sc = sp.test_scenario("whip_round_admin", [m, wr_test])
        admin = sp.test_account("Admin")
        alice = sp.test_account("Alice")
        bob = sp.test_account("Bob")
        carol = sp.test_account("Carol")
        payee = sp.test_account("Payee")
        c = originate(sc, admin)
        dl = BASE.add_days(1)

        sc.h1("Non-admin cannot create or cancel")
        c.create_round(
            payee=payee.address, goal=TEZ(5), deadline=dl, min_chip=TEZ(1), meta=label("x"),
            _sender=alice, _now=BASE, _valid=False, _exception="WR_NOT_ADMIN",
        )
        new_round(c, admin, payee.address, TEZ(5), dl)
        c.cancel_round(0, _sender=alice, _now=BASE, _valid=False, _exception="WR_NOT_ADMIN")

        sc.h1("Cancel after goal met at the deadline, then refunds")
        c.chip_in(0, _sender=alice, _amount=TEZ(3), _now=BASE.add_seconds(1))
        c.chip_in(0, _sender=bob, _amount=TEZ(4), _now=BASE.add_seconds(2))
        c.cancel_round(0, _sender=admin, _now=dl.add_seconds(60))
        sc.verify(c.data.rounds[0].state == 2)
        c.pay_out(0, _sender=bob, _now=dl.add_seconds(61), _valid=False, _exception="WR_ROUND_NOT_OPEN")
        c.chip_in(0, _sender=carol, _amount=TEZ(1), _now=BASE.add_seconds(3), _valid=False, _exception="WR_ROUND_NOT_OPEN")
        c.cancel_round(0, _sender=admin, _now=dl.add_seconds(62), _valid=False, _exception="WR_ROUND_NOT_OPEN")
        c.take_back(0, _sender=alice, _now=dl.add_days(400))
        c.take_back(0, _sender=bob, _now=dl.add_days(400))
        c.take_back(0, _sender=carol, _now=dl.add_days(400), _valid=False, _exception="WR_NOTHING_TO_TAKE")
        sc.verify(c.balance == sp.mutez(0))
        check_balance(sc, c, [0])

        sc.h1("Pause blocks chip_in and create, not take_back or a due pay_out")
        dl2 = BASE.add_days(5)
        new_round(c, admin, payee.address, TEZ(10), dl2)  # round 1: will miss
        new_round(c, admin, payee.address, TEZ(2), dl2)  # round 2: will meet
        c.chip_in(1, _sender=alice, _amount=TEZ(3), _now=BASE.add_seconds(10))
        c.chip_in(2, _sender=bob, _amount=TEZ(2), _now=BASE.add_seconds(11))
        c.set_paused(True, _sender=bob, _valid=False, _exception="WR_NOT_ADMIN")
        c.set_paused(True, _sender=admin)
        c.chip_in(1, _sender=carol, _amount=TEZ(1), _now=BASE.add_seconds(12), _valid=False, _exception="WR_PAUSED")
        c.create_round(
            payee=payee.address, goal=TEZ(5), deadline=dl2, min_chip=TEZ(1), meta=label("x"),
            _sender=admin, _now=BASE, _valid=False, _exception="WR_PAUSED",
        )
        c.take_back(1, _sender=alice, _now=BASE.add_seconds(13))
        c.pay_out(2, _sender=carol, _now=dl2)
        sc.verify(c.data.rounds[2].state == 1)
        c.set_paused(False, _sender=admin)
        check_balance(sc, c, [0, 1])

        sc.h1("Tez sent to a non-payable entrypoint is rejected")
        c.cancel_round(1, _sender=admin, _amount=sp.mutez(1), _now=BASE, _valid=False, _exception="WR_NO_TEZ")
        c.take_back(1, _sender=alice, _amount=sp.mutez(1), _now=BASE, _valid=False, _exception="WR_NO_TEZ")
        c.pay_out(1, _sender=alice, _amount=sp.mutez(1), _now=dl2, _valid=False, _exception="WR_NO_TEZ")
        c.set_paused(False, _sender=admin, _amount=sp.mutez(1), _valid=False, _exception="WR_NO_TEZ")
        c.propose_admin(bob.address, _sender=admin, _amount=sp.mutez(1), _valid=False, _exception="WR_NO_TEZ")
        c.accept_admin(_sender=bob, _amount=sp.mutez(1), _valid=False, _exception="WR_NO_TEZ")
        c.create_round(
            payee=payee.address, goal=TEZ(5), deadline=dl2, min_chip=TEZ(1), meta=label("x"),
            _sender=admin, _amount=TEZ(1), _now=BASE, _valid=False, _exception="WR_NO_TEZ",
        )
        w = wr_test.Wallet()
        sc += w
        w.poke_default(c.address, _sender=alice, _amount=TEZ(1), _valid=False, _exception="NO_DEFAULT_ENTRYPOINT")
        sc.verify(c.balance == sp.mutez(0))

        sc.h1("Admin transfer is two-step")
        c.accept_admin(_sender=bob, _valid=False, _exception="WR_NOT_PENDING_ADMIN")
        c.propose_admin(bob.address, _sender=alice, _valid=False, _exception="WR_NOT_ADMIN")
        c.propose_admin(bob.address, _sender=admin)
        sc.verify(c.data.admin == admin.address)
        c.set_paused(True, _sender=bob, _valid=False, _exception="WR_NOT_ADMIN")
        c.accept_admin(_sender=carol, _valid=False, _exception="WR_NOT_PENDING_ADMIN")
        c.accept_admin(_sender=bob)
        sc.verify(c.data.admin == bob.address)
        sc.verify(c.data.pending_admin.is_none())
        c.set_paused(True, _sender=admin, _valid=False, _exception="WR_NOT_ADMIN")
        c.set_paused(True, _sender=bob)
        sc.verify(c.data.paused)

    @sp.add_test()
    def validation_and_min_chip():
        sc = sp.test_scenario("whip_round_validation", [m, wr_test])
        admin = sp.test_account("Admin")
        alice = sp.test_account("Alice")
        payee = sp.test_account("Payee")
        c = originate(sc, admin)
        nd = wr_test.NoDefault()
        sc += nd
        dl = BASE.add_days(1)

        def bad(goal, deadline, min_chip, err, p=payee.address):
            c.create_round(
                payee=p, goal=goal, deadline=deadline, min_chip=min_chip, meta=label("x"),
                _sender=admin, _now=BASE, _valid=False, _exception=err,
            )

        sc.h1("create_round guards")
        bad(sp.mutez(0), dl, sp.mutez(0), "WR_BAD_GOAL")
        bad(TEZ(5), dl, sp.mutez(0), "WR_BAD_MIN_CHIP")
        bad(TEZ(5), dl, TEZ(6), "WR_BAD_MIN_CHIP")
        bad(TEZ(5), BASE, TEZ(1), "WR_BAD_DEADLINE")
        bad(TEZ(5), BASE.add_seconds(-1), TEZ(1), "WR_BAD_DEADLINE")
        bad(TEZ(5), BASE.add_seconds(63_072_001), TEZ(1), "WR_BAD_DEADLINE")
        bad(TEZ(5), dl, TEZ(1), "WR_PAYEE_IS_SELF", p=c.address)
        bad(TEZ(5), dl, TEZ(1), "WR_PAYEE_CANNOT_RECEIVE", p=nd.address)
        # Exactly two years is allowed.
        new_round(c, admin, payee.address, TEZ(5), BASE.add_seconds(63_072_000), min_chip=TEZ(2))
        sc.verify(c.data.next_round_id == 1)

        sc.h1("Unknown round id")
        c.chip_in(7, _sender=alice, _amount=TEZ(2), _now=BASE, _valid=False, _exception="WR_NO_SUCH_ROUND")
        c.take_back(7, _sender=alice, _now=BASE, _valid=False, _exception="WR_NO_SUCH_ROUND")
        c.pay_out(7, _sender=alice, _now=BASE, _valid=False, _exception="WR_NO_SUCH_ROUND")
        c.cancel_round(7, _sender=admin, _now=BASE, _valid=False, _exception="WR_NO_SUCH_ROUND")

        sc.h1("Minimum chip and zero-amount calls")
        c.chip_in(0, _sender=alice, _amount=sp.mutez(0), _now=BASE, _valid=False, _exception="WR_CHIP_TOO_SMALL")
        c.chip_in(0, _sender=alice, _amount=sp.mutez(1_999_999), _now=BASE, _valid=False, _exception="WR_CHIP_TOO_SMALL")
        c.chip_in(0, _sender=alice, _amount=TEZ(2), _now=BASE)
        sc.verify(c.data.rounds[0].raised == TEZ(2))
        c.take_back(0, _sender=payee, _now=BASE, _valid=False, _exception="WR_NOTHING_TO_TAKE")
        check_balance(sc, c, [0])

    @sp.add_test()
    def recipient_traps():
        sc = sp.test_scenario("whip_round_traps", [m, wr_test])
        admin = sp.test_account("Admin")
        alice = sp.test_account("Alice")
        bob = sp.test_account("Bob")
        c = originate(sc, admin)
        pw = wr_test.Wallet()  # payee that will refuse
        wx = wr_test.Wallet()  # contributor that will refuse
        wr = wr_test.Wallet()  # contributor that re-enters
        sc += pw
        sc += wx
        sc += wr
        dl = BASE.add_days(1)

        sc.h1("Payee that refuses tez: pay_out reverts, admin cancel rescues")
        new_round(c, admin, pw.address, TEZ(4), dl)
        c.chip_in(0, _sender=alice, _amount=TEZ(5), _now=BASE)
        pw.set_refuse(True)
        c.pay_out(0, _sender=bob, _now=dl, _valid=False)
        sc.verify(c.data.rounds[0].state == 0)
        sc.verify(c.balance == TEZ(5))
        c.take_back(0, _sender=alice, _now=dl, _valid=False, _exception="WR_GOAL_MET")
        c.cancel_round(0, _sender=admin, _now=dl)
        c.take_back(0, _sender=alice, _now=dl)
        sc.verify(c.balance == sp.mutez(0))

        sc.h1("Contributor that refuses tez blocks only its own refund")
        new_round(c, admin, pw.address, TEZ(100), dl)  # round 1, will miss
        wx.chip(target=c.address, round_id=1, _sender=bob, _amount=TEZ(3), _now=BASE)
        c.chip_in(1, _sender=alice, _amount=TEZ(2), _now=BASE)
        wx.set_refuse(True)
        wx.take(target=c.address, round_id=1, _sender=bob, _now=dl, _valid=False)
        sc.verify(c.data.chips[(1, wx.address)] == TEZ(3))
        c.take_back(1, _sender=alice, _now=dl)
        sc.verify(c.data.rounds[1].raised == TEZ(3))
        check_balance(sc, c, [0, 1])
        wx.set_refuse(False)
        wx.take(target=c.address, round_id=1, _sender=bob, _now=dl)
        sc.verify(wx.balance == TEZ(3))
        check_balance(sc, c, [0, 1])

        sc.h1("Re-entrant take_back sees zeroed storage; its op reverts whole")
        new_round(c, admin, pw.address, TEZ(100), dl)  # round 2
        wr.chip(target=c.address, round_id=2, _sender=bob, _amount=TEZ(2), _now=BASE)
        wr.set_reenter(sp.Some((c.address, sp.nat(2))))
        wr.take(target=c.address, round_id=2, _sender=bob, _now=BASE, _valid=False)
        sc.verify(c.data.chips[(2, wr.address)] == TEZ(2))
        sc.verify(c.balance == TEZ(2))
        wr.set_reenter(None)
        wr.take(target=c.address, round_id=2, _sender=bob, _now=BASE)
        sc.verify(wr.balance == TEZ(2))
        sc.verify(c.balance == sp.mutez(0))

    @sp.add_test()
    def two_rounds_interleaved():
        sc = sp.test_scenario("whip_round_two", [m, wr_test])
        admin = sp.test_account("Admin")
        a = sp.test_account("A")
        b = sp.test_account("B")
        payee = wr_test.Wallet()
        c = originate(sc, admin)
        sc += payee
        dlA = BASE.add_days(1)
        dlB = BASE.add_days(2)
        new_round(c, admin, payee.address, TEZ(5), dlA, name="A")
        new_round(c, admin, payee.address, TEZ(8), dlB, name="B")
        steps = [
            lambda: c.chip_in(0, _sender=a, _amount=TEZ(3), _now=BASE.add_seconds(1)),
            lambda: c.chip_in(1, _sender=a, _amount=TEZ(4), _now=BASE.add_seconds(2)),
            lambda: c.chip_in(0, _sender=b, _amount=TEZ(2), _now=BASE.add_seconds(3)),
            lambda: c.chip_in(1, _sender=b, _amount=TEZ(1), _now=BASE.add_seconds(4)),
            lambda: c.take_back(1, _sender=a, _now=BASE.add_seconds(5)),
            lambda: c.chip_in(1, _sender=a, _amount=TEZ(1), _now=BASE.add_seconds(6)),
        ]
        for step in steps:
            step()
            check_balance(sc, c, [0, 1])
        sc.verify(c.data.rounds[0].raised == TEZ(5))
        sc.verify(c.data.rounds[1].raised == TEZ(2))
        # Round A pays out; round B is untouched.
        c.pay_out(0, _sender=b, _now=dlA)
        check_balance(sc, c, [1])
        sc.verify(c.data.rounds[1].raised == TEZ(2))
        sc.verify(payee.balance == TEZ(5))
        # A contributor to paid A cannot pull B's tez through A.
        c.take_back(0, _sender=a, _now=dlA, _valid=False, _exception="WR_ROUND_PAID")
        c.chip_in(1, _sender=b, _amount=TEZ(1), _now=dlA)
        check_balance(sc, c, [1])
        c.pay_out(1, _sender=a, _now=dlB, _valid=False, _exception="WR_GOAL_NOT_MET")
        c.take_back(1, _sender=a, _now=dlB)
        check_balance(sc, c, [1])
        c.take_back(1, _sender=b, _now=dlB)
        check_balance(sc, c, [1])
        sc.verify(c.balance == sp.mutez(0))
        sc.verify(payee.balance == TEZ(5))

    def randomized_sequence(seed, steps):
        # A seeded random walk of chip_in / take_back / pay_out / cancel_round
        # over three rounds and four accounts. A plain-Python model predicts
        # whether each call must succeed; after every step the contract's
        # balance, every round's raised/state and every chip are checked
        # against the model.
        sc = sp.test_scenario("whip_round_random_%d" % seed, [m, wr_test])
        admin = sp.test_account("Admin")
        people = [sp.test_account(n) for n in ["P0", "P1", "P2", "P3"]]
        payees = [wr_test.Wallet() for _ in range(3)]
        c = originate(sc, admin)
        for p in payees:
            sc += p

        rng = random.Random(seed)
        goals = [12, 5, 30]  # tez
        deadlines = [300, 600, 900]  # seconds after BASE
        model = []
        for i in range(3):
            new_round(
                c, admin, payees[i].address, TEZ(goals[i]), BASE.add_seconds(deadlines[i]),
                min_chip=TEZ(1), name="r%d" % i,
            )
            model.append({"raised": 0, "state": 0, "chips": [0, 0, 0, 0], "paid_out": 0})

        t = 0
        for step in range(steps):
            t += rng.randint(0, 900 // steps + 1)
            now = BASE.add_seconds(t)
            rid = rng.randint(0, 2)
            who = rng.randint(0, 3)
            r = model[rid]
            open_ = r["state"] == 0
            before = t < deadlines[rid]
            action = rng.choice(["chip", "chip", "chip", "take", "pay", "cancel"])
            if action == "chip":
                amt = rng.randint(0, 6)
                ok = open_ and before and amt >= 1
                c.chip_in(rid, _sender=people[who], _amount=TEZ(amt), _now=now, _valid=ok)
                if ok:
                    r["chips"][who] += amt
                    r["raised"] += amt
            elif action == "take":
                if r["state"] == 1:
                    ok = False
                elif r["state"] == 2:
                    ok = r["chips"][who] > 0
                else:
                    ok = r["chips"][who] > 0 and (before or r["raised"] < goals[rid])
                c.take_back(rid, _sender=people[who], _now=now, _valid=ok)
                if ok:
                    r["raised"] -= r["chips"][who]
                    r["chips"][who] = 0
            elif action == "pay":
                ok = open_ and (not before) and r["raised"] >= goals[rid]
                c.pay_out(rid, _sender=people[who], _now=now, _valid=ok)
                if ok:
                    r["state"] = 1
                    r["paid_out"] = r["raised"]
            else:
                ok = open_ and rng.random() < 0.15
                sender = admin if ok else people[who]
                if open_ and not ok:
                    c.cancel_round(rid, _sender=sender, _now=now, _valid=False, _exception="WR_NOT_ADMIN")
                elif open_:
                    c.cancel_round(rid, _sender=admin, _now=now)
                    r["state"] = 2
                else:
                    c.cancel_round(rid, _sender=admin, _now=now, _valid=False, _exception="WR_ROUND_NOT_OPEN")

            held = sum(x["raised"] for x in model if x["state"] != 1)
            sc.verify(c.balance == TEZ(held))
            for i in range(3):
                sc.verify(c.data.rounds[i].raised == TEZ(model[i]["raised"]))
                sc.verify(c.data.rounds[i].state == model[i]["state"])
                sc.verify(payees[i].balance == TEZ(model[i]["paid_out"]))
                for j in range(4):
                    sc.verify(
                        c.get_chip(sp.record(round_id=i, contributor=people[j].address))
                        == TEZ(model[i]["chips"][j])
                    )

        # Drain: end of time; everyone who can take back does.
        end = BASE.add_seconds(2000)
        for i in range(3):
            r = model[i]
            for j in range(4):
                if r["chips"][j] > 0 and (r["state"] == 2 or (r["state"] == 0 and r["raised"] < goals[i])):
                    c.take_back(i, _sender=people[j], _now=end)
                    r["raised"] -= r["chips"][j]
                    r["chips"][j] = 0
            if r["state"] == 0 and r["raised"] >= goals[i] and r["raised"] > 0:
                c.pay_out(i, _sender=admin, _now=end)
                r["state"] = 1
        sc.verify(c.balance == sp.mutez(0))

    for _seed in (20261217, 7, 1234):

        @sp.add_test()
        def _random(seed=_seed):
            randomized_sequence(seed, 120)
