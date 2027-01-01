# Page link and media audit — 2026-12-26

Astra audited `public/**/*.html` and `src/pages/**/*.astro` at
`496c9151870cb018ca0fc767479a4b05cb2e33c2` (946 public HTML pages and 1,087 Astro
pages), with an additional source check of 699 linked script/style files. The checkout was a sparse clone in `/tmp/astra-1226/pc-links`.

## Method and limits

- Resolve literal HTML attributes, `srcset`, CSS URLs and attributable inline
  URL/media strings against each page. Compare local targets with the Git tree,
  Astro routes, Pages Functions and `public/_redirects`.
- Check live targets with HEAD; confirm failed HEADs with GET where appropriate.
  Follow redirects explicitly, spacing request starts by at least 520 ms across
  all workers, including redirects and retries. Never request `/api/` paths.
  Audio/video checks use HEAD only; no recordings are downloaded.
- A source filename alone is not a deployed URL. Imports, code examples,
  concatenated prefixes, unused defaults, data URLs and generated files without
  a traceable page reference are not broken-link findings. Runtime/authenticated
  state and media playback/decoding are outside this HTTP audit.
- HTTP 403, 429, timeouts and other access failures are **unverified**, not proof
  of a dead link. A successful response is evidence at audit time, not a promise
  of continued availability.

## Deploy regression check

`tests/public-local-files.test.mjs` contains one test. It scans static local file
references in every tracked public HTML page and verifies missing image, audio
and download examples are rejected. It resolves relative URLs, query strings,
fragments, base URLs, `srcset`, Astro/Function endpoints and existing media redirects;
`/sitemap-index.xml` is explicitly attributed to the sitemap build integration.
It checks redirected jsDelivr media against the tracked `media/` tree. Sparse
checkout entries are recognized without downloading the media. In a full
checkout, files must actually exist on disk.

`npm run build` now runs this test through `prebuild`, covering both the GitHub
Pages deploy and `scripts/deploy.sh --fallback`. It makes no network requests.


## Results

The main pass checked 9,089 target strings; the system-client follow-up checked 793 retry/additional targets. Combined, these cover 9,484 unique strings (including candidates subsequently rejected as code fragments and excluded API endpoints). Redirects and failed-HEAD GET confirmations were individually rate-limited. Rendered HTML was also checked for the pages with missing preview images.

Confirmed findings: **29 external addresses** return 404/410, and **seven image addresses** remain in live HTML while returning 404. Four additional missing source-image paths are masked by working live cards or an active image override. Only the 2029 filename has a certain existing replacement.

### Certain source correction

| Page | Broken source address | Live evidence and fix |
| --- | --- | --- |
| [/25/2029/](../src/pages/25/2029/index.astro) | `/images/pointcast-2029/social-card.webp` | 404. Changed to `/images/pointcast-2029/social-card.png`: tracked in Git, produced by `scripts/generate-pointcast-2029-social.mjs`, and HEAD 200 `image/png`. The live page currently substitutes a generated card, so this is a source correction rather than a visibly broken current preview. |

### Missing images in live HTML

All addresses below returned 404 on HEAD and GET. No alternate file can be identified with certainty.

