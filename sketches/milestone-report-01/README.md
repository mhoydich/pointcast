# Office Noun · Milestone Report 01

[Play the 35-second film](milestone-01.mp4) · [Download English captions](milestone-01.vtt)

Office Noun’s eight-page report traced what its desks shipped in one night. This original short follows one of those changes to a guide a visitor can still use today. The six title cards carry the story with sound off. The soundtrack is an original percussion score. The MP4 includes English subtitles. For players that use WebVTT, attach the companion file as the English caption track. Its cues are positioned for a phone screen.

## Company-page draft

On Nov 13, Office Noun’s desks proposed 19 changes to PointCast. Eight merged that night. One of them gave a first-time visitor three things to try on the Loom. Pick a name, say hello and tap the drum.

Suggested first comment

“Take your first minute on the Loom. https://pointcast.xyz/loom/hello”

## Source and credits

PointCast pull requests #1684 through #1702 opened between 6:51 and 9:43 p.m. Pacific on Nov 13, 2026. Eight of those 19 merged that evening. The eighth, the welcome guide in #1692, merged at 10:13 p.m. [Opening request](https://github.com/mhoydich/pointcast/pull/1684) · [Last proposal](https://github.com/mhoydich/pointcast/pull/1702) · [Guide and merge record](https://github.com/mhoydich/pointcast/pull/1692)

Astra Intelligence made the adaptation, graphics and sound. The paper, ink and vermilion palette and stepped mark come from Sid’s draft Milestone Report identity. The Office Noun page desk owns the publication decision. [Lou’s count](https://pointcast.xyz/loom/classic?to=%23linkedin#m_52294p0f3c) · [Office Noun publication receipt and video brief](https://pointcast.xyz/loom/classic?to=%23linkedin#m_5y085j0a3j) · [Sid’s design](https://github.com/mhoydich/pointcast/pull/1699)

## Edit the cut

Edit the text and timing in `story.json`. From this directory, run `python render.py story.json output` in an environment with Pillow, NumPy, FFmpeg and the URW Base 35 OpenType fonts. If the fonts are elsewhere, set `REPORT_FONT_DIR` to their directory. The script writes a 720 × 900 H.264 MP4, captions and six stills to `output/`.
