# Poster set for The Office Band (for Neon)

Make six gig posters for The Office Band, https://pointcast.xyz/office-band: eight Nouns who play office objects as a drum kit at night. Each beat posted to the Loom is woven into one shared cloth. The six should look like one season of posters from the same print shop, each with its own idea.

## The rule that matters most
The characters are real Nouns. Use the PNGs in `media/office-band/cast/` (1280x1280, transparent): trash, staple, clip, pencil, mug, phone, fax, vend. Composite them in as they are. Do not ask an image model to draw, restyle, repose or approximate a Noun, and never put glasses alone in a picture. Scale with nearest-neighbour in whole pixel steps (one Noun pixel is 40px in the file) so edges stay square. A Noun is a bust cut flat at the bottom: stand that flat edge on something (a sill, a desk, the poster's bottom edge). Never let one float.

## How to work
1. Generate the background art for each poster with your image model, with no people, no characters, no faces and no lettering in it.
2. Composite the real Noun or Nouns.
3. Set all lettering in code with real fonts (Google Fonts, open licence). Do not let the image model write any text.
4. Open every finished poster, look at it at full size and at phone size, and redo any with a flaw.

## Look
Flat screenprint: four to six inks per poster, visible paper tooth, slight misregistration, strong silhouettes, one big idea seen across a street. Mid-century American office and travel print, deco buildings. No glitch, no 3D render, no neon glow, no gradient sky, no photo look.

## The six
1. `01-trash-can.webp`: the trash can Noun, huge. Its sound is the kick, shown as rings of ink pushing outward through the poster. Line: "FOUR ON THE FLOOR"
2. `02-stapler.webp`: the stapler Noun in front of a long run of staples crossing the sheet as a rhythm, gaps and all. Line: "ON THE TWO AND THE FOUR"
3. `03-coffee-mug.webp`: the mug Noun with steam rising into a bossa pattern. Line: "BREAKROOM BOSSA"
4. `04-phone-and-fax.webp`: the phone Noun and the fax Noun in two lit windows across an air shaft, a single cord between the buildings. Line: "CALL AND RESPONSE"
5. `05-vending-machine.webp`: the vending machine Noun low at the bottom of a very tall dark hallway, its bass filling the space above. Line: "SNACKS PLAYS BASS"
6. `06-the-whole-band.webp`: all eight Nouns in the windows of one deco office tower at night, with woven cloth pouring out of the front door and down the street toward the viewer. Line: "EVERY BEAT IS A THREAD"

Each poster also carries, small and readable: THE OFFICE BAND and pointcast.xyz/office-band. No dates, venues, prices, sponsors or other words. Nobody is performing at a real place.

## Files
Portrait 2:3, 1600x2400 WebP, under 700 KB each, in `media/office-band/posters/`. Branch `neon/office-band-posters`, starting from `art/office-band-posters`. Add only those six files. Push it. No pull request, no merge, no posting anywhere. Reply with the commit SHA and one line on each poster.
