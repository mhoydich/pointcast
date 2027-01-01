# Whip Round — deploy notes

**Source:** `contracts/v2/whip_round.py` (contract + in-file test scenarios)
**Compiled:** 2026-12-17 by cc against pinned `smartpy-tezos==0.24.1`
(exit 0; 10 scenarios, 7,998 passing checks, 288 expected failures
confirmed, 0 unexpected). The same suite also passes on 0.25.3.
**Artifacts:** `contracts/build/whip_round/` — `step_003_cont_0_contract.{json,tz}` + `_storage.{json,tz}`
**Status:** testnet only. Not audited. Mainnet NOT approved (see the end of this file).

## What it is

A whip-round is everyone chipping in to buy one thing. This is one
contract that holds many **rounds** (a match ball, a kit, ... a Premier
League club). Each round has a payee, a goal in tez, a deadline, a minimum
chip and a short label/URI (`meta`). People chip tez into a round. When
the deadline arrives, one of two things happens:

- **goal met** → anyone calls `pay_out` and the whole pot goes to the
  round's payee, once;
- **goal missed** → each contributor calls `take_back` and gets exactly
  what they put in.

Before the deadline anyone can take their chip back. The admin can cancel
an open round, which turns every chip into a refund. That is the admin's
only power over money.

### Entrypoints

| Entrypoint | Who | Tez | What |
| --- | --- | --- | --- |
| `create_round(payee, goal, deadline, min_chip, meta)` | admin | 0 | New round. goal > 0; 0 < min_chip ≤ goal; now < deadline ≤ now + 2 years; payee is not this contract and has a `unit` default (tz addresses always do). Blocked while paused. |
| `chip_in(round_id)` | anyone | ≥ min_chip | Round open, `now < deadline`, not paused. Adds to your entry and to `raised`. Keeps working after the goal is passed, until the deadline. |
| `pay_out(round_id)` | anyone | 0 | Round open, `now ≥ deadline`, `raised ≥ goal`. Sends exactly `raised` to payee; marks the round paid. Works while paused. |
| `take_back(round_id)` | contributor | 0 | Your whole entry back. Allowed: open and before deadline; open, after deadline, goal missed; cancelled (any time). Never once paid. Works while paused. |
| `cancel_round(round_id)` | admin | 0 | Open rounds only (including "goal met, deadline passed, not yet paid out"). Marks cancelled; everyone can take back. |
| `set_paused(bool)` | admin | 0 | Blocks `create_round` and `chip_in` only. |
| `propose_admin(address)` / `accept_admin()` | admin / candidate | 0 | Two-step hand-over. |
| views `get_round(nat)`, `get_chip({round_id, contributor})` | anyone | — | On-chain views; also readable through TzKT / RPC. |

No `default` entrypoint, no withdraw, no fee, no delegate. Every
entrypoint except `chip_in` refuses tez (`WR_NO_TEZ`).

### The properties, in plain words

1. Tez can leave the contract only two ways: the whole pot of a round to
   that round's payee (once, after its deadline, only if the goal was
   met), or a contributor's own recorded amount back to that contributor.
2. Nobody, the admin included, can change a round's payee, goal, deadline
   or minimum chip after it is created.
3. The contract's balance always equals the sum of `raised` over rounds
   that are open or cancelled. Rounds never share money: every call names
   one round and touches only that round's numbers.
4. You can always get your tez back, unless your round met its goal at
   its deadline and was paid out. One narrow window: after the deadline,
   goal met, before anyone calls `pay_out` — you can't take back, but
   anyone can trigger the pay-out and the admin can still cancel.

`raised` on a **paid** round stays as the record of what was paid. On
open and cancelled rounds every `take_back` lowers `raised` (the brief
asked for this only before the deadline; doing it always keeps property 3
exact and cannot change any outcome, because once the deadline passes
with the goal missed, `raised` only goes down).

### Time rule

`now < deadline`: chip in and take back. `now ≥ deadline`: chip-in closed;
pay-out if met, take-back if missed. At exactly the deadline second the
round is closed. On chain, `now` is the block's timestamp, which moves in
steps of several seconds, so the effective close is the first block at or
after the deadline.

