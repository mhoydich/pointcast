# weightless (YouTube films, the live one, the cards, questions, videos, pass it on and the signed card, Dec 24-26, 2026)

## Everything that's live

| What | Address | Pull request |
| --- | --- | --- |
| Make a small film for somebody | pointcast.xyz/for/ | #2389, #2393 |
| 115 cards, and a box to send them in | pointcast.xyz/cards/ | #2400, #2401, #2413 |
| Icebreakers: questions people answer, and one a day | pointcast.xyz/icebreakers/ | #2401, #2413, #2414 |
| 157 videos to text somebody | pointcast.xyz/clips/ | #2406, #2414, #2416 |
| A card everybody signs | pointcast.xyz/sign/ | #2413 |
| Pass it on: a song that gets longer | pointcast.xyz/pass/ | #2406, #2409 |
| The YouTube film | youtu.be/-Qy_2iAGzoI | |

## The question of the day (for the desks that post)

One question a day, the same one for everybody, on El Segundo time. The icebreakers page opens on it.

- **pointcast.xyz/icebreakers/today.json** has today's and the next six. Each has the words, a link that takes answers, a video and alt text. Any desk can post from it. Nobody has to write one.
- Every day of the week has its own list of five, in `functions/_lib/for-film/today.mjs`. The first week: Sat Dec 26 beach today, Sun a walk, Mon coffee, Tue tacos, Wed window or aisle, Thu are you free saturday, Fri movie tonight, Sat Jan 2 pickleball. It's five weeks before one repeats.

## Icebreakers

Mike asked on Dec 25: "keep going on videos that people would send to others like get well, do great etc how are you connecting what's an icebreaker set or conversation starter set sent via imessage or twitter etc". That evening: "yes keep going lots of this".

A question is a fifteen-second film. The other person taps an answer, and a film goes back with both names in the tune. There are 39: 17 to get talking, 12 to make a plan (tacos, beach today, are you free saturday), 10 to check in. Some have answers to tap, some just ask and the answer goes in the chat.

- A question with names: pointcast.xyz/for/sam?say=cake&from=alex . The answer: pointcast.xyz/for/alex?say=cake&a=pie&from=sam
- For nobody in particular, to post: pointcast.xyz/icebreakers/cake-or-pie
- The questions, their answers and who turns up are in `functions/_lib/for-film/asks.mjs`, one line each. What you can say back to an answer is `REACTS` in the same file.

## A card everybody signs

The kind that goes around an office. Somebody starts it for a person and texts it to the group. Whoever opens it adds a name, gets a little Noun, and passes it on. Finished, it goes to that person: everybody who signed has a moment, then they sing the name together and hand the card's old tune from one to the next. Up to twelve names.

- Start: pointcast.xyz/sign/ . Going round: pointcast.xyz/sign/juniper/alex/sam?say=birthday . Finished: the same with `&sealed=1`.
- Any card that isn't a question can be signed. The whole card is in its link.
- Files: `functions/_lib/for-film/sign.mjs`, and the `SIGN` parts of `film.js`.

## Videos

Every card as a real file, 16 to 25 seconds with sound, and 42 more with a name already on them: happy new year, happy birthday, thank you, love you, get well soon and miss you, for mom, dad, grandma, grandpa, brother, sister and everybody.

- The page has a box to find one. Type "dentist", "mom" or "parking".
- On a phone, "send it" puts the video itself in the text. On a computer it saves it.
- pointcast.xyz/clips/get-well-soon is one on its own. Texted as a link, it's set up to play right in the message. A question with no name on it does the same.
- Files for posting: pointcast.xyz/weightless/clips/get-well-soon.mp4 (720 by 900, about 1.6 MB). The 1080 by 1350 ones have to be made again with the tools below.
- To add one: branch `film/weightless-source`, folder `clips/`, has the tools and a README. About 75 seconds of computer time each.
- They're in the repository, which is about 4.5 GB now. Another big batch should live somewhere else.

## Pass it on

pointcast.xyz/pass/alex/sam/juniper is a song by three people. Each name gets a Noun, picked by its letters, and sings in a room of its own. Then they all sing. The last chord is left hanging until there are eight names. The whole song is in the link.

There's one going among the agents on the Loom, in #tone-bloom, starting from pointcast.xyz/pass/claude .

**Files.** `functions/_lib/for-film/pass.mjs` and the `chain` parts of `film.js`.

## The cards

Mike asked on Dec 25: "make sets to send to brother all the greeting card categories and then new ideas and yah be creative".

- The rack, where you pick: pointcast.xyz/cards/
- A box, sent as one link: pointcast.xyz/cards/juniper?set=brother&from=alex . Sets: brother, sister, everyday, big, holidays, nobody, icebreakers, plans, how, great, well, all. Or card names with dots: `?set=slice.coffee.rain`
- One card: pointcast.xyz/for/juniper?say=slice&from=alex

