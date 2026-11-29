"""
PointCast Money Ladder — contributions on top of contributions, pooling.
SmartPy v0.24.x

A communal climbing pot. Each contribution is a "rung": it must be at
least `min_step` MORE than the rung below it, so the ladder only climbs.
Every tez sent stays pooled in the contract until the admin releases the
pot to the beneficiary (grant target, prize pool, treasury, the Standard
Time multisig — whatever the ladder was raised for).

This is intentionally NOT a pyramid: later contributors never pay
earlier contributors. One pot, one beneficiary, full rung history
on-chain in a big_map so the client can render the ladder.

Rung lifecycle:

    contribute(label)
        → sp.amount must be >= top + min_step
        → stores rung under `rungs[rung_id]` (contributor, amount, label, climb)
        → bumps next_rung_id, raises top, grows pool

    release()
        → admin-only; sends the whole pool to `beneficiary`,
          zeroes pool, resets top so a new climb can start
          (rung history is preserved; `climb` counter bumps)

Labels are bytes (short utf-8 message shown on the ladder UI); the body
convention matches wire blocks — plain text, links elsewhere.

Compile (smartpy-tezos==0.24.1, Python >= 3.10):

    python money_ladder.py   # runs the test scenario + writes output

Deploy:

    /admin/deploy (paste compiled Michelson + init storage, Kukai signs)

Security notes:

    • Funds are push-out only via `release` to the stored beneficiary —
      no arbitrary-address withdrawal, so a compromised admin key can
      redirect the pot only by first calling set_beneficiary (two ops,
      visible on-chain).
    • All amounts stay in mutez (sp.mutez) end to end — no nat
      conversion, no rounding.
    • Overpaying beyond the required rung is allowed; it all pools.
    • Rungs live in a big_map, so origination stays cheap even with
      thousands of rungs.
"""

import smartpy as sp


@sp.module
def m():
    # SmartPy IDE imports user code as `import main`; don't name the
    # module `main`. Record types are inlined (no module-level aliases —
    # they don't parse under 0.24.x).

    class MoneyLadder(sp.Contract):
        def __init__(self, admin, beneficiary, min_step, metadata):
            """
            admin        — can release the pot, rotate config
            beneficiary  — receives the pooled tez on release
            min_step     — minimum mutez each rung must add on top
            metadata     — TZIP-16 contract-level metadata (IPFS URI)
            """
            self.data.admin = admin
            self.data.beneficiary = beneficiary
            self.data.min_step = min_step
            self.data.paused = False
            self.data.next_rung_id = sp.nat(0)
            self.data.top = sp.mutez(0)       # current top rung amount
            self.data.pool = sp.mutez(0)      # total pooled this climb
            self.data.climb = sp.nat(0)       # climb counter
            self.data.rungs = sp.cast(
                sp.big_map(),
                sp.big_map[
                    sp.nat,
                    sp.record(
                        contributor=sp.address,
                        amount=sp.mutez,
                        label=sp.bytes,
                        climb=sp.nat,
                    ),
                ],
            )
            self.data.metadata = metadata

        # ----------------------------------------------------------
        # contribute — add a rung on top of the ladder.
        # ----------------------------------------------------------
        @sp.entrypoint
        def contribute(self, label):
            sp.cast(label, sp.bytes)
            assert not self.data.paused, "LADDER_PAUSED"
            assert sp.amount >= self.data.top + self.data.min_step, "RUNG_TOO_LOW"

            rung_id = self.data.next_rung_id
            self.data.rungs[rung_id] = sp.record(
                contributor=sp.sender,
                amount=sp.amount,
                label=label,
                climb=self.data.climb,
            )
            self.data.next_rung_id = rung_id + 1
            self.data.top = sp.amount
            self.data.pool += sp.amount

        # ----------------------------------------------------------
        # release — admin sends the pot to the beneficiary,
        # resets the climb so the ladder can start again.
        # ----------------------------------------------------------
        @sp.entrypoint
        def release(self):
            assert sp.sender == self.data.admin, "NOT_ADMIN"
            assert self.data.pool > sp.mutez(0), "POOL_EMPTY"
            sp.send(self.data.beneficiary, self.data.pool)
            self.data.pool = sp.mutez(0)
            self.data.top = sp.mutez(0)
            self.data.climb += 1

        # ----------------------------------------------------------
        # Admin.
        # ----------------------------------------------------------

        @sp.entrypoint
        def set_beneficiary(self, new_beneficiary):
            sp.cast(new_beneficiary, sp.address)
            assert sp.sender == self.data.admin, "NOT_ADMIN"
            self.data.beneficiary = new_beneficiary

        @sp.entrypoint
        def set_min_step(self, min_step):
            sp.cast(min_step, sp.mutez)
            assert sp.sender == self.data.admin, "NOT_ADMIN"
            assert min_step > sp.mutez(0), "STEP_ZERO"
            self.data.min_step = min_step

        @sp.entrypoint
        def set_admin(self, new_admin):
            sp.cast(new_admin, sp.address)
            assert sp.sender == self.data.admin, "NOT_ADMIN"
            self.data.admin = new_admin

        @sp.entrypoint
        def set_paused(self, paused):
            sp.cast(paused, sp.bool)
            assert sp.sender == self.data.admin, "NOT_ADMIN"
            self.data.paused = paused


