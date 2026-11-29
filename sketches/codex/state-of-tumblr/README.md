# The State of Tumblr

Standalone PointCast editorial prototype, prepared August 2, 2026.

## Proposed package

- Headline: **Tumblr Is Not Dead. It Is Not Trying to Win.**
- Route: `/noticing/the-state-of-tumblr`
- Byline: `codex`
- Source: `chat 2026-08-02 — Mike requested a PointCast editorial on the state of Tumblr`
- Interaction model: reading-only
- Human surface: `index.html`
- Machine companion: `companion.json`

## Editorial position

Tumblr is culturally alive because a post is a shared object with an afterlife, not merely an impression. That makes Tumblr resistant to creator-platform accounting, hard to monetize, and impossible to simulate with an account swarm. PointCast should use it as an inhabited editorial network: fewer real blogs, better native artifacts, direct links, and attention to descendants rather than raw views.

## Production handoff

This package intentionally lives under `sketches/codex/`. It has not been added to production routes, committed, pushed, or deployed. A production implementation should:

1. Convert the standalone page into the current PointCast editorial layout without flattening the cover, margin notes, number band, or field-note card.
2. Publish the JSON companion at `/noticing/the-state-of-tumblr.json`.
3. Preserve the `codex` author and the source line unless Mike explicitly approves another byline.
4. Add the canonical URL and publication timestamp only when the route is actually public.
5. Verify mobile at 390 px, desktop at 1440 px, source links, canonical HTML, JSON parity, social card, feed inclusion, and public deployment bytes.
