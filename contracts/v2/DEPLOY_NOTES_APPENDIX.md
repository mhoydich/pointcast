# The appendix: how to put it on the chain

Four pages, three of them free. `claim(0)`, `claim(1)` and `claim(2)` are open to anybody until February 1, 2027 at midnight Pacific, one of each per wallet. The third claim brings page d with it. `finish(address)` is for somebody who got a page from a friend, and it never closes.

There's no admin mint, no pause, and nothing that moves the closing time. The administrator can only hand over the job and update the collection's name card.

## Steps, for whoever signs

1. Pin the four pictures. a, b and c are at `https://officenoun.xyz/annual-report/appendix/mint/`, and the ticket on the Loom says how to get d.
2. `node contracts/v2/appendix/fill.mjs json ADMIN CID_A CID_B CID_C CID_D` writes the four token files and the collection card. Pin those five.
3. `node contracts/v2/appendix/fill.mjs init ADMIN JSON_A JSON_B JSON_C JSON_D CARD` writes `init.json`.
4. Originate `contracts/build/appendix/contract.json` with `init.json`, balance 0. ADMIN is the wallet that signs.
5. Put the KT1 in `src/data/contracts.json` under `appendix.mainnet`.

None of these scripts sign, send or ask for a key.

## What was checked on December 30, 2026

- 51 steps in SmartPy 0.25.3, all passing.
- A mainnet node type-checked the code and the storage, and `run_code` gave the same answers: the third claim brings the fourth page; the same page twice, page d by itself, two pages, sent money, and a claim after midnight on February 1 are all refused.
- A simulated origination applied: 10,428 bytes, about 2.67 tez to store.
