# PointCast Field — comparison sketch and release brief

## What this tests

PointCast's long-form Beach Commons work becomes the world model behind one
brief invitation:

1. A visitor understands the assignment on the first screen.
2. They spend roughly 30–90 seconds noticing something in the world.
3. They classify it with a few taps and, optionally, one sentence or photograph.
4. Their contribution becomes a designed field receipt.
5. The related article remains available as depth, not admission.

The prototype intentionally has no account, public count, submission endpoint,
location request, or simulated community data. Images selected through the form
remain in the browser.

## Prototype

Open `sketches/pointcast-now.html`.

Today's invitation is **Find the seat nobody designed**. It translates Beach
Commons V16 and V17 into a question broad enough to answer from the beach, a
sidewalk, a school, a loading dock, or a neighborhood block.

## Production route

PointCast already has `/now`, a live system-state page, and `/today`, a
deterministic daily-drop system. Keep both routes intact. The production route
is:

- Human invitation: `/field`
- Machine twin: `/field.json`
- Optional future receipt collection: `/field/receipts.json`
- Brand presented in the interface: `PointCast Field`

## Minimal live contract

A first public version only needs:

```json
{
  "id": "PC-FIELD-001",
  "date": "2026-07-30",
  "title": "Find the seat nobody designed",
  "durationSeconds": 90,
  "question": "What makes an object become a place?",
  "qualities": ["shade", "view", "shape", "convenience", "evidence-of-others"],
  "source": [
    "https://pointcast.xyz/beach-commons/v16",
    "https://pointcast.xyz/beach-commons/v17"
  ],
  "submissionStatus": "live-on-device-only"
}
```

Before accepting public contributions, define image retention, moderation,
consent, deletion, rate limits, accessibility, and whether anonymous field
notes are published verbatim or only synthesized into a later editorial
receipt.

## Success signal

Do not judge the experiment by time-on-article. The first useful signal is:

- 25 completed field receipts
- 5 people who return for a second invitation
- 3 contributions that materially change the next PointCast edition

The experiment works if brief acts of attention create better subsequent
editorial work.