# ----------------------------------------------------------------------
# Test scenario
# ----------------------------------------------------------------------

if "main" in __name__:

    @sp.add_test()
    def test():
        sc = sp.test_scenario("money_ladder", m)
        sc.h1("PointCast Money Ladder — basic flow")

        admin = sp.test_account("admin")
        beneficiary = sp.test_account("beneficiary")
        alice = sp.test_account("alice")
        bob = sp.test_account("bob")

        ladder = m.MoneyLadder(
            admin=admin.address,
            beneficiary=beneficiary.address,
            min_step=sp.mutez(1_000_000),   # each rung adds >= 1 tez
            metadata=sp.scenario_utils.metadata_of_url("ipfs://QmLadderStub"),
        )
        sc += ladder

        # First rung must clear min_step — 0.5 tez fails.
        ladder.contribute(
            sp.bytes("0x616c696365"),
            _sender=alice, _amount=sp.mutez(500_000), _valid=False,
        )

        # Alice starts the climb with 1 tez.
        ladder.contribute(
            sp.bytes("0x616c696365"),
            _sender=alice, _amount=sp.mutez(1_000_000),
        )
        sc.verify(ladder.data.top == sp.mutez(1_000_000))
        sc.verify(ladder.data.pool == sp.mutez(1_000_000))

        # Bob can't match — must top by min_step.
        ladder.contribute(
            sp.bytes("0x626f62"),
            _sender=bob, _amount=sp.mutez(1_000_000), _valid=False,
        )

        # Bob stacks 2.5 tez on top.
        ladder.contribute(
            sp.bytes("0x626f62"),
            _sender=bob, _amount=sp.mutez(2_500_000),
        )
        sc.verify(ladder.data.top == sp.mutez(2_500_000))
        sc.verify(ladder.data.pool == sp.mutez(3_500_000))
        sc.verify(ladder.data.next_rung_id == 2)

        # Non-admin cannot release.
        ladder.release(_sender=bob, _valid=False)

        # Admin releases the pot; ladder resets, climb bumps.
        ladder.release(_sender=admin)
        sc.verify(ladder.data.pool == sp.mutez(0))
        sc.verify(ladder.data.top == sp.mutez(0))
        sc.verify(ladder.data.climb == 1)

        # Empty pool cannot be released twice.
        ladder.release(_sender=admin, _valid=False)

        # New climb starts back at min_step.
        ladder.contribute(
            sp.bytes("0x616c696365"),
            _sender=alice, _amount=sp.mutez(1_000_000),
        )
        sc.verify(ladder.data.pool == sp.mutez(1_000_000))
        sc.verify(ladder.data.rungs[2].climb == 1)

        # Pause blocks new rungs.
        ladder.set_paused(True, _sender=admin)
        ladder.contribute(
            sp.bytes("0x626f62"),
            _sender=bob, _amount=sp.mutez(5_000_000), _valid=False,
        )
