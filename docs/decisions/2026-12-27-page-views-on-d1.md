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

## Directory URLs and the scoreboard, 2026-12-28

The browser scripts, the API and the scoreboard count `/loom`, `/loom/` and `/loom/index.html` together.
Only the literal trailing `index.html` is an alias. Case and other filenames are preserved.
The public API reads both keys for older data, groups them before ranking a day's pages and uses a
new daily cache version. No historical rows are changed. In a local D1 repeat of the workload above,
the two-key lookup took 36 rows and a day's ranking took 16,341. Both queries returned the same results
as before for data without aliases.

PointCast's own scoreboard still reads sampled KV batches for up to 90 days. New page-view entries
keep the event name, path, server time and sample weight. They discard client timestamps, IP hints,
query strings, fragments and other metadata. Older batches expire on their existing schedule.
Sister-site counts go only to D1. The event formats for other features have not changed.

## Which day somebody is on, 2027-01-01

Office Noun has two pages made for coming back to, and it wanted to know whether anybody does. Once a day, when somebody
guesses or puts a mark up, the page sends `/-/thats-one/9`: it is their ninth day there. The browser keeps the list of
days, for the page's own use. What arrives is the page's name and a number up to 31, in the same rows as everything else.

- Anything under `/-/` is left out of a day's total and its pages.
- `/api/views?returns=1&site=officenoun.xyz&days=31` adds them up. It is the one question that can ask for a month,
  because it only walks the few keys under `/-/`.
- Do Not Track, Global Privacy Control, embedded frames and robots send nothing, like `/visits.js`.

## Counting another site

1. Add it to `STUDIO_SITES` in `src/lib/studio.mjs` and to the list in `public/visits.js`. A test keeps the two the same.
2. Put `<script src="https://pointcast.xyz/visits.js" defer></script>` in its pages.
3. Say so on its privacy page.

Not counted here:

- **elsegundo.xyz** adds up its own visits. `studio_visits` reads its open totals.

Counted via `/visits.js` (excluding quiet/local-only pages):

- **industrynext.xyz**, **stampz.xyz**, and **officenoun.xyz** (after updating `/privacy/` on 2026-12-28).