| Page | Broken address | Fix / disposition |
| --- | --- | --- |
| [/drops/001](../src/pages/drops/001.astro) | `/images/editions/drop-001/drop-001-01-el-segundo-print.png` | Supply the intended artwork at this documented path. The source explicitly stages this edition and displays a placeholder on image failure; left unchanged. |
| [/drops/001](../src/pages/drops/001.astro) | `/images/editions/drop-001/drop-001-02-jacaranda-post.png` | Supply the intended artwork at this documented path. The source explicitly stages this edition and displays a placeholder on image failure; left unchanged. |
| [/drops/001](../src/pages/drops/001.astro) | `/images/editions/drop-001/drop-001-03-sparrow-in-the-margin.png` | Supply the intended artwork at this documented path. The source explicitly stages this edition and displays a placeholder on image failure; left unchanged. |
| [/drops/001](../src/pages/drops/001.astro) | `/images/editions/drop-001/drop-001-04-garden-of-the-future.png` | Supply the intended artwork at this documented path. The source explicitly stages this edition and displays a placeholder on image failure; left unchanged. |
| [/nouns-cola-case-study](../src/pages/nouns-cola-case-study.astro) | `/images/og/nouns-cola-case-study.png` | Supply the intended preview card at this path, or obtain the publisher-approved replacement address. No matching existing card found; left unchanged. |
| [/nouns-cola-fundraise](../src/pages/nouns-cola-fundraise.astro) | `/images/og/nouns-cola-fundraise.png` | Supply the intended preview card at this path, or obtain the publisher-approved replacement address. No matching existing card found; left unchanged. |
| [/nouns-cola-posters-02](../src/pages/nouns-cola-posters-02.astro) | `/images/og/nouns-cola-posters-02.png` | Supply the intended preview card at this path, or obtain the publisher-approved replacement address. No matching existing card found; left unchanged. |

### Missing source paths that do not break the current live page

| Page | Missing source address | Live behavior / disposition |
| --- | --- | --- |
| [/cake](../src/pages/cake.astro) | `/images/og/cake.png` | 404 as a direct URL. Rendered HTML uses `/og/page.png?p=%2Fcake…`; the missing source path is absent. Leave the working generated card; restore explicit artwork only when its intended asset is known. |
| [/welcome](../src/pages/welcome.astro) | `/images/og/welcome.png` | 404 as a direct URL. Rendered HTML uses `/og/page.png?p=%2Fwelcome…`; the missing source path is absent. No current broken preview; unchanged. |
| [/next-sprint](../src/pages/next-sprint.astro) | `/images/og/next-sprint.png` | 404, but only an unused fallback: `NEXT_SPRINT.heroImage` selects `/images/shrines/element-shrine-background-sheet.png`, also present in live HTML. Unchanged. |

### External links requiring a verified replacement

No speculative replacements were made. A 404 for a GitHub repository may also mean it is private; it is unavailable to the anonymous visitor used by this audit.

