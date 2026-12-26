# Tools for the deck (pointcast.xyz/cards/)

The cards themselves are in `functions/_lib/for-film/deck.mjs` on main, one line each. These are the tools used to make and check them. They need Chrome, Playwright for Python, Pillow, ffmpeg, and a local `wrangler pages dev` of the site's functions on port 8799. Paths are the ones from the session that wrote them: change `/home/claude/...` to yours.

After changing a card:

1. If somebody else turns up on it: `node scripts/for-cast.mjs` (on main) picks their pixels.
2. `node beats.mjs` lists any tune whose chords don't add up to the same length.
3. `sync.sh` copies the repo into the local server.
4. `node allcards.mjs`, then `python3 stills.py birthday` makes that card's link picture again (`all` for every one).
5. `python3 ends.py birthday 300x650 out.jpg` shows how it ends. `look.py` shows a whole film, `odd.py` the awkward names and sizes, `pages.py` the maker, the rack and the box.
6. `python3 sing.py birthday sam` plays it without speakers and prints how loud each part is. The tune should land between -14 and -17 LUFS. `g` in the deck is the knob.
7. `python3 flow.py chrome` and `python3 flow.py safari` walk from the rack to a box to a film and back.

Then `node --test tests/for-film.test.mjs` on main.

Added Dec 25, for the questions, the videos and pass it on:

- `askflow.py chrome` (or `safari`) has a whole conversation: a question, an answer, what you say to that, the next question.
- `askpage.py`, `clipslook.py` use pointcast.xyz/icebreakers/ and /clips/ on a phone, a small phone and a laptop.
- `strip.py` films the short ones as a strip. `passlook.py`, `passflow.py` and `passsizes.py` do the same for /pass/: with 1, 3 and 7 names, from one name to three, and on five screens.
- `sing.py` takes a whole address now, like `/pass/alex/sam`, not only a card.
- `tapname.py https://pointcast.xyz` puts a finger on "your name" and checks the box gets it. `keyb.py` shrinks the screen the way a phone's keyboard can. `passend.py` shows a finished song on four screens.

Added in the evening, for the card everybody signs and the plans:

- `signflow.py chrome` (or `safari`, and an address for the live site) has a whole signed card with real taps: start one, sign it, pass it, sign it, finish it, open it, say thank you.
- `signsizes.py` and `signodd.py` do it on five screens, with a keyboard up, with 1 to 12 names, and with awkward names. `signdark.py` does the cards with a night sky.
- `plans.py` plays the plans to their ends. `asksizes.py` and `asksizes2.py` check every question's buttons fit, down to 320 by 568.
- `shelves.py`, `clipsnew.py` and `whose.py` look at the icebreakers page, the videos page and its finder.
