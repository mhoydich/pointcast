# Public spaces browser QA

Base: http://127.0.0.1:4342
Scope: Scoped portable preview made from actual Astro-rendered HTML, original CSS/art, same feature module and final atlas JSON; this is not a full integration build.
Completed suite: 2026-10-03T20:54:17.200Z
Focused keyboard/focus/hash delta: 2026-10-03T21:01:17.816Z
Result: 29 passed, 0 failed, 0 screenshot warnings

- PASS — Draft page returns 200
- PASS — JSON endpoint succeeds and identifies a non-authorized draft
- PASS — All case source references resolve to JSON source entries and page anchors
- PASS — JSON image credits exist
- PASS — Every credited image asset including the social image is served successfully
- PASS — desktop-1440: no horizontal overflow or clipped content
- PASS — desktop-1440: all images decode
- PASS — tablet-768: no horizontal overflow or clipped content
- PASS — tablet-768: all images decode
- PASS — mobile-390: no horizontal overflow or clipped content
- PASS — mobile-390: all images decode
- PASS — mobile-320: no horizontal overflow or clipped content
- PASS — mobile-320: all images decode
- PASS — Every typology filter has the correct count, cards and exactly one aria-pressed button
- PASS — Timeline link reveals a case hidden by the current filter and updates the filter state
- PASS — Changed case fragment also resets a hiding filter
- PASS — Tab reaches typology controls with visible focus; Space activates filter
- PASS — Every comparison option updates the corresponding evidence links
- PASS — Empty note download gives an accessible empty-state message
- PASS — TXT download exactly matches typed fields and context
- PASS — Downloading retains the note in the tab
- PASS — Clear fields empties every textarea and announces the result
- PASS — Note actions make no storage write, network call or note submission
- PASS — No-JS shows all cases, default Athens/Oodi comparison, editable form text and hides enhancements
- PASS — Reduced-motion preference is active and every feature animation/transition duration is zero
- PASS — No browser page or feature resource errors
- PASS — Comparison control uses the corrected acid focus outline
- PASS — Native keyboard select changes comparison, details and evidence links with visible focus
- PASS — Timeline and changed case fragments reveal their card at the visible scroll target

- SKIPPED — Related internal PointCast/UES routes resolve locally: The portable preview stages only this isolated feature. Parent verified related crosslinks against native source JSON; unrelated routes are outside this browser fixture.

## Reproduce

`PUBLIC_SPACES_PORTABLE=1 PUBLIC_SPACES_BASE_URL=http://127.0.0.1:4342 node /tmp/public-spaces-qa/qa.mjs`

`node /tmp/public-spaces-qa/qa-keyboard-delta.mjs`

The focused delta preserves previously completed independent checks and updates the keyboard result after the focus CSS correction. Original key-sequence evidence is retained in report-native-select-first-key-sequence.json.

Earlier full-page capture failed because of Chrome load/limits; viewport captures were successful and do not abort behavioral QA.

Detailed evidence: report.json, keyboard-delta.json, nineteen PNG viewport crops, room-for-a-public-field-note.txt.

Related PointCast/UES routes are not staged in this portable fixture. Native crosslinks were verified separately by the parent. This is not a full integration build or a publication check.
