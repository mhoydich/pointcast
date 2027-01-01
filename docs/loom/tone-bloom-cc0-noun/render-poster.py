"""Render the Office Noun share card with Pillow and the DejaVu fonts."""
import hashlib
import xml.etree.ElementTree as ET
from pathlib import Path

from PIL import Image, ImageColor, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
SVG = HERE.parents[2] / "public/images/noggle-reserve/noun-0000-original.svg"
SOURCE_SHA256 = "f2676e3710c67fc7287a2def8b73c3280271d43b8965093eec2abb466a72a0a9"


def original_portrait():
    data = SVG.read_bytes()
    if hashlib.sha256(data).hexdigest() != SOURCE_SHA256:
        raise ValueError("Noun 0 source does not match the verified trait render")
    image = Image.new("RGB", (32, 32))
    for rect in ET.fromstring(data):
        if rect.get("width") == "100%":
            image.paste(ImageColor.getrgb(rect.attrib["fill"]), (0, 0, 32, 32))
            continue
        x, y, w, h = (int(rect.attrib[field]) // 10 for field in ("x", "y", "width", "height"))
        image.paste(ImageColor.getrgb(rect.attrib["fill"]), (x, y, x + w, y + h))
    return image


def render():
    paper = "#f5efe3"
    ink = "#244237"
    accent = "#eac28c"
    card = Image.new("RGB", (1200, 630), paper)
    draw = ImageDraw.Draw(card)
    draw.rectangle((32, 32, 1167, 597), fill=ink)
    mono = ImageFont.truetype("DejaVuSansMono.ttf", 22)
    small = ImageFont.truetype("DejaVuSansMono.ttf", 17)
    headline = ImageFont.truetype("DejaVuSerif-Bold.ttf", 76)

    draw.text((78, 100), "03  ·  2:30  ·  C MAJ9", font=mono, fill=accent)
    draw.text((74, 166), "Office Noun", font=headline, fill=paper)
    draw.text((79, 294), "Keys, coffee, stamp, bell and window.", font=mono, fill=paper)
    draw.text((79, 335), "Tap a station to play.", font=mono, fill=paper)

    # Noun 0 occupies a complete 32 by 32 source grid at 11 physical pixels per cell.
    portrait = original_portrait().resize((352, 352), Image.Resampling.NEAREST)
    card.paste(portrait, (758, 102))
    draw.text((758, 468), "NOUN 0  /  CC0", font=small, fill=paper)
    draw.line((78, 514, 1110, 514), fill="#769082", width=1)
    draw.text((78, 536), "TONEBLOOM.XYZ/FIELD/OFFICE-NOUN/", font=small, fill=paper)
    draw.text((1110, 536), "FIELD EDITION", font=small, fill=paper, anchor="ra")
    card.save(HERE / "office-noun.png", optimize=True)


if __name__ == "__main__":
    render()
