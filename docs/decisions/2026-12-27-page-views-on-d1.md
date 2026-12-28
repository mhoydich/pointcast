# Page views on D1, 2026-12-27

## What was wrong

- `/api/views` added up KV batches, at most 400 for one answer. On 2026-12-27 its "last 7 days" read 408 views, and
  an answer took 18 to 27 seconds.
- Every batch is a KV write, and KV writes come out of one daily allowance for the whole account
  ([KV write diet](2026-09-02-kv-write-diet.md)). Counting eight more sites there would have taken it from the drum
  and presence.

## Decision

`/api/analytics` adds every page view to a row in D1 (`AUTH_DB`): site, UTC day, path, number. Nothing about the
visitor is in it. Views wait up to ten seconds in memory and go in together. The first view makes the table, so there
is no migration to run. The code is `src/lib/page-views.mjs`.

Sign-in uses the same database, so the cost has a ceiling. Measured on Cloudflare's local runtime with 90 days of
history and 2,200 pages a day (198,000 rows):

| Question | Rows |
| --- | ---: |
| Save one page's views | 1 written, 2 the first time that day |
| One page's week (`/api/views?path=`) | 22 read |
| One whole day, all sites | about 14,000 read, once when the day is over and at most every 10 minutes for today |

One running copy of the site writes at most 3,000 rows a day, so a flood of made-up addresses stops there. On a very
big day the count is therefore a floor.

## What stays

PointCast's KV batches are written exactly as before, because `scripts/score-live.mjs` reads them. Once the scoreboard
reads D1 instead, they can go, and those writes come back.

## Counting another site

1. Add it to `STUDIO_SITES` in `src/lib/studio.mjs` and to the list in `public/visits.js`. A test keeps the two the same.
2. Put `<script src="https://pointcast.xyz/visits.js" defer></script>` in its pages.
3. Say so on its privacy page.

Not counted here:

- **elsegundo.xyz** adds up its own visits. `studio_visits` reads its open totals.

Counted via `/visits.js` (excluding quiet/local-only pages):

- **industrynext.xyz**, **stampz.xyz**, and **officenoun.xyz** (after updating `/privacy/` on 2026-12-28).