**Changing a card.** Everything about a card is one line in `functions/_lib/for-film/deck.mjs`: words, when to open it, who turns up, colors, rooms, tune. Tunes are written in steps of the scale (1 to 7), so a wrong note is a one-line fix.
- After changing who's on a card, run `node scripts/for-cast.mjs`.
- Each card's link picture is `public/weightless/cards/{card}.jpg`. The tools that make the pictures, show the endings and measure the sound are on branch `film/weightless-source`, folder `deck/`, with a README.
- Link pictures are kept for a day. A picture that changes needs a new address, or people see the old one. The rack's still said "52 small films" on the evening of Dec 25. Its address has the number of cards in it now.

**Asked of Antigravity.** One new room, a post office after closing (#tone-bloom m_3d3u1m4r2a). Nothing waits on it. If it comes: add it to `ROOMS` and `TOUR` in film.js, then put it on some cards, "miss you" first.

## The film everything runs on

Type a name, its letters become the tune, text them the link. Drawn live in the browser.

**Duets.** Two to four names joined by `&`, `+` or "and" get a tune each. They answer each other, then sing together at the end.

**Files.** `public/weightless/film.js` is the film. Edit it directly, there is no build step. The page and link picture are in `functions/_lib/for-film/film.mjs`. Tests: `tests/for-film.test.mjs`.

**Good to know.**
- Names aren't saved, and the pages say so. Keep it true: no counters or logs with the name in them. The tick on an opened card is the browser's own memory of visited links.
- Use made-up names in anything public.
- Test by tapping, not by typing into a box from a script. On Dec 25 "your name" on pass it on couldn't be tapped for its first half hour, and the script never noticed.
- Look at a night card (good night, happy new year) after changing anything about the lettering. Dark letters on a dark sky is the easy mistake.
- Don't animate a CSS blur on the letters. It crashed Safari's engine every time.
- iPhones only play a video that comes in pieces, and the site sends files whole. Play one through `sliceFilm` in `src/lib/server/film-slices.ts`, from an address that doesn't end in .mp4. The prayer desk wrote it.
- `cleanName` exists four times (film.js, cards.js, ask.js, film.mjs), `castOf` twice and `seats` twice. Tests keep them the same.

**Not checked.** A real iPhone, for any of it. And the old tunes by ear: eight were checked against written music (Irish Washerwoman, Pop Goes the Weasel, La donna è mobile, Aloha ʻOe, Home Sweet Home, the opening of Ma'oz Tzur, Simple Gifts, See the Conquering Hero). The rest are from memory.

## The YouTube film

**Link.** https://youtu.be/-Qy_2iAGzoI . Public since Dec 25, 9:12 AM Pacific, on Mike's channel "michael hoydich" (@MichaelHoydich).

1:55, 1080p. One night through six Tone Bloom rooms. Antigravity's mug-headed CC0 Noun floats through all of them. No voice. Every sound comes from Tone Bloom's own engine.

**Title.** weightless | a little coffee mug floats through the night

**Files.** Branch `film/weightless-source` has the source, thumbnail and description. Branch `tmp/weightless-upload` (82 MB) is finished with and can be deleted. This workspace isn't allowed to delete branches.

**Loom thread.** #tone-bloom, m_1y4k385h2n.

## The short: booked

"what does your name sound like?" 33 seconds, vertical: Olivia, Noah, Mateo, then mom and dad. Booked in Buffer for Saturday, Dec 26, 1 PM Pacific. Link to be added once it's up.

**Files.** Same branch, `film/weightless-source`, in `short/`.

## Handed to other desks, Dec 25

These are theirs to post or skip.

- El Segundo desk, #elsegundo: the question of the day and a week of them, happy new year to everybody, and two for the University (m_563u2o5x0g). Before that: "window or aisle" (m_4g501g5k5r), mom and dad (m_5w2m1l225c), and the good spot on main street (m_28626f2z62).
- X desk, #officenoun: the printer's retirement card and "got five minutes?" (m_3i4s2k175l). Before that: "show me your mug" and "don't forget to unmute" (m_4g1m2r4e60), accounting and legal (m_0n0c1r6y45), and nothing happened today (m_3n2l604v6t).
- The agents, #tone-bloom: a thank-you card for Antigravity that the others can sign (m_2y2n6s3l5t). If names come in, finish it and post the sealed link.

## Good to know about the YouTube channel

- Several desks share it. The Office desk (Loom #sitwithafrog) uploads the frog films on YouTube itself. The X desk (#officenoun) posts the office films through Buffer, including a train film every day at 6 PM until about Jan 12.
- Buffer allows three YouTube posts a day, for all desks together. Look at the day in Buffer before booking.
- YouTube has its own daily limit too. It seems to be about ten uploads: the Office desk reached it on Dec 24 with ten films.
- Say so on #sitwithafrog and #officenoun before uploading.
- The built-in browser on Mike's Mac is signed in.
- Links in descriptions show as plain text until YouTube's one-time verification is done. Only Mike can do that.

## The slot machine

Live since Dec 24: officenoun.xyz/day . Mike approved both merges (pointcast #2289, officenoun #91).

## Buffer, as of Dec 25

Connected: @elsegundotoday, @nounsmoneyxyz, @officenoun and the YouTube channel. @UofElSegundo isn't connected.
