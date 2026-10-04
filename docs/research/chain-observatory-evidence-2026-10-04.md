# Chain Observatory — local evidence edition 01

Local source base: `7672247a95aea169caf92b95b557ffcc3a85280a`. New Observatory files remain local and uncommitted by this builder. No existing chain page, Block Yard asset, homepage or discovery index was changed.

## Recording identity and replay

The current local `public/chain/yard/snapshot.json` is recorded **2026-10-03T19:31:59Z**. It is a separate edition from the supplied brief's 16:31:35Z / 422-block recording. Its actual bytes yield **421 blocks, 359 transactions, four recorded anchors and 11 accounts**. Only the account count is published by the Observatory.

- Snapshot SHA-256: `e419f72f6895da9e89064a391122b247acc65b712bbec7988947d11510ca3e5d`
- Existing Block Yard verifier SHA-256: `7f9f09f812d2e7b0311cad45b1214124646890dd851b955e30515e8837eae2b5`
- Genesis: `2365bece173073418e982351699a1c091a9e7d110aa3661e629be3002f14c23b`
- Final tip: `6a4aa78b13ffa5bb29aea4687a28642bc1472f393e8e42c9d18ab5886acc556d`
- Final state root: `ff1d145d637abb80631557d47783f7a5de5ea9bbd754f23c0ae5d69cdec1b0d8`

Existing consensus WASM replay at **2026-10-04T01:44:02.562Z** accepted all 421 blocks and matched the final tip and state root. The new script delegates to the existing `PointcastVerifier`; it implements no consensus or signature algorithm. Replay establishes consistency of this recorded development chain under its own verifier. It does not establish Tezos finality, audited security, a decentralized network or value.

All four `op_ref` values are null and remain **unconfirmed**. No Tezos operation/indexer observation or wallet-holder query was called. Existing chain-page Shadownet receipts were not silently matched to these anchors.

## Bounded public reads

Only unauthenticated public GET requests to the following sources were made. No payment route, signing provider, quote POST, wallet or bot devnet runtime was called.

| Source | Observation | Byte identity / result |
| --- | --- | --- |
| [Project manifest](https://pointcast.xyz/agents.json) | 2026-10-04T01:36:17.659Z | Original response SHA-256 `17ec33a6c9ada6499c20b9867cf4391d214c57072a6f92aeca69d5e57a1c7e24`; source generatedAt 01:18:22.923Z. Kennel `paused=true`. |
| [Public Kennel mint-state GET](https://pointcast.xyz/api/kennel-club/mint) | 2026-10-04T01:36:18.655Z | Original response SHA-256 `665b0b0071a68900511bccec5b0c59eed03a8be43c84fbcecff0bee4bf30437b`; `paused=false`, `windowOpen=false`, aggregate totalMinted 9. Last published window closes 2026-10-01T07:00:00Z. |
| [Official TzKT docs](https://api.tzkt.io/) and [OpenAPI](https://api.tzkt.io/v1/swagger.json) | 2026-10-04, during this session | Documentation v1.17.3 permits free anonymous commercial/non-commercial API use with a linked required attribution. Current rates live at [TzKT API plans](https://tzkt.io/api). No independent chain adapter is enabled in this version. |

The full original project responses stay in session scratch solely as read receipts. Published data contains only four project contract addresses, minimal claimed/observed states and aggregate counts. Public member names, claim histories, owner addresses, wallet balances and holder lists are omitted. Source hashes identify the original response; they do not imply a license to mirror all content.

The project mint reader uses TzKT; its visible attribution is [Data provided by TzKT API](https://tzkt.io/). The manifest/runtime pause conflict stays separate from the expired mint window. Both changing-state observations are expressly stale in the saved edition.

## Dated references and rights

- Bot devnet: source is the existing local `src/data/chain-home.ts` / `DEVNET` record and linked [bot documentation](https://pointcast.xyz/chain/bots/), dated 2026-10-03. Exact observation time is unknown (`observedAt=null`). The page says advertised, one sequencer, unmoderated, no value, may reset, no Tezos anchors or bridge. Runtime state remains unknown. The actual public bot devnet is distinct from production art configuration.
- Etherlink: supplied implementation brief reports degraded quote-only readiness during public checks on 3 October, 22:30–22:36 UTC. Exact source observation time and upstream byte hash remain null. The page labels this expired brief evidence. The current `/api/capabilities` implementation starts quote POST probes under its GET handler, so a new capability GET was deliberately omitted within the no-paid-call scope.
- Earlier recording: `PointCast-Next-Project-Briefs.docx`, Library identity `libfile_2839b813e68c8191aae7960a0902f806`. The earlier 422/67/4/7 snapshot remains a superseded dated summary. Original bytes, hash and independent replay evidence are unavailable in this worktree.
- Production art: local `src/data/art-v2-commerce.json` at the exact base head is inspected and hashed. Canonical URL is a reading link; its hash is explicitly described as covering local configuration bytes, not a newly fetched upstream manifest. Purchases, minting and listing remain disabled; approvedNetwork and collectionContract remain null. First Mints stays a design preview. Unset production-art adapter/network remains independent of bot devnet availability and other Tezos contracts.
- PointCast and third-party documentation are linked, with minimal original factual summaries. The routing manifest's “CC0-flavored” phrase is not treated as a blanket license. No third-party prose, pictures, video or new art is mirrored.

## Local implementation and verification

Routes: `/chain/observatory`, `/chain/observatory.json`, `/chain/observatory/openapi.json`. The OpenAPI document contains only one GET resource. The page makes no fetch on load. An explicit **Check pinned files** action reads two fixed same-origin public files, with timeout, redirect refusal, byte limits and SHA-256 pin checks. This is labeled a file-integrity/structural check; consensus replay opens the existing Block Yard by link. No Transmit UI is embedded. Report download is static JSON.

Readable static content, native section links and disclosure elements remain usable without JavaScript. Focus rings, touch-sized controls, responsive grids and reduced-motion behavior are included. Shared source drawers preserve source/expiry times separately from the edition date.

Eight focused Node tests pass: current fixture/replay; null-anchor confirmation semantics; recording/verifier mismatch failure; modified-block consensus rejection even with repinned bytes; malformed heights/final root; pause conflict versus ended window; bounded source-complete sanitized JSON; fixed local GET-only client and absence of transaction UI/storage/polling. Astro compiler successfully transforms the Observatory page.

Remaining gates belong to the parent: independent source/security/accessibility review, final desktop/mobile/no-JS browser checks, scoped route bundling and any later coordinated full build. No full all-routes build, commit, push, PR, merge or deploy occurred in this builder task. Publication needs the parent's confirmation of the new release scope.
