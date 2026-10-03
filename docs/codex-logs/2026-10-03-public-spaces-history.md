# Room for a public — local review draft

Requested through parent task 01a0fe67-b861-75d8-959e-bc73743e003a, 3 October 2026: “and yah create a history of amazing public spaces and participation on pointcast”. Original research, writing, design and implementation by Codex for PointCast. This draft does not attribute the prose or experiences to Mike.

## Draft and ownership

- Fresh HOME worktree: `/Users/michaelhoydich/pc-public-spaces-history`, branch `codex/public-spaces-history-20261003`, starting at fresh `origin/main` `aa2869924f9a1dac0067c42be3938ca1080fc04d`.
- Isolated routes: `/public-spaces/`, `/public-spaces.json`, `/public-spaces/ymca/` and `/public-spaces/ymca.json`. Dedicated layout, no global activity clients, no edits to home, `/hoydich`, the UES hub, other projects, or canonical checkout.
- Page robots, JSON header and sitemap helper keep the feature a draft. Source JSON records `local-review-draft` and `publicationAuthorized: false`.
- No push, public PR, merge, deployment, outreach, registration, governmental submission or social post. The exclusive publication lane remains with task 01a10309-d270-708a-ab02-fa8301c0c016; the parent must confirm this feature’s inclusion before publication.

## Contents

Nine historical cases: Athenian Agora, Piazza del Campo, Boston Common, Central Park/Seneca Village, Jemaa el-Fna, Cheonggyecheon, Medellín’s Santo Domingo library park, Granby Four Streets and Oodi. Three local cases: Library Park/library, Recreation Park and the Main Street farmers market. Each separates participation, exclusions or unanswered questions, decision/funding/care and an editorial lesson.

The visual atlas has six typology filters, an equally spaced milestone timeline, a two-place comparison with source references, three private design exercises and a plain-text note download. All historical cases, the default Athens/Oodi comparison and the exercise fields remain readable without JavaScript. Native buttons/selects, a skip link, visible focus, live result announcements, reduced-motion rules and print styling are included. Notes are not saved or submitted; typed form values may be restored by the browser.

The machine edition contains 32 institutional/primary sources, evidence scopes, retrieval limitations, date meanings and original image credits. The cover and six typology plates are original conceptual SVG drawings. The PNG is derived from the cover. No institutional photos, third-party visual assets or purported historical reconstructions are used.

## Research findings

- Athens is a democracy-era snapshot; the main Assembly met at the Pnyx, not simply in the Agora. Women’s physical presence and economic/religious work are distinct from political franchise. Direct ASCSA archaeology and Blackwell’s institutional overview support this distinction.
- Seneca Village was founded in 1825; legal land vesting was in 1856 and eviction completed in 1857. The park’s landscape achievement is presented alongside displacement.
- Jemaa el-Fna’s institutional accounts differ on origins. The timeline uses verified 1922 protection and 2008 inscription, without inventing a founding date.
- Granby’s funding account is tied to World Habitat’s 2016 award record, not represented as a current financial audit.
- Seoul’s no-direct-compensation policy is distinguished from relocation-related support. Treated pumped water and continuing care complicate a simple “restored nature” account.
- Medellín’s 2015 closure and itinerant service response are historical facts, with no assertion about current opening.
- The local 1930 date labels an archive image, not a founding. A 2021 book sale is an announced event. The farmers market’s 2020 health/circulation rules are dated history. Local founding dates, current hours and blanket access rights are not claimed.
- Verified native JSON supports UES course crosslinks and IndustryNext’s proposed Communications Lab (applications closed). No verified `localstudies` destination was found; none was invented.

## Checks and review

Independent source/static review found no remaining blocker after fixes for filtered timeline targets, history-fragment scrolling, dark-background focus contrast and draft sitemap discovery. Source IDs, assets and references resolve. Both the page and dedicated layout pass Astro transformation with zero diagnostics and esbuild parsing. Scoped data/export checks pass all six populated typologies, literal text preservation, blank-note rejection and draft indexing guards.

One bare all-routes build was started before the parent’s temporary shared-Mac build hold. It exited with signal status 143 during dependency optimization; this is not a passing full build. No replacement all-routes build was started. A template citation expression was subsequently corrected after an actual request exposed an Astro parser ambiguity; generated JavaScript and HTTP rendering were rechecked.

The final actual Astro dev routes responded HTTP 200: the atlas with 172,002 bytes and the YMCA companion with 106,511 bytes. The companion JSON returned HTTP 200 with application/json and X-Robots-Tag: noindex. Shared chrome import and Vite navigation timeouts led to a dedicated feature layout and a lightweight portable browser preview on port 4342. The latter uses the actual successful SSR HTML and inline CSS, the same authored interaction module/data, and original assets, with Vite-only development scripts removed. It is a scoped UI preview, not a full production build; unrelated PointCast routes are not staged there. Browser evidence is recorded separately in the local `evidence/public-spaces` directory.

