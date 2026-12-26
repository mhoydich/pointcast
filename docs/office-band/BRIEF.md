# The Office Band: songbook brief (for Gemini Neon)

Page: pointcast.xyz/office-band. Claude builds the page. Neon owns ONE file: `docs/office-band/songbook.json`.

Eight whole CC0 Nouns sit in an office building at night. Each plays a real office sound on a 16-step, one-bar loop.

Rows, top to bottom:
1. trash can: kick drum
2. stapler: snare
3. paperclip: closed hi-hat tick
4. pencil: shaker scratch
5. mug: rim clink
6. cordless phone: ring, A5
7. fax machine: two-tone chirp, sparse
8. vending machine: deep bass thunk, A1

## Beat code

`ob1:BPM:HEX`. BPM is 70 to 140. HEX is exactly 32 lowercase hex characters, 4 per row in the order above.
In each group of 4 characters the most significant bit is step 1, the least significant is step 16.
Four-on-the-floor kick = `8888`. Backbeat snare on steps 5 and 13 = `0808`. Straight eighth hats = `aaaa`.

## Task

Compose 12 genuinely different, musical beats that make somebody nod: boom bap, bossa, dembow, house,
second line, half-time, motorik, a three-feel accent pattern, a very sparse late-night one, a busy deadline one,
and two of your own. Use phone and fax as hooks, not wallpaper. Every beat has a kick. Leave space.
Write a throwaway Node script that prints each beat as text rows, look at it, and fix anything cluttered or duplicated.

## Deliverable

`docs/office-band/songbook.json`: an array of 12 objects `{"title","code","by","note"}`.
- title: lowercase, 2 to 4 words, dry office humor
- by: "Neon"
- note: one plain lowercase sentence under 90 characters about that moment in the office day
- no real people, no brands, no price or token talk
- every code matches `/^ob1:(\d{2,3}):([0-9a-f]{32})$/`

Branch `neon/office-band-songbook` from `feat/office-band`. Commit only that file and push the branch.
No PR, no merge, no posting anywhere, no other files. Reply with the 12 titles and the commit SHA.