| Page(s) | Broken address | Evidence | Fix / disposition |
| --- | --- | --- | --- |
| [/baby-bonfire/first-place/](../public/baby-bonfire/first-place/index.html) | `https://polymaker.com/wp-content/uploads/lana-downloads/PolyLite-PLA_TDS_EN_V5.4.pdf` | 404, HEAD and GET | Restore or locate this exact cited document/version; do not substitute an unrelated or newer document silently. Left unchanged. |
| [/baby-bonfire/first-place/](../public/baby-bonfire/first-place/index.html) | `https://polymaker.com/wp-content/uploads/lana-downloads/PolyLite_PETG_TDS_EN_V5.4.pdf` | 404, HEAD and GET | Restore or locate this exact cited document/version; do not substitute an unrelated or newer document silently. Left unchanged. |
| [/baby-bonfire/first-place/](../public/baby-bonfire/first-place/index.html) | `https://nxp.com/products/NTAG213_215_216` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) | `https://polk.extension.wisc.edu/files/2011/08/DairyGOATSFactSheet06.pdf` | 404, HEAD and GET | Restore or locate this exact cited document/version; do not substitute an unrelated or newer document silently. Left unchanged. |
| [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) | `https://thebelmontgoats.org/about` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/coast-commons/seal-beach/](../public/coast-commons/seal-beach/index.html) | `https://www.sealbeachca.gov/Portals/0/Documents/STR%20Website%20FAQs.pdf` | 404, HEAD and GET | Restore or locate this exact cited document/version; do not substitute an unrelated or newer document silently. Left unchanged. |
| [/coast-commons/seal-beach/](../public/coast-commons/seal-beach/index.html) | `https://sealbeachca.gov/Departments/Community-Development/Planning-Development/Short-Term-Rental-Permits` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/coast-commons/seal-beach/](../public/coast-commons/seal-beach/index.html) | `https://www.sealbeachca.gov/Departments/Departments/Community-Development/Local-Coastal-Plan-Project` | 404, HEAD and GET | The duplicated directory is suspicious, but removing it also returned 404. Obtain the city’s current project URL; left unchanged. |
| [/compute-hour/](../public/compute-hour/index.html) | `https://artificialanalysis.ai/models/comparisons/claude-opus-5-5-vs-gpt-6-sol` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/compute-hour/](../public/compute-hour/index.html) | `https://artificialanalysis.ai/models/comparisons/claude-sonnet-5-5-vs-gpt-6-1-sol` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/nouns-money/after-hours/](../public/nouns-money/after-hours/index.html) | `https://www.oneclub.org/hall-of-fame/-bio/mary-wells-lawrence/` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/pantone/](../public/pantone/index.html) | `https://www.pantone.com/na/en-us/color-systems` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/pink-floyd-timeline/Timeline-Reader.html](../public/pink-floyd-timeline/Timeline-Reader.html)<br>[/pink-floyd-timeline/](../public/pink-floyd-timeline/index.html) | `https://www.pinkfloyd.com/news/pdfs/Pink_Floyd_The_Early_Years_Press_Release.pdf` | 404, HEAD and GET | Restore or locate this exact cited document/version; do not substitute an unrelated or newer document silently. Left unchanged. |
| [/pray/seven/give/](../public/pray/seven/give/index.html) | `https://www.iau.org/Iau/Science/What-we-do/The-Constellations` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) | `https://harris-sliwoski.com/?p=138817` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) | `https://a16zcrypto.com/wp-content/uploads/2022/06/dao-legal-framework-part-2.pdf` | 404, HEAD and GET | Restore or locate this exact cited document/version; do not substitute an unrelated or newer document silently. Left unchanged. |
| [/whip-round/research/tezos/](../public/whip-round/research/tezos/index.html) | `https://ecadinfra.com/tezos` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/whip-round/research/tezos/](../public/whip-round/research/tezos/index.html) | `https://www.mexc.com/news/550608` | 410, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/25/directory](../src/pages/25/directory.astro) | `https://www.ncaa.org/student-athletes/future` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/25/magazine/state-of-programs-october-2026](../src/pages/25/magazine/state-of-programs-october-2026.astro) | `https://nusports.com/news/2026/10/2/prolific-rushing-attack-powers-nus-34-13-win-over-penn-state-in-ryan-field-opener` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/business-feels](../src/pages/business-feels.astro) | `https://home.treasury.gov/resource-center-data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/puzzles/business](../src/pages/puzzles/business.astro) | `https://www.ftc.gov/business-guidance/resources/selling-internet-prompt-delivery-rules` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/puzzles/business](../src/pages/puzzles/business.astro)<br>[/puzzles/make](../src/pages/puzzles/make.astro) | `https://www.ftc.gov/business-guidance/resources/environmental-claims-summary-green-guides` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/reviews/ai-work-life](../src/pages/reviews/ai-work-life.astro) | `https://support.claude.com/en/articles/11049762-choose-a-claude-plan` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/reviews/paddles/method](../src/pages/reviews/paddles/method.astro) | `https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-saying` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/sparrow/connect](../src/pages/sparrow/connect.astro) | `https://github.com/mhoydich/sparrow-app` | 404, HEAD and GET | Confirm repository visibility and the public app-source location; publish the intended source or supply its public URL. Left unchanged. |
| [/talk](../src/pages/talk.astro) | `https://github.com/mhoydich/pointcast/blob/main/docs/rfc/0001-voice-dispatch.md` | 404, HEAD and GET | Restore RFC 0001 or identify its actual location. The linked path is absent from the Git tree; the phase-3 plan is not the same document. Left unchanged. |
| [/baby-bonfire/precedents/](../public/baby-bonfire/precedents/index.html) | `https://www.erden.at/Haus-Rauch` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |
| [/ai-stack](../src/pages/ai-stack.astro) | `https://openai.com/operator` | 404, HEAD and GET | Confirm the publisher’s replacement for this exact cited page; update the address after verification. Left unchanged. |

