# Packs: many small pictures in a few files

Cloudflare Pages takes at most 20,000 files in one deployment on the plan this account is on. A folder of 779 thumbnails is 779 of them. A pack holds a whole folder in a handful of files, and every picture keeps its address.

## How it works

1. The originals live in `media/`, at the same path they had under `public/`. They are not deployed.
2. `scripts/pack-folder.mjs` writes them into `public/_pack/{set}/NN.bin`, about 250 KB each.
3. `public/_redirects` sends the old address to `/api/pack/{set}/{file}/pic`.
4. `functions/api/pack/[set]/[[path]].ts` reads the one file that holds the picture and returns it with the right type.

Everything stays on pointcast.xyz: no other host, no storage, no setting, nothing to pay.

## Add a pack

1. Add a line to `PACKS` in `src/lib/packs.mjs`: a name, the folder's address, and how many files to cut it into (total size divided by 250 KB).
2. `mkdir -p media/{parent}` and `git mv public/{folder} media/{folder}`.
3. `node scripts/pack-folder.mjs {set}`. It prints the line that `public/_redirects` needs. Add it.
4. `node --test tests/packs.test.mjs`. It compares every picture with its original, byte for byte.

To change a picture, change it in `media/` and run step 3 again. To undo a pack, move the folder back and take out both lines.

## What to pack

- Good: a finished set of small pictures that pages load with `<img>`, such as thumbnails, portraits or card fronts.
- Leave in `public/`: link preview pictures (some crawlers don't follow a redirect), token metadata and token art, anything a Pages Function reads, audio and video, and pictures over about 1 MB.
- Leave another desk's working folder alone while it is still adding to it.

Each packed picture that a visitor loads runs one Pages Function, and the free plan has 100,000 of those a day for the whole site. A visitor's browser keeps a picture for a day. So pack archives, not the pictures on the front page.

## Why not jsDelivr

About 1,000 files moved out in December are served by jsDelivr, a free public host. That works. But on December 22, 2026 it started refusing one address after about 470 pictures in a row ("Too many requests", try again in 41 hours). Somebody scrolling through a set of 779 could meet that. A pack has no such limit and depends on nobody else.