## How it was tested (here, without a network)

```
python3 -m venv /tmp/sp && /tmp/sp/bin/pip install smartpy-tezos==0.24.1
mkdir -p /tmp/wr && cd /tmp/wr && /tmp/sp/bin/python <repo>/contracts/v2/whip_round.py
# exit 0 = every assertion passed; per-scenario logs in /tmp/wr/whip_round_*/log.txt
```

Scenarios: `whip_round` (origination artifact only), `_happy`, `_missed`,
`_admin`, `_validation`, `_traps`, `_two`, `_random_{20261217,7,1234}`.
The random scenarios are a seeded 120-step walk of chip/take/pay/cancel
across three rounds and four accounts, checked after every step against a
plain-Python model (balance, every round's raised/state, every chip,
every payee's balance).

**SmartPy simulator quirk found:** in both 0.24.1 and 0.25.3, the test
interpreter returns `None` for `sp.sub_mutez(x, x)`. Michelson's
`SUB_MUTEZ` returns `Some 0` for that. `take_back` sets the exact-zero case
directly, so it is correct either way. The Shadownet script below covers
the on-chain path where the last contributor takes back.

## Shadownet origination (testnet)

Ghostnet, the older testnet people may know, has been removed (docs.tezos.com/developing/testnets); the repo's
`src/data/contracts.json` already says Shadownet is the active testnet,
and `/admin/deploy/new` defaults to it. Use a **testnet-only** Kukai
account funded from https://faucet.shadownet.teztnets.com. Never the
mainnet admin wallet.

1. Recompile if the source changed (command above) and confirm exit 0.
2. Patch the storage. The compiled storage carries the test admin
   `tz1SfRoaCkrBkXqTzhz67QYVPJAU9Y2g48kq` and the placeholder TZIP-16 URI
   `ipfs://PLACEHOLDER-TZIP16` (hex `697066733a2f2f504c414345484f4c4445522d545a49503136`).
   Initial storage, Michelson form:

   ```
   (Pair "<TESTNET_ADMIN_tz>" (Pair {} (Pair {Elt "" 0x<hex of metadata URI>} (Pair 0 (Pair False (Pair None {}))))))
   ```

   Field order: admin, chips, metadata, next_round_id, paused,
   pending_admin, rounds. Everything else starts empty.
3. Originate via `/admin/deploy/new` → Shadownet → paste
   `step_003_cont_0_contract.json` and the patched storage. **Transfer 0
   tez with the origination.** A starting balance would sit in the
   contract forever and break the balance check below.
4. Record the KT1 under `whip_round.shadownet` in `src/data/contracts.json`
   (see `/tmp/wr-contract/registry-entry.md` for the proposed entry).

## Shadownet manual test script

Two testnet wallets, **W1** and **W2** (plus the admin). Any Shadownet
tool works: better-call.dev "Interact", Kukai, or `octez-client` pointed
at a Shadownet node. `octez-client` forms are given; amounts are in tez,
goals in mutez. `create_round` takes its fields in this order:
`deadline, goal, meta, min_chip, payee`.

```
DL=$(date -u -d '+5 min' +%Y-%m-%dT%H:%M:%SZ)
WR=KT1...   # the Shadownet address
```

**A. A round that misses (round 0)**

1. Admin: `octez-client transfer 0 from admin to $WR --entrypoint create_round --arg "Pair \"$DL\" (Pair 10000000 (Pair 0x746573742d6d697373 (Pair 1000000 \"<PAYEE_tz>\")))" --burn-cap 0.2`
   (goal 10 tez, min 1 tez, meta = "test-miss").
2. W1 chips 2: `transfer 2 from W1 to $WR --entrypoint chip_in --arg 0`
3. W2 chips 3: same with W2, amount 3. Check storage: `rounds[0].raised = 5000000`, contract balance 5 tez.
4. W1 takes back before the deadline: `transfer 0 from W1 to $WR --entrypoint take_back --arg 0`. Check: raised 3 tez, W1 refunded 2 tez minus fees.
5. Try `chip_in` with 0.5 tez → expect `WR_CHIP_TOO_SMALL`.
6. Try `pay_out 0` now → expect `WR_TOO_EARLY`.
7. Wait past `$DL`. `pay_out 0` → expect `WR_GOAL_NOT_MET`. `chip_in 0` → expect `WR_ROUND_CLOSED`.
8. W2 takes back 3 tez (this is the "last chip to zero" path). Check: raised 0, contract balance 0, `chips` has no entry for W2.
9. W2 takes back again → expect `WR_NOTHING_TO_TAKE`.
10. Send 1 tez to `$WR` with no entrypoint → expect the protocol to refuse (no default entrypoint).

**B. A round that succeeds (round 1)**

1. New `DL`; admin creates round 1, goal 4 tez, min 1 tez, payee = a third testnet tz you can watch.
2. W1 chips 2, W2 chips 3 (goal passed; still accepted).
3. Before the deadline, `pay_out 1` → `WR_TOO_EARLY`; W1 `take_back 1` would still work (skip it, or do it and re-chip).
4. After the deadline: W1 `take_back 1` → `WR_GOAL_MET`. Anyone calls `pay_out 1` → the payee receives exactly 5 tez; `rounds[1].state = 1`; contract balance 0.
5. `pay_out 1` again → `WR_ROUND_NOT_OPEN`; `take_back 1` → `WR_ROUND_PAID`; `cancel_round 1` → `WR_ROUND_NOT_OPEN`.

**C. Cancel (round 2), pause, admin hand-over**

1. Create round 2; W1 chips 1. Admin `set_paused True`: `chip_in` and `create_round` → `WR_PAUSED`; W1 `take_back 2` still works. Unpause.
2. W1 chips again; admin `cancel_round 2`; W1 takes back; `pay_out 2` → `WR_ROUND_NOT_OPEN`.
3. Admin `propose_admin W2`; W1 `accept_admin` → `WR_NOT_PENDING_ADMIN`; W2 `accept_admin` → W2 is admin.

After every step: contract balance (TzKT) == sum of `raised` over rounds
with state 0 or 2. Log results in `docs/manus-logs/YYYY-MM-DD-whip-round-shadownet.md`.

## Known limits

- **Admin trust that remains.** The admin chooses who can be a payee and
  what each round is for; nothing on chain checks that the payee is the
  seller of the thing being bought. The admin can pause new rounds and
  chip-ins, and can cancel any open round (which only ever refunds). The
  admin cannot take tez, redirect a pot, or edit a round.
- **Payee that cannot receive.** `create_round` refuses payees without a
  `unit` default entrypoint. A payee contract that has one but fails when
  paid makes `pay_out` revert; the round stays open with the tez inside
  and contributors cannot take back (the goal was met). Remedy: the admin
  cancels, then everyone takes back. If the admin key is also lost, those
  tez are stuck. Prefer plain tz addresses as payees.
- **Contributor contracts that refuse tez** only block their own refund.
  Refunds always go to `sender`; there is no "refund to another address".
- **No upgrade path.** Fixing a bug means a new contract and new rounds;
  existing rounds finish under the old rules.
- **Tez only.** No stablecoins, no FA1.2/FA2 tokens. A round's goal is in
  tez, so its value in pounds/dollars moves with the tez price.
- **Admin key loss.** Rounds keep working without the admin (chip, take
  back, pay out need no admin). Only cancel and new rounds need it.
- **No partial take-back, no deadline extension, no fee.** By design.
- **Not audited.** Tests are SmartPy simulations plus the manual
  Shadownet script above.

---

## Mainnet — NOT APPROVED

- Origination on mainnet has **not been approved**.
- It is gated on **legal advice about taking money from the public**
  (crowdfunding / money-transmission / securities questions for a public
  pot, especially one aimed at buying a business such as a football club).
- When and if approved: **Mike originates from his own admin wallet, at
  his own computer.** No agent originates, signs, holds keys or faucets
  for mainnet.
- Before that: an independent review of `whip_round.py` (Codex review per
  `CLAUDE.md`, ideally an external audit), a completed Shadownet run of the
  script above, a real TZIP-16 metadata URI, and a decision on who may be
  a payee.