### Sounds, working redirects, and rejected false positives

The 18 literal audio-file targets in the page inventory all returned HTTP 200. An additional inventory pass checked all 76 tracked `public/` audio files (MP3, M4A, WAV, OGG or FLAC); every one returned HTTP 200 on HEAD. Procedural Web Audio has no file URL to check; this audit does not claim to have listened to or decoded audio.

- Moved Nouns Money trait PNGs and Whip Round posters are served by the checked redirects in `public/_redirects`; their absence from `public/` is intentional.
- GET-only Functions such as `/ufogp/`, `/radius`, `/pin/…` and `/listen/…` can return 404 to HEAD but work on GET. They were not changed.
- Font preconnect origins are not font files or broken navigation links.
- `/tmp/ai-thesis-atlas-core/visuals.js` is an embedded historical audit record; Mossbell supplies an embedded atlas rather than using its `./assets/atlas.png` default. Neither is a missing loaded picture.
- Astro `?url` imports, script source imports that Astro bundles, API/RPC operations, URL prefixes later joined to IDs, download filenames, example URLs and CSS/JavaScript string fragments were rejected as findings.

### Access failures: unverified, not dead

The following source-attributed targets could not be established as working. They are **not** included in the confirmed dead-link count. Authentication/access controls (401/403), rate limiting (429), TLS/DNS/timeouts and server errors require a later check with normal access. No links were removed or rewritten because of these failures. API endpoints were skipped, including redirects into `/api/`.

