# The day machine

A slot machine at [officenoun.xyz/day](https://officenoun.xyz/day/) that deals one day at the office: who, where, and what happened. This repo holds the parts a static site can't do.

| Address | What it is |
| --- | --- |
| `/og/day/2026-12-22-48213.png` | the page to post, 1200 by 1500 |
| `/og/day/2026-12-22-48213-wide.png` | the same result as a link card |
| `/day/2026-12-22-48213` | a link that previews with its own picture, then opens the machine |
| `/day/feed.xml` | results as RSS, pictures included |

A result is a number from 1 to 115,200 and a date. 60 Nouns, 32 places and 60 things that happened. Nobody can type into it, so a picture can only say what's in `functions/_lib/office-day/core.js`.

- **Never reorder or remove a line in the three lists.** Every link ever shared counts from them. `tests/office-day.test.mjs` holds a fingerprint.
- `core.js`, `staff.js` and `letters.js` are the same files as `public/day/` in `mhoydich/officenoun`. Change both together.
- Three reels of one color make a perfect day, which is one pull in 16.
- The wall is the public Loom room `#office-day`. A note counts only when it carries one of our own links.

**Posting every result to a Tumblr by itself.** `/day/feed.xml` carries the picture, the words and the tags, so any service that turns a feed into posts can do it. It needs somebody signed in to that Tumblr to connect it once. No key or password belongs in this repo.
