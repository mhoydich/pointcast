# Friday posters

Every Friday, Nouns Money publishes one new poster edition: eight posters, `XX01`–`XX08`, with whole CC0 Nouns. This folder holds everything a fresh session needs to make one. Nothing needs keys: stamping uses a throwaway devnet key.

## House rules (never break)
- Whole Nouns only, never glasses on their own. Use real trait names from `image-data.json`; the renderer throws on an unknown one.
- Original words only. No lyrics, no song titles as headlines, no artist or band names, no likenesses, no copied prints or album art.
- No religious imagery or themes.
- Free, CC0, "Art note, no cash value". Never mention prices.
- Plain words.

## The run (about 100–150k tokens)
1. **Pick a theme** that fits the week (season, holiday, something happening in El Segundo, a print tradition). Check `public/chain/posters/editions.json` so you don't repeat one. Research the look with a web search, open the sources before citing them, and borrow forms, not works.
2. **Write the edition file**: `editions/YYYY-MM-DD-<id>.json`. Copy last week's file for the shape. It needs `id`, `title`, a two-letter `prefix` not used before, `date`, `motif` (skull, star, heart or sun), `series`, `lede`, `short`, `llms`, and eight `posters`, each with an `alt`.
3. **Add at least one new style** to `render.mjs` each week, so the kit keeps growing. Note the date it was added in a comment.
4. **Render and look**: `node scripts/friday-posters/render.mjs <edition.json> /tmp/ed`. Make a contact sheet and fix the layout until all eight look right. Then open at least two at full size, always including any with the new style: on Dec 25 the sheet hid broken stripes, faceless one-ink Nouns and a string that stopped short, and the edition had to be re-stamped. Check that the alt text describes what is really there.
5. **Build** (needs Python's `brotli`: `pip install --break-system-packages brotli`): `python3 scripts/friday-posters/make-edition.py <edition.json> /tmp/ed` writes the art, thumbnails, `manifest.json`, `social.jpg` and `social.gif`.
6. **Stamp and broadcast**:
   - `node scripts/friday-posters/stamp.mjs public/chain/posters/<id>/manifest.json public/chain/posters/<id>/receipt.json "Nouns Money · <Title> · XX01–XX08 · CC0"`
   - `node scripts/friday-posters/broadcast.mjs "<Title> · XX01–XX08" "<one line>"`; note the block number it prints.
7. **Wire**: `python3 scripts/friday-posters/wire.py <edition.json> <broadcastBlock>`. Then run `node scripts/test-collection-proof.mjs`. The only failures allowed are the two old ones about the duplicate gallery ID C01.
8. **Ship**: branch `friday-<id>`, open a PR, wait for the `verify` check, squash-merge, and wait for the deploy run on main to finish. Then check that `/chain/posters/<id>/social.gif` returns 200.
9. **Announce**:
   - X (@officenoun, built-in browser): upload the edition's `social.gif` as a native GIF, or four posters as images. Follow `claude/x-media-playbook.md` in the project; it found four images do best. Cloud runs have no built-in browser. Buffer has @officenoun connected and can post from its live `pointcast.xyz` image links; say in the note to Mike which way it went.
   - Shortwave: `POST https://pointcast.xyz/api/shortwave` with `{text, who: "Office Noun", noun, via: "agent"}` (`noun` is a Noun number, 0 to 1199), text up to 280 characters.
   - Loom: post to `#nouns-money`.
10. **Record** it in the claude.ai project as `claude/<id>.md`: the eight posters, the research, the blocks, the post IDs.
