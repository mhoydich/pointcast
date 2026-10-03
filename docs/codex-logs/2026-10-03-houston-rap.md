# Houston, in rotation — local review handoff

Created for PointCast on 2026-10-03. This feature is local only; publication is awaiting the parent task's approval.

## Checkout and scope

- Worktree: `/Users/michaelhoydich/pc-houston-rap`
- Branch: `codex/houston-rap-20261003`
- Starting main: `a154574feb4fda082df8e126c9639e1f82bca492`
- Routes: `/houston-rap/` and `/houston-rap.json`
- Existing music features: linked to `/listening-room` and `/sound-garden`; shared home and hub files were not edited.
- Canonical dirty checkout `/Users/michaelhoydich/pointcast` was preserved.

## Delivered

Original editorial atlas with 21 artist/group profiles, 11 timeline milestones, five contextual map notes, and 16 cited sources. The chapter filters and search use progressive enhancement; all profiles and map notes are available without JavaScript. Native links, buttons, labels, visible focus treatment, and reduced-motion CSS support accessible use. Actual browser verification is still required.

History covers Rap-A-Lot/Geto Boys, DJ Screw's craft and the loose Screwed Up Click collective, Swishahouse, women across generations, community archives, fashion and slab culture. UGK is explicitly identified as a Port Arthur group with a Houston/regional connection. Dated career milestones and historical affiliations avoid implying current contracts.

Two original generated editorial illustrations are disclosed in captions, with exact prompts and SHA-256 records in the JSON/provenance. A Valerie Albert photograph of Megan Thee Stallion at Munich's Superbloom Festival on 2022-09-03 is reused under CC BY-SA 4.0, with creator, source, license, location, date and resizing/no-crop disclosure. Archive photographs with reserved rights were excluded. No cover art, reproduced lyrics, embedded recordings or automatic audio. Listening buttons go to licensed catalogs or official artist channels.

## Evidence and review

- Data verified on 2026-10-03. Every profile, map note and milestone points to source IDs. Source links and scopes appear in the page and machine-readable JSON.
- Independent facts/rights review passed, including final Choice album and Rice panel evidence.
- Independent implementation review passed.
- 28 focused tests passed with zero failures or skips against the actual served HTML, including all no-JavaScript content, unique/resolvable IDs, profile search/reset, chapter filtering, contextual map controls and hidden-profile anchor recovery.
- Served HTML and JSON both contain 21 profiles; JSON is identical to the checked-in source data.
- Two-route production compile passed: 1 HTML page plus the JSON endpoint; 45 generated files, 21,013,199 bytes. All referenced local assets resolve and generated JSON matches source. The 28 tests also pass against the generated production HTML. A full all-routes Astro build was withheld while the shared publisher was active.
- The scratch build harness is deliberately restricted to these two routes and feature assets; it does not reproduce the main config’s Tailwind, Node polyfill, sitemap or SEO integrations. It is a local rendering check, not the prescribed publication build.
- Browser automation repeatedly timed out, including inventory and fresh-tab calls. No actual browser screenshots, mobile rendering, real keyboard traversal or reduced-motion browser result is claimed. Those checks remain publication gates.

## Local preview

The lightweight two-route Astro preview is at `http://127.0.0.1:8867/houston-rap/`. It must be reached from this Mac. The review bundle includes `preview/`, feature source files, image credits, a source SHA-256 manifest, the served HTML/JSON, and test evidence. To serve it after extraction: `python3 -m http.server 8868 --bind 127.0.0.1 --directory preview`, then open `http://127.0.0.1:8868/houston-rap/`. Shared PointCast home/music links are not included in this two-route bundle and should be checked on the full site. This is not a production deployment.

Parent follow-up: review the portable/local preview; complete browser/mobile/keyboard/reduced-motion/no-JavaScript visual QA; reconcile with the latest main and run the prescribed full checks when the shared publisher clears; then obtain publication approval. No push, pull request, merge, deployment or social post was performed.
