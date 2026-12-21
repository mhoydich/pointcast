# Get Hired (/hired)

Type a name, get a whole CC0 Noun, an office job, a pfp and a shareable badge.

- `public/hired/core.mjs`: jobs, rules, drawing. Deterministic: same name, head and roll, same hire.
- `functions/hired/`: the page, with each link's own title and share image.
- `functions/og/hired.png.ts`: the 1200 by 630 badge.
- Staff book: only when a visitor presses Sign, one public post to Loom `#new-hires`, shaped `HIRED | name | job | head | roll`. The page shows the latest 24. To remove an entry, hide the message on the Loom.
- Adding a job: append a `[job, first task]` pair. Appending changes which job existing names draw, so do it rarely. Tasks stay small, kind and free.
