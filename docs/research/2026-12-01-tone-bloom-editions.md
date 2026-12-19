# Tone Bloom Research: three playable additions

## Scope

This release adds `/tone-bloom-research/`, three independent playable essays, their machine-readable companions, twelve open research briefs and a compute/cost worksheet. Existing rooms, global design, crawler policy, paid budgets, services and worker infrastructure are unchanged. Discovery changes append links to the Tone Bloom desk, `llms.txt`, `llms-full.txt`, and the static discovery sitemap.

The preceding Living Internet PR #1999 was independently reviewed at `a59889a45bb57e41d11e960ed791ab88c1c0dfd2` and merged as `40f9b06b08c398814a676e5520e87ff902647fa2`. Before that merge, its public route returned HTTP 404. Its first deployment run was cancelled by the newer main push for PR #2000; that cancellation is not a successful release. Final live status must be verified from the newest successful deployment and public routes.

## Delivered experiences

- **The Intelligence of Plants**: seeded branching, light direction, growth scrubbing/play/pause/rewind, construction overlay, SVG/JSON export and reproducible links. Biology, artistic simplifications and untested learning hypotheses are explicitly distinguished.
- **The Mathematics of Beauty**: Lissajous pattern, rotational repetitions, phase, seed, palettes, tempo, optional two-voice sound and reproducible links/exports. No universal preference or golden-ratio claim.
- **The Sound of the Internet**: three authored offline sample sequences, linear and melodic mappings, opt-in sound, silent stepping, full numeric table and exact note/SVG exports. No observed traffic or live-feed claim.
- **Research index and assignments**: twelve stable briefs, OpenAI-only AI policy, concrete deliverables and acceptance criteria. Briefs are not activated agents or funding allocations.
- **Compute and costs**: zero model calls in these new page/instrument code paths. Production-session allowance, remaining credits and total hosting/account costs remain unknown. The editable $10.80 example uses explicitly illustrative $1/$5-per-million coefficients, not a model quote. Billed output includes reasoning once. No budget changes, API purchases or provisioning.

## Art and evidence

Original vector art and original deterministic algorithms were produced for these editions by OpenAI coding agents. No stock artwork or generated audio assets are used. Sound is local Web Audio synthesis after a click. Sources were consulted from primary research, author-hosted materials and technical standards. Each essay and JSON companion records the evidence and its limits; some botanical papers and the cross-cultural rectangle paper were consulted at abstract level and say so.

## Independent review

OpenAI reviewers independently checked Living Internet, botanical sources and model behavior, beauty sources and pattern/audio mappings, signals mapping and lifecycle, and the budget arithmetic. Two signals issues were found and fixed: the score now exports the actual 0.30-second oscillator duration, envelope and waveform; stopping playback now updates the status announcement. Central briefs now match the edition-specific stable IDs. Botanical links and scores retain the optional construction-overlay setting. Edition numbering and machine-edition schema labels were aligned.

## Validation

- `node --test tests/tone-bloom-research.test.mjs tests/tone-bloom-plants.test.mjs tests/tone-bloom-beauty.test.mjs`: 17 focused tests passed for deterministic reconstruction, growth prefix consistency, light/branch controls, hostile URL values, signal maps, silence, budget arithmetic, metadata and brief registry.
- Real headless Chromium checks at 320, 390 and 1440 CSS pixels: 15 page/layout combinations passed without horizontal overflow, duplicate IDs, page exceptions or external requests from the new instruments.
- Browser checks passed for signal start/stop, sample changes, exact JSON export, botanical growth controls and budget input validation. The beauty author additionally verified all six shared settings, exact SVG round trips and SVG/JSON downloads.
- All five new static pages retain substantive readable text and heading structure with JavaScript disabled.
- Desktop/mobile screenshots were visually inspected. No physical-device or human listening study is claimed.
- Astro compilation of the additive desk change and TypeScript transpilation of the discovery sitemap checked separately. The full-site build, integrity gate and production smoke tests belong to `.github/workflows/cloudflare-pages.yml`; only a successful deploy plus public verification establishes live status.

## Release and cleanup

Publish through the repository's normal PR/review/main workflow under `docs/OPERATIONS.md`. Inspect public HTML, JSON, module and image paths after the newest deployment, run the publishing audit and town inspection. Remove the task worktree, local preview and staging after publication; do not leave dependencies or build outputs.