## Publication handoff

Remain local until the parent confirms inclusion. Then reconcile against fresh main, rerun the bare build when the shared build lane is clear, review the final source head, and route publication through the exclusive publisher. Draft labels, indexing guards and machine publication flags should change only as part of the explicitly approved publication edit. Do not infer that prior approval for other current releases covers this new feature.

Automatic approval review rejected a separate publisher status message because this delegation authorizes returning here. No workaround or external message was used; the parent receives this handoff through the normal task result.


## Linked tribute: NYC, East Coast and the national YMCA

The parent added Mike’s request, “and yah tribute to new york city east coast ymca and yah national on pointcast”. A distinct companion, “For the rooms that hold us”, links reciprocally to the atlas without altering shared navigation or other projects. Original evocative editorial writing is labeled separately from source-backed history. No personal membership, experience, memory or private history is attributed to Mike.

The companion has six documented places (the Bowery Young Men’s Institute, Anthony Bowen’s Twelfth Street YMCA, Harlem YMCA, West Side YMCA, Bedford-Stuyvesant YMCA and Schomburg/135th Street library), nine selected milestones, 20 institutional/primary sources and two private exercises. Courts, pools, arts, service, education and community archives are read alongside dues, program limits, race/gender exclusions, property adaptation, funding and ongoing care. The national resource office and independent local authority are distinguished visibly. No photo or logo is reused; the additional SVG plate is original conceptual art with source JSON credits.

Research corrections retained in the authored copy:

- Basketball’s invention site was Springfield’s independent school, then named the International YMCA Training School. A local YMCA rented other space; the school owned the gym.
- Holyoke volleyball is dated to 1895 without a guessed exact invention day.
- Harlem’s branch dates to 1901, while the present building opened January 1, 1933. The landmark report separates programs for girls/women in 1955 from a residential floor for women in 1964.
- The Harlem construction account names a board appropriation and philanthropic contributions, alongside an unsuccessful subscription campaign; it does not romanticize a successful community construction fundraiser.
- The NYC landmark report describes official segregation through 1946; YMCA of the USA dates a racial-discrimination ban to 1967. Both source dates are attributed, and the draft does not reconcile them into an unsupported universal integration year.
- Schomburg’s special division opened May 8, 1925; the Carnegie-funded collection acquisition occurred in 1926. The 1981–1982 Harlem in Transition series was held at several venues; six community forums were not recorded.

Independent review cleared all history, source references, isolation and scoped source parsing after these refinements. Final source/asset reference checks pass, including all four draft sitemap paths. Source JSON totals 52 institutional/primary entries across the two editions.

## Preserved review evidence

The original atlas browser suite passed 29 checks with zero failures and 19 viewport captures: desktop1440, tablet768, mobile390/320, filters, all comparison options, keyboard filter/native-select focus, source updates, timeline/hash targets, literal TXT export, empty/clear states, no storage/network submission, no JavaScript and reduced motion. The focused correction computes an acid 3px focus ring. The initial macOS popup test setup is retained as earlier evidence and is not a remaining control defect.

`evidence/public-spaces/report.md` and `report.json` preserve that suite. `evidence/public-spaces/portable-preview/` preserves the scoped preview made from actual successful Astro HTML, final source CSS/JSON, the authored interaction module and original SVG/PNG assets. Serve the bundle with `python3 -m http.server 4342 --directory evidence/public-spaces/portable-preview`. Development-only Vite scripts are removed; the companion has no executable script. The preserved QA scripts depend on the Mac’s installed Chrome and the Playwright package path documented in their imports.

`astro-render-proof.json` and the saved HTTP headers record actual route/JSON responses. The original bare-build interruption log is retained; it remains an unproven full build, with no restart under the parent’s shared publication-lane hold. These are local review artifacts, not a publication or production proof.


The companion’s focused browser suite passed 21 checks with zero failures and 20 screenshots. It verifies desktop1440/tablet768/mobile390/mobile320, no overflow or missing images, every narrative field and citation, reciprocal navigation, all four new teaser bounds, keyboard skip/source focus, complete identical no-JS content, reduced motion and absence of executable companion scripts/resource errors. The original atlas report’s checksum remained unchanged. Separate evidence is in `evidence/public-spaces/ymca/report.md` and `report.json`; both rendered visual reviews pass. Combined scoped UI total: 50 passing checks, zero remaining failures.

After saving actual Astro response evidence, this task stopped only its own port4341 development server to free resources on the shared Mac. The lightweight portable preview remains on port4342; the saved bundle can be served again independently. No dist directory was left. The unmerged HOME worktree is retained for parent review and a later authorized integration build; it should be removed after its work is included or explicitly discarded.