| Host | Distinct unverified addresses | Observed outcomes | Source pages |
| --- | ---: | --- | --- |
| `aesthetics.fandom.com` | 1 | 403 | [/nouns-money/designers/](../public/nouns-money/designers/index.html)<br>[/nouns-money/library/](../public/nouns-money/library/index.html) |
| `alpha.midjourney.com` | 1 | 403 | [/about](../src/pages/about.astro) |
| `apnews.com` | 3 | 403 | [/25/magazine/october-2026-top-25](../src/pages/25/magazine/october-2026-top-25.astro)<br>[/25/magazine/state-of-programs-october-2026](../src/pages/25/magazine/state-of-programs-october-2026.astro) |
| `apps.fcc.gov` | 1 | 403 | [/light-works/pacific-utility/build/](../public/light-works/pacific-utility/build/index.html) |
| `arboretum.harvard.edu` | 1 | 403 | [/pray/seven/look/](../public/pray/seven/look/index.html) |
| `beaches.lacounty.gov` | 16 | unverified | [/baby-bonfire/precedents/](../public/baby-bonfire/precedents/index.html)<br>[/coast-commons/el-segundo/](../public/coast-commons/el-segundo/index.html)<br>[/coast-commons/hermosa-beach/](../public/coast-commons/hermosa-beach/index.html)<br>[/coast-commons/malibu/](../public/coast-commons/malibu/index.html)<br>[/coast-commons/manhattan-beach/](../public/coast-commons/manhattan-beach/index.html)<br>[/coast-commons/marina-del-rey/](../public/coast-commons/marina-del-rey/index.html)<br>[/coast-commons/playa-del-rey/](../public/coast-commons/playa-del-rey/index.html)<br>[/coast-commons/redondo-beach/](../public/coast-commons/redondo-beach/index.html)<br>[/coast-commons/san-pedro/](../public/coast-commons/san-pedro/index.html)<br>[/coast-commons/torrance/](../public/coast-commons/torrance/index.html)<br>[/coast-commons/venice/](../public/coast-commons/venice/index.html)<br>[/experiments/ai-100/weekend.html](../public/experiments/ai-100/weekend.html)<br>[/beach-commons/v1](../src/pages/beach-commons/v1.astro)<br>[/beach-commons/v2](../src/pages/beach-commons/v2.astro)<br>[/beach-commons/v6](../src/pages/beach-commons/v6.astro)<br>[/beach-commons/v7](../src/pages/beach-commons/v7.astro) |
| `blockworks.co` | 3 | 403 | [/whip-round/research/crowds/](../public/whip-round/research/crowds/index.html)<br>[/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `blockworks.com` | 1 | 403 | [/whip-round/research/crowds/](../public/whip-round/research/crowds/index.html)<br>[/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `blogs.cardiff.ac.uk` | 1 | 403 | [/pray/seven/mend/](../public/pray/seven/mend/index.html) |
| `cdc.gov` | 1 | 403 | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) |
| `cdip.ucsd.edu` | 1 | unverified | [/waves/](../public/waves/index.html) |
| `celosangeles.ucanr.edu` | 1 | 403 | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) |
| `chichester.co.uk` | 1 | 403 | [/whip-round/research/crowds/](../public/whip-round/research/crowds/index.html)<br>[/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `claude.ai` | 1 | 403 | [/loom/call/](../public/loom/call/index.html) |
| `codepublishing.com` | 2 | 403 | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) |
| `cryptobriefing.com` | 3 | 403 | [/whip-round/research/crowds/](../public/whip-round/research/crowds/index.html)<br>[/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `cryptoslate.com` | 1 | 403 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `dailynexus.com` | 1 | 403 | [/coast-commons/sb-surf-house/](../public/coast-commons/sb-surf-house/index.html) |
| `defillama.com` | 2 | 403 | [/whip-round/research/tezos/](../public/whip-round/research/tezos/index.html) |
| `doi.org` | 3 | 403 | [/ai-thesis-atlas/](../public/ai-thesis-atlas/index.html)<br>[/ues/ai-thesis-lab/](../public/ues/ai-thesis-lab/index.html) |
| `elsegundo.chevron.com` | 1 | unverified | [/el-segundo-motors](../src/pages/el-segundo-motors.astro) |
| `eprints.soton.ac.uk` | 1 | 401 | [/baby-bonfire/house-power/](../public/baby-bonfire/house-power/index.html) |
| `forum.cabin.city` | 1 | unverified | [/coast-commons/sb-surf-house/](../public/coast-commons/sb-surf-house/index.html) |
| `help.jasper.ai` | 1 | 403 | [/reviews/ai-work-life](../src/pages/reviews/ai-work-life.astro) |
| `helpx.adobe.com` | 1 | 403 | [/pantone/](../public/pantone/index.html)<br>[/ues/pantone/](../public/ues/pantone/index.html) |
| `hermosabeach.gov` | 2 | 403 | [/coast-commons/hermosa-beach/](../public/coast-commons/hermosa-beach/index.html) |
| `ideogram.ai` | 1 | 403 | [/about](../src/pages/about.astro) |
| `inkl.com` | 1 | 403 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `innovate.ucanr.edu` | 1 | 403 | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) |
| `krausehouse.mirror.xyz` | 2 | 403 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `kyoto.travel` | 1 | unverified | [/pray/seven/mend/](../public/pray/seven/mend/index.html) |
| `lacountylibrary.org` | 1 | unverified | [/hold/](../public/hold/index.html) |
| `legalcommunity.it` | 1 | 403 | [/whip-round/research/ledger/](../public/whip-round/research/ledger/index.html) |
| `leginfo.legislature.ca.gov` | 1 | 403 | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) |
| `manhattanbeach.gov` | 1 | 403 | [/coast-commons/manhattan-beach/](../public/coast-commons/manhattan-beach/index.html) |
| `medium.com` | 3 | 403 | [/print-shop/](../public/print-shop/index.html)<br>[/whip-round/research/tezos/](../public/whip-round/research/tezos/index.html)<br>[/about](../src/pages/about.astro) |
| `nawcc.pastperfectonline.com` | 1 | 403 | [/pray/seven/write/](../public/pray/seven/write/index.html) |
| `news.tezoscommons.org` | 3 | 403 | [/whip-round/research/tezos/](../public/whip-round/research/tezos/index.html) |
| `omm.com` | 1 | 403 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `planning.lacity.gov` | 1 | 403 | [/coast-commons/playa-del-rey/](../public/coast-commons/playa-del-rey/index.html)<br>[/coast-commons/san-pedro/](../public/coast-commons/san-pedro/index.html)<br>[/coast-commons/venice/](../public/coast-commons/venice/index.html) |
| `pointcast-devnet.mhoydich.workers.dev` | 1 | 405 | [/case-studies/a-bots-visit](../src/pages/case-studies/a-bots-visit.astro) |
| `pointcast.xyz` | 1 | 401 | [/me](../src/pages/me.astro) |
| `publichealth.lacounty.gov` | 1 | unverified | [/pacific/](../public/pacific/index.html) |
| `pvestates.org` | 2 | 403 | [/coast-commons/palos-verdes-estates/](../public/coast-commons/palos-verdes-estates/index.html) |
| `qwen-weather-memory.mhoydich.chatgpt.site` | 1 | 401 | [/qwen-good-intelligence](../src/pages/qwen-good-intelligence.astro) |
| `sacred-texts.com` | 2 | 403 | [/pray/eighty-four/](../public/pray/eighty-four/index.html) |
| `sec.gov` | 2 | 403 | [/coast-commons/sb-surf-house/](../public/coast-commons/sb-surf-house/index.html) |
| `skysports.com` | 1 | unverified | [/whip-round/research/crowds/](../public/whip-round/research/crowds/index.html)<br>[/whip-round/research/](../public/whip-round/research/index.html)<br>[/whip-round/research/price/](../public/whip-round/research/price/index.html) |
| `sos.wyo.gov:443` | 1 | 503 | [/coast-commons/sb-surf-house/](../public/coast-commons/sb-surf-house/index.html) |
| `stevenwilsonhq.com` | 1 | 403 | [/pink-floyd-timeline/Timeline-Reader.html](../public/pink-floyd-timeline/Timeline-Reader.html)<br>[/pink-floyd-timeline/](../public/pink-floyd-timeline/index.html) |
| `support.moo.com` | 1 | 403 | [/manufacturing/low-minimum-guide](../src/pages/manufacturing/low-minimum-guide.astro) |
| `tezos.b9lab.com` | 1 | unverified | [/whip-round/research/tezos/](../public/whip-round/research/tezos/index.html) |
| `ttc.lacounty.gov` | 1 | unverified | [/coast-commons/marina-del-rey/](../public/coast-commons/marina-del-rey/index.html) |
| `uqojk-wiaaa-aaaam-actiq-cai.icp0.io` | 1 | 503 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `water.ca.gov` | 1 | 403 | [/weather-atlas](../src/pages/weather-atlas.astro) |
| `whc.unesco.org` | 1 | 403 | [/qwen-silver-letter](../src/pages/qwen-silver-letter.astro) |
| `wildlife.ca.gov` | 1 | unverified | [/nature](../src/pages/nature.astro) |
| `www.arcade-museum.com` | 1 | 403 | [/arcade-remembrance](../src/pages/arcade-remembrance.astro) |
| `www.britishmuseum.org` | 1 | 403 | [/ues/cartography-course](../src/pages/ues/cartography-course.astro) |
| `www.cdph.ca.gov` | 1 | unverified | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) |
| `www.cochrane.org` | 1 | unverified | [/pray/places/](../public/pray/places/index.html) |
| `www.coindesk.com` | 1 | 429 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `www.cpsc.gov` | 2 | 403 | [/puzzles/make](../src/pages/puzzles/make.astro) |
| `www.crexi.com` | 1 | 403 | [/print-shop/](../public/print-shop/index.html) |
| `www.destinationelsegundo.com` | 5 | 403 | [/shortwave/park-radio/](../public/shortwave/park-radio/index.html) |
| `www.dezeen.com` | 1 | 403 | [/nouns-money/designers/](../public/nouns-money/designers/index.html)<br>[/nouns-money/library/](../public/nouns-money/library/index.html) |
| `www.ecb.europa.eu` | 2 | unverified | [/nouns-money/library/](../public/nouns-money/library/index.html)<br>[/business-feels](../src/pages/business-feels.astro) |
| `www.elsegundo.gov` | 3 | 403 | [/coast-commons/el-segundo/](../public/coast-commons/el-segundo/index.html) |
| `www.elsegundolibrary.gov` | 3 | 403 | [/pacific/](../public/pacific/index.html)<br>[/siddhartha/](../src/pages/siddhartha/index.astro)<br>[/ues/cartography-course](../src/pages/ues/cartography-course.astro) |
| `www.elsegundorecparks.gov` | 17 | 403 | [/shortwave/park-radio/](../public/shortwave/park-radio/index.html)<br>[/el-segundo](../src/pages/el-segundo.astro)<br>[/ues/cartography-course](../src/pages/ues/cartography-course.astro) |
| `www.eversheds-sutherland.com` | 1 | unverified | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `www.fenwick.com` | 1 | 403 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `www.ft.com` | 3 | 403 | [/whip-round/research/ledger/](../public/whip-round/research/ledger/index.html)<br>[/whip-round/sliver/](../public/whip-round/sliver/index.html) |
| `www.fxhash.xyz` | 1 | unverified | [/about](../src/pages/about.astro) |
| `www.goarch.org` | 1 | 403 | [/pray/year/](../public/pray/year/index.html) |
| `www.gov.ie` | 1 | 403 | [/pray/seven/wait/](../public/pray/seven/wait/index.html) |
| `www.gutenberg.org` | 3 | unverified | [/honey-keys/](../public/honey-keys/index.html)<br>[/sixscore/](../public/sixscore/index.html) |
| `www.hermosabeach.gov` | 2 | 403 | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html)<br>[/coast-commons/hermosa-beach/](../public/coast-commons/hermosa-beach/index.html) |
| `www.iea.org` | 1 | 403 | [/ai-thesis-atlas/](../public/ai-thesis-atlas/index.html)<br>[/ues/ai-thesis-lab/](../public/ues/ai-thesis-lab/index.html) |
| `www.imf.org` | 1 | 403 | [/ai-thesis-atlas/](../public/ai-thesis-atlas/index.html)<br>[/ues/ai-thesis-lab/](../public/ues/ai-thesis-lab/index.html) |
| `www.investing.com` | 2 | 403 | [/whip-round/research/crowds/](../public/whip-round/research/crowds/index.html)<br>[/whip-round/research/ledger/](../public/whip-round/research/ledger/index.html) |
| `www.lagunabeachcity.net` | 1 | 403 | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) |
| `www.lapl.org` | 1 | 403 | [/hold/](../public/hold/index.html) |
| `www.loc.gov` | 2 | 403 | [/cartography/learning](../src/pages/cartography/learning.astro)<br>[/ues/cartography-course](../src/pages/ues/cartography-course.astro) |
| `www.londonstockexchange.com` | 1 | unverified | [/whip-round/research/ledger/](../public/whip-round/research/ledger/index.html) |
| `www.losangeles.spaceforce.mil` | 1 | 403 | [/hoydich-play](../src/pages/hoydich-play.astro) |
| `www.manhattanbeach.gov` | 3 | 403 | [/coast-commons/manhattan-beach/](../public/coast-commons/manhattan-beach/index.html) |
| `www.midjourney.com` | 312 | 403 | [/features/good-form-strange-fortunes/](../public/features/good-form-strange-fortunes/index.html)<br>[/metaverse/publications/annual-cover.html](../public/metaverse/publications/annual-cover.html)<br>[/metaverse/publications/](../public/metaverse/publications/index.html)<br>[/art/v2/](../src/pages/art/v2/index.astro)<br>[/garden-signal/open-heart](../src/pages/garden-signal/open-heart.astro)<br>[/showcast/bells-bloom](../src/pages/showcast/bells-bloom.astro) |
| `www.moodygold.xyz` | 1 | unverified | [/linktree/](../public/linktree/index.html) |
| `www.morningstar.com` | 1 | 403 | [/whip-round/research/ledger/](../public/whip-round/research/ledger/index.html) |
| `www.nasdaq.com` | 4 | unverified | [/whip-round/research/ledger/](../public/whip-round/research/ledger/index.html) |
| `www.nature.com` | 1 | 503 | [/ai-thesis-atlas/](../public/ai-thesis-atlas/index.html)<br>[/ues/ai-thesis-lab/](../public/ues/ai-thesis-lab/index.html) |
| `www.noaa.gov` | 4 | 403 | [/air/](../public/air/index.html)<br>[/moon/](../public/moon/index.html)<br>[/pacific/](../public/pacific/index.html) |
| `www.npg.org.uk` | 1 | 403 | [/puzzles/](../src/pages/puzzles/index.astro) |
| `www.npr.org` | 1 | 403 | [/whip-round/research/crowds/](../public/whip-round/research/crowds/index.html)<br>[/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `www.nps.gov` | 1 | unverified | [/pacific/](../public/pacific/index.html) |
| `www.phmsa.dot.gov` | 1 | 403 | [/light-works/pacific-utility/build/](../public/light-works/pacific-utility/build/index.html) |
| `www.pif.gov.sa` | 1 | 403 | [/whip-round/research/price/](../public/whip-round/research/price/index.html) |
| `www.ralphlauren.com` | 1 | unverified | [/sunset-downs/style/](../public/sunset-downs/style/index.html) |
| `www.scaqmd.gov` | 1 | unverified | [/air/](../public/air/index.html) |
| `www.sec.gov` | 11 | 403 | [/coast-commons/sb-surf-house/](../public/coast-commons/sb-surf-house/index.html)<br>[/pantone/](../public/pantone/index.html)<br>[/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `www.tate.org.uk` | 1 | unverified | [/nouns-money/designers/](../public/nouns-money/designers/index.html)<br>[/nouns-money/library/](../public/nouns-money/library/index.html) |
| `www.techrepublic.com` | 1 | 403 | [/use-ai/](../public/use-ai/index.html) |
| `www.tesla.com` | 1 | 403 | [/collect](../src/pages/collect.astro) |
| `www.thestar.co.uk` | 1 | 403 | [/whip-round/research/price/](../public/whip-round/research/price/index.html) |
| `www.thursdayart.xyz` | 1 | unverified | [/linktree/](../public/linktree/index.html) |
| `www.torranceca.gov` | 3 | 403 | [/coast-commons/torrance/](../public/coast-commons/torrance/index.html) |
| `www.transparency.org.uk` | 1 | 403 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `www.uk.coop` | 1 | 403 | [/coast-commons/fresh-milk/](../public/coast-commons/fresh-milk/index.html) |
| `www.winston.com` | 1 | 502 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `www.yorkshireeveningpost.co.uk` | 1 | 403 | [/whip-round/research/rules/](../public/whip-round/research/rules/index.html) |
| `www.yorkshirepost.co.uk` | 1 | 403 | [/whip-round/research/crowds/](../public/whip-round/research/crowds/index.html) |
| `x.ai` | 1 | 403 | [/compute-hour/](../public/compute-hour/index.html) |

## Validation and deployment

- `npm run prebuild`: one test passes across all tracked public HTML pages; its negative fixture catches missing image, sound and download references.
- `git diff --check`: passes.
- No build artifacts or dependency installation were needed. No deploy or merge was performed.
