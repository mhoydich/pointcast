# Manus brief — First Bench at Hilltop Park

**Audience:** Manus operating on the open web (City of El Segundo Parks & Recreation site, Google Maps, county property records) via computer-use.

**Context:** PointCast Commons launched at https://pointcast.xyz/commons with the principle *access first, ownership last*. Phase 0 is mapping; Phase 1 is stewardship. The pilot pursuit is **First Bench** — a single west-facing bench at the southwest corner of Hilltop Park (El Segundo) that turns a parking-lot view into a Marine Layer dawn-sit anchor. Threshold has been met (64 of 25 ledger weight). The next move is real-world: confirm the donation pathway with the city before we publicly commit the build.

This is research and intake, not negotiation. Do not contact anyone or submit any forms. The goal is a one-page intake packet Mike can review before reaching out himself.

---

## Task M-bench-1 — Confirm the southwest corner

1. Open Google Maps satellite view, search "Hilltop Park El Segundo CA".
2. Identify the southwest corner of the park (the ridge facing west, toward the refinery and the marine layer).
3. Capture: a screenshot of the corner from satellite, a screenshot of any street-level imagery available, and one line on what is currently there (lawn / fence / existing seating / nothing).
4. Note coordinates (lat, lng) of the proposed bench placement.

**Deliverable:** two screenshots and a 3-line description in the log file.

## Task M-bench-2 — Find the donation pathway

1. Visit https://www.elsegundo.org and locate the Parks & Recreation department page.
2. Look for a "Donate a Bench" / "Memorial Bench" / "Park Improvement Donation" program. El Segundo has historically accepted bench donations via a permit application.
3. If a program exists, capture: the page URL, the per-bench cost (we estimated $1,800 — verify), the application form URL or PDF, the contact email or phone, and the typical timeline from application to install.
4. If no program is publicly listed, capture: the Parks & Recreation main contact (general phone + email + department head if listed), and a screenshot of the page that confirms the absence.

**Deliverable:** structured notes, no calls placed, no forms submitted.

## Task M-bench-3 — Adjacent precedent

1. Walk Google Street View around Hilltop Park looking for existing donor benches (small plaques on benches indicate the program exists in practice).
2. Note 1–3 examples with screenshots if found. Do not capture identifiable people.
3. If Imperial Avenue overlook or Library Park show donor benches, note those too — they would be Phase 2 candidates.

**Deliverable:** 0–3 screenshots of existing donor benches with location notes.

## Task M-bench-4 — Property and jurisdiction sanity check

1. Confirm Hilltop Park is City of El Segundo property (not LAUSD, not county, not LAX). Quick check: City of El Segundo parks list, or county parcel viewer.
2. If anything looks off (joint jurisdiction, easement, school-adjacent), flag it loudly at the top of the log.

**Deliverable:** one line of confirmation or one paragraph of "stop, this is more complicated than we thought."

---

## Where to write the result

`docs/manus-logs/2026-05-02-first-bench-intake.md`

Skeleton:

```markdown
# First Bench intake — Hilltop Park

**Date:** 2026-05-02
**Operator:** Manus
**Scope:** Research only. No contact. No submissions.

## Location
- Coordinates:
- Current state:
- Screenshots: [list]

## Donation pathway
- Program exists: yes / no
- Program URL:
- Cost confirmed:
- Application path:
- Contact:
- Timeline:

## Precedent benches
- [list with screenshots]

## Jurisdiction
- City of El Segundo: confirmed / not confirmed / complicated

## Flags for Mike
- [anything that needs his judgment before next step]
```

---

## Acceptance criteria

- All four tasks attempted, with deliverables captured even if a task hits a dead end.
- No emails sent. No forms submitted. No phone calls placed.
- Log file written, committed via PR or shared as a comment for Mike to merge.
- Total time budget: 45 minutes. If any task takes longer than 15 minutes alone, stop and write what you found.

## Mike approval required for

- Submitting the donation application.
- Sending the introductory email to Parks & Rec.
- Naming the bench publicly with a specific donor.
- Committing PointCast Commons funds against this pilot.
