# YMCA companion focused browser QA

Preview: http://127.0.0.1:4342/public-spaces/ymca/
Scope: Focused YMCA companion delta on the scoped portable preview. The original atlas report and its29checks are preserved unchanged; this is not a full integration build.
Result: 21 passed, 0 failed, 0 screenshot warnings

- PASS — Companion route returns200 and labels its HTML as a draft
- PASS — Companion JSON is served with draft status and publication disabled
- PASS — Every companion source reference resolves to JSON and an HTML source anchor
- PASS — All authored narrative, milestones, place details and exercises are rendered
- PASS — Companion adds no executable JavaScript
- PASS — Companion artwork has original-art credits and an interpretation note
- PASS — desktop-1440: no horizontal overflow or missing images
- PASS — tablet-768: no horizontal overflow or missing images
- PASS — mobile-390: no horizontal overflow or missing images
- PASS — mobile-320: no horizontal overflow or missing images
- PASS — Main atlas teaser and companion return link connect mutually
- PASS — desktop-1440: new main-atlas teaser fits without overflow
- PASS — tablet-768: new main-atlas teaser fits without overflow
- PASS — mobile-390: new main-atlas teaser fits without overflow
- PASS — mobile-320: new main-atlas teaser fits without overflow
- PASS — Keyboard skip link is visibly focused and transfers focus into main
- PASS — Keyboard evidence link has visible focus, scrolls to its source, and continues to its source URL
- PASS — No-JS retains the complete identical narrative, milestones, places and source list
- PASS — Inherited reduced motion keeps every companion and layout animation/transition at zero
- PASS — No companion page errors or failed feature resources
- PASS — Original29atlaschecks remain preserved byte for byte


Reproduce: `PUBLIC_SPACES_BASE_URL=http://127.0.0.1:4342 node /tmp/public-spaces-qa/qa-ymca-delta.mjs`

Screenshots: desktop-1440-hero.png, desktop-1440-history.png, desktop-1440-rooms.png, tablet-768-hero.png, tablet-768-history.png, tablet-768-rooms.png, mobile-390-hero.png, mobile-390-history.png, mobile-390-rooms.png, mobile-320-hero.png, mobile-320-history.png, mobile-320-rooms.png, desktop-1440-main-teaser.png, tablet-768-main-teaser.png, mobile-390-main-teaser.png, mobile-320-main-teaser.png, keyboard-skip-focus.png, keyboard-source-focus.png, nojs-mobile-hero.png, nojs-mobile-rooms.png

The original29atlaschecks remain in /tmp/public-spaces-qa/report.json. Historical claim accuracy and external institution access/opening status are outside this browser delta.
