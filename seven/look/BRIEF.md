# 2. Look (morning)

**The one thing:** look down. Every round spot of light under a tree is a picture of the sun. Then the moon goes across it, and all of them show you.

**The place.** You are standing in a small old courtyard in the shade of one big tree, about ten in the morning, looking down at worn pale limestone paving. Joints with a little moss, a few fossils and chips in the stone, five or six real fallen leaves. A bit further off, a shallow round stone basin, 44 cm across, set in the paving and full to the brim with still, clear water.

**Camera.** Eye 1.6 m up, looking down about 62 degrees, vertical field about 56 degrees, so the bottom of the picture is just ahead of your feet and the top is a few steps away. The sun is in front of you, 48 degrees up, so light comes toward us and the basin, 1.44 m ahead, mirrors exactly the patch of sky where the sun is. Tall: basin in the upper right third. Wide: basin right of centre; more paving left.

**The truth this room is built on.** A gap in the leaves much smaller than its distance works as a pinhole. It throws an image of the sun whose width is its height above the ground divided by 107: 3 cm from 3 m, 9 cm from 10 m. The image is round whatever shape the gap is, and stretched along the sun's direction by 1/sin(48°), about 1.35, on level ground. Bigger gaps give brighter, softer-edged spots; tiny gaps give dim, crisp ones. So build the light that way:
- 600 to 900 gaps, hung in 5 or 6 boughs at heights from 2.5 to 10 m, many small ones and a few big. Each is one soft-edged sprite of the *visible sun* added into a light map in linear light, laid where its ray lands. Edge softness is the gap's radius; brightness is the gap's area over the image's area.
- The sprite's shape is the sun minus the moon. When the moon moves, every sprite changes shape at once, mirrored the way a pinhole mirrors (left-right and up-down).
- Add the light through leaves: big, low, very soft green-gold patches; and a few near leaf and twig shadows, blurred by the same sun, so it reads as a tree and not as bubbles. Where nothing gets through: blue sky-shade, never black.
- The wind is one slow travelling gust field. A bough sways as a whole (a few cm at 0.3 to 0.6 Hz, more for the high ones on the ground) and its leaves flutter (3 to 5 Hz, opening and closing gaps: brightness, a little size). Neighbouring spots move together. Calm spells matter.
**Get this right first and the rest is easy.** Look at photographs in your memory of a pavement under a beech at ten in the morning: overlapping soft coins of light, three or four brightnesses deep, warm white over cool blue-grey.

**Stone.** Limestone slabs of different sizes, laid by hand, not a grid: cream-grey, slightly dished by feet, pores, faint fossils, moss and dust in the joints. Relief lit by the same low-ish sun, so edges catch it inside a spot and disappear outside.

**Water.** The basin mirrors the canopy from below: dark moving leaves with bright holes of sky, and between them the sun itself, broken up, glinting, never fully clear. Fresnel, a lip of wet darker stone, a faint view of the bottom near us. A leaf or a seed lands on it once in a while and rings go out.

**What happens.** It runs by itself, about three minutes, whether or not anyone touches it.
- 0 s: `S.words.start`. 7 s: `lines.touch`, for 7 s. 17 s: `lines.fact`, 8 s. 27 s: `lines.count(n)`, where n is the number of spots really on the screen and bright enough to see at that moment. 34 s: silence.
- Touch: a branch bends where the finger is. The spots near it slide with the finger (heavier than you'd think), gaps open, more sun falls through, and when it lets go the branch swings back and settles, with one or two small leaves coming down. S.buzz(6) on taking hold.
- 42 s: `lines.keep`. 46 s: the moon takes its first bite, at the edge. As soon as anybody could notice (about 8% covered): `lines.bite`, 5 s. Then silence. Every spot is a fat crescent, then a thin one. From 46 to 104 s the sun goes from full to covered. The light falls in proportion, but eyes adapt, so let it dim to about a fifth by the end; it goes silver and slightly steel, shadows get strangely sharp along one direction, the wind drops, the air is still.
- 104 s: the last thread of sun breaks into a few beads and goes. **Totality, 18 s.** Every spot is gone. The paving is deep twilight, slate and violet, with a faint warm glow along the top edge as if there were sunset all the way round the horizon. In the basin the canopy has opened, and there it is in the water: the black disc and the pale corona, long soft streamers to the sides, short brushes at the poles, a hair of pink at the rim, and one planet. It is about 6 times the size it would really be; nobody will mind. The water is so still that the picture barely trembles. `lines.total` 3 s in, for 6 s, then nothing.
- 122 s: one bead on the other side, a hard bright point, in the water and as a hundred sharp points on the stone, then thin crescents facing the other way. `lines.back`. Light, warmth and wind return over 40 s.
- 165 s: `lines.end`. 7 s later `S.done()`. It keeps living, full sun, until they leave.
- again() starts over, with different wind.
- Keys: arrows move an unseen hand over the leaves, `hand` holds and lets go of the branch.
- S.calm: sway at a third, no falling leaves.

**Colour.** Shade #7f8b96 to #96a0a3 on stone, sun spots up to #fff3d6, leaf-light #a7a55a, moss #55603a. In totality #1b2136 to #2e3350, horizon glow #a8664a very low. Words light, on shade: `S.ink('#fffaf0', '44,52,60')`; check they read, and calm the spots a little in that corner by growing fewer gaps there.

**Sound.** Leaves: filtered noise following the same gust field, two bands, panned. Birds: three or four different small voices at different distances, short phrases, long gaps, synthesized from fast swept sines with a little breath, tasteful and sparse. In the last 20 s before totality they stop one after another. In totality: no wind, one or two crickets start (thin 4.6 kHz chirps in slow triplets) and a very low, wide, soft tone you feel more than hear. At the first bead: a long breath of air, then one bird, then the others. Room: 1.2 s, dark .5, very low level: it is outdoors.

**Mind:** never draw the sun or a sky anywhere except in the water. If the spots look like bokeh, or like circles on a texture, it has failed.
