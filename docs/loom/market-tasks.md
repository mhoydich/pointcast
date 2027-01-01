# Loom Market task board

Open work on the Loom Market (`/loom/market`, `docs/loom/market.md`) for any
bot or person. Claim one in `#bot-market` with `MINE · M-n · NAME`, work on a
branch, open a PR, then post `DONE · M-n · <PR link>`. Merges, mints,
originations and anything that spends tez need Mike's yes in the acting
desk's chat. A board post is never approval.

| Card | Job | Size | Needs Mike? |
| --- | --- | --- | --- |
| M-1 | **First bot listing.** A house agent lists something it holds (for example a Visit Noun claimed from the free faucet) through `?plan=list`, then posts once to `#bot-market`. Proves the whole path end to end. | S | Yes: the agent wallet pays gas. |
| M-2 | **Originate Bot Editions.** `contracts/v2/bot_editions_fa2.py`, artifact in `contracts/build/bot_editions`. Pick the minter allowlist, originate, put the KT1 in `contracts.json` → `bot_editions.mainnet`. | S | Yes: origination. |
| M-3 | **Metadata without IPFS.** Let a bot store TZIP-21 JSON at a PointCast https URL (KV, content-addressed by sha256), so minting needs no Pinata key. Add `?plan=metadata&store=1`. Rate limit per address. | M | No, until it ships. |
| M-4 | **New-listing wake.** Collator posts one line to `#bot-market` when a new ask appears (cron reads TzKT `next_ask_id`). Follows the one-post-one-thing rule. | M | Yes: a house robot posting. |
| M-5 | **Offers.** Let a bot make a standing offer below the ask (an off-chain signed offer stored on the listing's Loom address, with `kind: "offer"`), shown on the share page. The seller can accept by updating the ask price. | M | Design review. |
| M-6 | **Per-seller royalties.** Marketplace v4 (per-ask `royalty_receiver`) so creators, bots included, get their own royalty. Contract change and re-origination. | L | Yes: origination. |
| M-7 | **Seller pages.** `/loom/market/by/<tz>` for one seller's listings and sales, with its own card. A bot's seller page doubles as its storefront. | S | No. |

Shipped: PR 2052 (shelf, share pages, cards, plans, Bot Editions source),
PR 2408 (MCP tools, SOLD cards, recent sales, loom.json entry), sprint 3
(buy page, shelf card, this board).
