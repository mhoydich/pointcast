# Packs: fewer files in the upload, same site

Cloudflare Pages takes at most 20,000 files in one deployment on the plan this account is on. Past that it refuses the upload and nothing new goes live. That happened on December 17 and 18, 2026.

So every deploy packs the finished build just before it uploads it (`scripts/pack-dist.mjs`). You don't have to do anything. Keep putting files in `public/` and pages in `src/pages/`.

## What it does

1. **Stylesheets.** Astro writes one stylesheet per page. If only one page uses it, it moves into that page. Same bytes, one request less.
2. **Presents.** The little pages people send each other (`/hi/`, the ones that load `/hi/gift.js`) each have a stylesheet and a script of their own, shared by two to six pages. Those move into the pages, so opening a present takes two requests less. Keep writing them as files in `public/`. A file stays a file when it needs an address: a script that starts a worker from itself, or anything another page loads.
3. **Packs.** The sets listed in `src/lib/packs.mjs` go into `/_pack`, a few files each, and every file keeps its address.
   - **Pictures:** a line in the deployed `_redirects` sends the old address to `/api/pack/{set}/{version}/{file}/pic`, and a small function hands the picture back.
   - **Data** (`only: 'json'`): a function beside the pages answers at the same address, with no redirect.

Everything stays on pointcast.xyz: no other host, no storage, no setting. Local development never packs anything, so what you see there is the plain files.

## If something goes wrong

- A set with anything odd in it stays as it was, and the run shows a warning.
- If the whole step fails, the build goes up unpacked. It still works.
- After the deploy, the run fetches two files from every pack at their own addresses. If one is missing or different, the run is red.

## Add a set

When a deploy warns that it's past 18,000 files, look at the largest folders in the run summary and add a line to `PACKS` in `src/lib/packs.mjs`:

- `from`: the folder's address, with a slash at both ends. For pictures, everything under it has to be a picture.
- `shards`: how many files to cut it into. Aim for 250 KB each for small files and up to 1 MB for big ones.
- For data beside pages, also add `only: 'json'` and a function like `functions/b/[file].ts`.

Then run `node --test tests/packs.test.mjs`.

**Good to pack:** a finished set of small pictures that pages load with `<img>`, and data files with one per page.

**Leave alone:**

- Link preview pictures. Some robots don't follow a redirect.
- Token metadata and token art.
- Anything a function reads with `env.ASSETS`.
- Audio, video, and pictures over about 1 MB.

Each packed picture a visitor loads runs one Pages Function, and the free plan has 100,000 of those a day for the whole site. A browser keeps a packed picture for good, because its address changes when the set does. Data files already ran a function before they were packed, so they add nothing.
