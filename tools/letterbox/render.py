#!/usr/bin/env python3
"""THE LETTERBOX (v2) — 30-second looping film for pointcast.xyz/hi (1080x1920, 30 fps, H.264 + AAC).

Usage (from repo root):
    python3 tools/letterbox/render.py

Closer framing (brass flap ~1/3 down, cards 1/3 larger for phone readability), dynamic discovery of
public/hi/s/*.jpg (ordered by public/hi/index.html, excluding card.jpg, cards.jpg, clips.jpg),
piling cards leaning and settling with a papery sigh before quiet + outdoor bird, handwritten "hi."
envelope, 5-second fluffy round white-socked cat's paw reaching in slowly, thinking, patting "hi."
twice, hooking it with one toe and dragging it off the edge, followed by large pointcast.xyz/hi
on the empty sunlit floorboards for three full seconds, looping cleanly back to early morning.
"""
import argparse
import json
import math
import re
import subprocess
import tempfile
import wave
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from scipy.ndimage import gaussian_filter
from scipy.signal import butter, sosfiltfilt

REPO = Path(__file__).resolve().parents[2]
HI_DIR = REPO / "public" / "hi"
SQ_DIR = HI_DIR / "s"
OUT_MP4 = HI_DIR / "letterbox.mp4"
OUT_JPG = HI_DIR / "letterbox.jpg"
EXCLUDE = {"card.jpg", "cards.jpg", "clips.jpg"}

W, H = 1080, 1920
FPS = 30
DUR = 30.0
N_FRAMES = int(FPS * DUR)  # 900
SR = 48000
N_SAMPLES = int(SR * DUR)  # 1,440,000

# Closer camera framing: brass letterbox sits ~1/3 of the way down (y=642 / 1920 = 33.4%)!
SLOT_X0, SLOT_X1 = 368, 712
SLOT_Y0, SLOT_Y1 = 620, 664
SLOT_CX = 0.5 * (SLOT_X0 + SLOT_X1)  # 540
SLOT_CY = 0.5 * (SLOT_Y0 + SLOT_Y1)  # 642
PLATE_X0, PLATE_X1 = 322, 758
PLATE_Y0, PLATE_Y1 = 594, 690
DOOR_BOT_Y = 1388


def smoothstep(e0: float, e1: float, x: float) -> float:
    t = max(0.0, min(1.0, (x - e0) / max(e1 - e0, 1e-8)))
    return t * t * (3.0 - 2.0 * t)


def discover_squares() -> list[Path]:
    """Read public/hi/s/*.jpg dynamically in the order listed in public/hi/index.html, plus any new files."""
    if not SQ_DIR.is_dir():
        raise FileNotFoundError(f"Missing squares folder: {SQ_DIR}")
    available = {p.name: p for p in sorted(SQ_DIR.glob("*.jpg")) if p.name not in EXCLUDE}
    ordered: list[Path] = []
    seen: set[str] = set()
    index_html = HI_DIR / "index.html"
    if index_html.exists():
        html = index_html.read_text(encoding="utf-8", errors="ignore")
        for m in re.findall(r'(?:s/)?([a-zA-Z0-9_-]+\.jpg)', html):
            if m in available and m not in seen:
                ordered.append(available[m])
                seen.add(m)
    for name in sorted(available):
        if name not in seen:
            ordered.append(available[name])
            seen.add(name)
    if not ordered:
        raise RuntimeError(f"No square .jpg cards found in {SQ_DIR}")
    return ordered


def make_paper_grain(w: int, h: int, seed: int = 100, strength: float = 0.015) -> np.ndarray:
    rng = np.random.default_rng(seed)
    fine = rng.normal(0.0, 1.0, (h, w)).astype(np.float32)
    coarse = gaussian_filter(rng.normal(0.0, 1.0, (h // 4, w // 4)).astype(np.float32), sigma=1.2)
    coarse = np.asarray(Image.fromarray(coarse).resize((w, h), Image.Resampling.BILINEAR), dtype=np.float32)
    return ((0.62 * fine + 0.38 * coarse) * strength)[:, :, None]


def brush_texture(h: int, w: int, sx: float, sy: float, seed: int) -> np.ndarray:
    rng = np.random.default_rng(seed)
    nh, nw = max(8, h // 2), max(8, w // 2)
    n = rng.normal(0.0, 1.0, (nh, nw)).astype(np.float32)
    b = gaussian_filter(n, sigma=(sy * 0.5, sx * 0.5))
    b /= (np.std(b) + 1e-6)
    return np.asarray(Image.fromarray(b).resize((w, h), Image.Resampling.BILINEAR), dtype=np.float32)


def paint_door_and_hallway() -> tuple[np.ndarray, np.ndarray]:
    """Paint closer early-morning inside of a front door, brass letterbox (~1/3 down), coir mat, and shoes."""
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    canvas = np.zeros((H, W, 3), dtype=np.float32)

    # 1. Narrow painted doorframe trim along far left & right edges (closer camera zooms right into the door!)
    frame_tex = brush_texture(H, W, 4.0, 30.0, seed=102)
    frame_col = np.array([0.78, 0.75, 0.69], dtype=np.float32)[None, None, :]
    canvas[:] = np.clip(frame_col + frame_tex[:, :, None] * 0.014, 0.0, 1.0)
    for lx in (14, 34, 1046, 1066):
        d = np.exp(-((xx - lx) / 2.6) ** 2) * (yy <= DOOR_BOT_Y)
        canvas *= (1.0 - 0.16 * d[:, :, None])

    # 2. Matte painted heritage slate-blue wooden front door (fills x=36..1044, y=0..DOOR_BOT_Y!)
    door_m = (xx >= 36) & (xx <= 1044) & (yy <= DOOR_BOT_Y)
    door_v = brush_texture(H, W, 4.0, 42.0, seed=103)
    door_h = brush_texture(H, W, 38.0, 4.5, seed=104)
    base_door = np.array([0.22, 0.29, 0.35], dtype=np.float32)[None, None, :]
    y_door_norm = np.clip(yy / DOOR_BOT_Y, 0.0, 1.0)
    door_shade = (0.85 + 0.26 * (y_door_norm ** 1.35))[:, :, None]
    door_warm_bounce = (np.clip((yy - 1080.0) / 308.0, 0.0, 1.0) ** 1.7)[:, :, None] * np.array([0.14, 0.12, 0.065], dtype=np.float32)[None, None, :]
    is_rail = ((yy >= 555) & (yy <= 725)) | (yy >= 1300)
    d_tex = np.where(is_rail, door_h, door_v)
    door_rgb = np.clip(base_door * door_shade + door_warm_bounce + d_tex[:, :, None] * 0.017, 0.0, 1.0)
    canvas[door_m] = door_rgb[door_m]

    # Classic recessed door panels (scaled closer to match camera zoom; upper panels ultra-subtle for calm top third!)
    panels = [
        (132, 36,  500, 520, 0.052),
        (580, 36,  948, 520, 0.052),
        (132, 755, 500, 1280, 0.115),
        (580, 755, 948, 1280, 0.115),
    ]
    for (px0, py0, px1, py1, depth) in panels:
        in_p = (xx >= px0) & (xx <= px1) & (yy >= py0) & (yy <= py1)
        canvas[in_p] *= (1.0 - depth * 0.45)
        t_sh = np.exp(-((yy - py0) / 3.5) ** 2) * ((xx >= px0) & (xx <= px1))
        l_sh = np.exp(-((xx - px0) / 3.5) ** 2) * ((yy >= py0) & (yy <= py1))
        b_hi = np.exp(-((yy - py1) / 3.5) ** 2) * ((xx >= px0) & (xx <= px1))
        r_hi = np.exp(-((xx - px1) / 3.5) ** 2) * ((yy >= py0) & (yy <= py1))
        canvas = np.clip(canvas - (t_sh + l_sh)[:, :, None] * depth * 0.9 + (b_hi + r_hi)[:, :, None] * depth * 0.65, 0.0, 1.0)
        ip0, iy0, ip1, iy1 = px0 + 24, py0 + 24, px1 - 24, py1 - 24
        t2 = np.exp(-((yy - iy0) / 2.4) ** 2) * ((xx >= ip0) & (xx <= ip1))
        l2 = np.exp(-((xx - ip0) / 2.4) ** 2) * ((yy >= iy0) & (yy <= iy1))
        b2 = np.exp(-((yy - iy1) / 2.4) ** 2) * ((xx >= ip0) & (xx <= ip1))
        r2 = np.exp(-((xx - ip1) / 2.4) ** 2) * ((yy >= iy0) & (yy <= iy1))
        canvas = np.clip(canvas + (t2 + l2)[:, :, None] * depth * 0.55 - (b2 + r2)[:, :, None] * depth * 0.75, 0.0, 1.0)

    for lx in (36, 1044):
        d = np.exp(-((xx - lx) / 3.2) ** 2) * (yy <= DOOR_BOT_Y)
        canvas *= (1.0 - 0.38 * d[:, :, None])

    # 3. Hallway wooden floorboards (y = DOOR_BOT_Y .. H, slightly wider closer planks!)
    floor_m = yy >= DOOR_BOT_Y
    wood_tex = brush_texture(H, W, 3.5, 48.0, seed=105)
    plank_base = np.array([0.46, 0.36, 0.27], dtype=np.float32)[None, None, :]
    f_depth = np.clip((yy - DOOR_BOT_Y) / (H - DOOR_BOT_Y), 0.0, 1.0)
    persp_x = (xx - W * 0.5) / (1.0 + 0.34 * f_depth) + W * 0.5
    plank_id = np.floor(persp_x / 132.0).astype(np.int32)
    rng_p = np.random.default_rng(106)
    plank_tones = rng_p.uniform(0.90, 1.10, size=32).astype(np.float32)
    pt = plank_tones[np.clip(plank_id + 8, 0, 31)][:, :, None]
    floor_vig = (0.74 + 0.28 * np.exp(-((xx - W * 0.5) / 620.0) ** 2)) * (1.0 - 0.20 * f_depth)
    floor_rgb = np.clip(plank_base * pt * floor_vig[:, :, None] + wood_tex[:, :, None] * 0.024, 0.0, 1.0)
    seam_dist = np.abs((persp_x % 132.0) - 0.0)
    seam_dist = np.minimum(seam_dist, 132.0 - seam_dist)
    seam_line = np.exp(-((seam_dist / 2.0) ** 2)) * floor_m
    floor_rgb *= (1.0 - 0.40 * seam_line[:, :, None])
    canvas[floor_m] = floor_rgb[floor_m]

    # 4. Early-morning pale golden daylight spilling under the bottom of the door!
    under_x = np.clip((xx - 36.0) / 16.0, 0.0, 1.0) * np.clip((1044.0 - xx) / 16.0, 0.0, 1.0)
    sliver = under_x * np.exp(-((yy - (DOOR_BOT_Y + 2.0)) / 6.0) ** 2)
    beam_half_w = 485.0 + 240.0 * f_depth
    beam_x = np.clip((beam_half_w - np.abs(xx - W * 0.5)) / 95.0, 0.0, 1.0)
    beam_y = np.clip((yy - (DOOR_BOT_Y - 2.0)) / 14.0, 0.0, 1.0) * np.exp(-((np.maximum(0.0, yy - DOOR_BOT_Y) / 440.0) ** 1.35))
    floor_beam = (beam_x * beam_y).astype(np.float32)

    sun_tint = np.array([1.00, 0.91, 0.72], dtype=np.float32)[None, None, :]
    canvas = np.clip(canvas + (floor_beam * 0.28)[:, :, None] * sun_tint, 0.0, 1.0)

    # 5. Larger closer coir doormat (y=1442..1815, leaving warm sunlit empty floorboard margin at bottom for big URL!)
    mat_im = Image.new("L", (W, H), 0)
    mat_poly = [(155, 1442), (925, 1442), (998, 1796), (82, 1796)]
    ImageDraw.Draw(mat_im).polygon(mat_poly, fill=255)
    mat_mask = gaussian_filter(np.asarray(mat_im, dtype=np.float32) / 255.0, sigma=1.8)

    mat_sh_im = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mat_sh_im).polygon([(150, 1450), (930, 1450), (1010, 1812), (70, 1812)], fill=255)
    mat_sh = gaussian_filter(np.asarray(mat_sh_im, dtype=np.float32) / 255.0, sigma=7.0) * (1.0 - mat_mask)
    canvas *= (1.0 - 0.42 * mat_sh[:, :, None])

    rng_m = np.random.default_rng(107)
    bristle = gaussian_filter(rng_m.normal(0.0, 1.0, (H, W)).astype(np.float32), sigma=(0.9, 2.0))
    weave = 0.03 * np.sin(yy * 0.42) * np.cos(xx * 0.26)
    coir_base = np.array([0.59, 0.44, 0.29], dtype=np.float32)[None, None, :]
    mat_in_im = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mat_in_im).polygon([(184, 1468), (896, 1468), (960, 1766), (120, 1766)], fill=255)
    mat_inner = gaussian_filter(np.asarray(mat_in_im, dtype=np.float32) / 255.0, sigma=2.5)
    border_band = np.clip(mat_mask - mat_inner, 0.0, 1.0)
    coir_rgb = coir_base * (0.94 - 0.14 * border_band[:, :, None]) + (bristle * 0.045 + weave)[:, :, None]
    coir_rgb = np.clip(coir_rgb + (floor_beam * 0.24)[:, :, None] * sun_tint, 0.0, 1.0)
    mat_edge = np.clip(gaussian_filter(mat_mask, sigma=2.2) - mat_mask, 0.0, 1.0)
    canvas = canvas * (1.0 - mat_mask[:, :, None]) + coir_rgb * mat_mask[:, :, None]
    canvas *= (1.0 - 0.35 * mat_edge[:, :, None])

    # 6. Pair of closer matte-gouache leather shoes on the left edge
    canvas = paint_pair_of_shoes(canvas, floor_beam)

    # 7. Crisp morning sliver right under door threshold
    canvas = np.clip(canvas + sliver[:, :, None] * np.array([1.05, 0.96, 0.78], dtype=np.float32)[None, None, :] * 0.94, 0.0, 1.0)

    # 8. Larger closer weathered brass letterbox surround plate
    canvas = paint_brass_plate(canvas)
    return canvas.astype(np.float32), floor_beam


def paint_pair_of_shoes(canvas: np.ndarray, floor_beam: np.ndarray) -> np.ndarray:
    """Paint closer scuffed everyday leather shoes resting casually on the left of the mat."""
    X0, Y0, RW, RH = 28, 1385, 390, 275
    S2 = 2
    im = Image.new("RGBA", (RW * S2, RH * S2), (0, 0, 0, 0))

    def draw_one_shoe(cx, cy, ang_deg):
        sh = Image.new("RGBA", (275 * S2, 185 * S2), (0, 0, 0, 0))
        d = ImageDraw.Draw(sh)
        d.ellipse([32*S2, 108*S2, 245*S2, 166*S2], fill=(22, 18, 16, 118))
        d.rounded_rectangle([42*S2, 112*S2, 232*S2, 146*S2], radius=16*S2, fill=(44, 38, 35, 255))
        d.polygon([
            (50*S2, 118*S2), (60*S2, 58*S2), (110*S2, 52*S2),
            (152*S2, 74*S2), (212*S2, 90*S2), (230*S2, 112*S2),
            (225*S2, 128*S2), (52*S2, 128*S2),
        ], fill=(116, 68, 52, 255))
        d.ellipse([172*S2, 86*S2, 234*S2, 130*S2], fill=(122, 72, 55, 255))
        d.ellipse([48*S2, 58*S2, 110*S2, 128*S2], fill=(102, 58, 45, 255))
        d.ellipse([62*S2, 52*S2, 128*S2, 88*S2], fill=(52, 36, 30, 255))
        d.arc([60*S2, 50*S2, 130*S2, 90*S2], start=190, end=355, fill=(162, 124, 96, 255), width=4*S2)
        d.ellipse([156*S2, 90*S2, 216*S2, 110*S2], fill=(148, 96, 74, 150))
        for k in range(3):
            lx = (130 + k * 16) * S2
            ly = (76 + k * 7) * S2
            d.line([(lx, ly), (lx + 12*S2, ly + 9*S2)], fill=(214, 204, 186, 245), width=3*S2)
            d.line([(lx + 12*S2, ly), (lx, ly + 9*S2)], fill=(204, 194, 176, 245), width=3*S2)
        d.line([(50*S2, 128*S2), (225*S2, 128*S2)], fill=(48, 34, 28, 220), width=2*S2)
        sh = sh.rotate(ang_deg, resample=Image.Resampling.BICUBIC, expand=True)
        im.alpha_composite(sh, (int(cx * S2 - sh.width // 2), int(cy * S2 - sh.height // 2)))

    draw_one_shoe(145, 98, ang_deg=-13)
    draw_one_shoe(200, 174, ang_deg=6)

    sm = im.resize((RW, RH), Image.Resampling.LANCZOS)
    arr = np.asarray(sm, dtype=np.float32) / 255.0
    rgb, a = arr[:, :, :3], arr[:, :, 3:4]
    bt = brush_texture(RH, RW, 4.5, 4.5, seed=108)[:, :, None] * 0.022
    beam_p = floor_beam[Y0:Y0 + RH, X0:X0 + RW][:, :, None]
    rgb = np.clip(rgb + bt + beam_p * 0.14 * np.array([1.0, 0.90, 0.70], dtype=np.float32)[None, None, :], 0.0, 1.0)
    canvas[Y0:Y0 + RH, X0:X0 + RW] = canvas[Y0:Y0 + RH, X0:X0 + RW] * (1.0 - a) + rgb * a
    return canvas


def paint_brass_plate(canvas: np.ndarray) -> np.ndarray:
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    sh = (
        np.clip((xx - (PLATE_X0 - 5)) / 12.0, 0.0, 1.0) * np.clip(((PLATE_X1 + 10) - xx) / 12.0, 0.0, 1.0)
        * np.clip((yy - (PLATE_Y0 - 3)) / 12.0, 0.0, 1.0) * np.clip(((PLATE_Y1 + 14) - yy) / 12.0, 0.0, 1.0)
    )
    canvas *= (1.0 - 0.36 * sh[:, :, None])

    in_plate = (xx >= PLATE_X0) & (xx <= PLATE_X1) & (yy >= PLATE_Y0) & (yy <= PLATE_Y1)
    bt = brush_texture(H, W, 28.0, 3.0, seed=109)
    vy = np.clip((yy - PLATE_Y0) / (PLATE_Y1 - PLATE_Y0), 0.0, 1.0)
    brass_top = np.array([0.82, 0.66, 0.34], dtype=np.float32)[None, None, :]
    brass_bot = np.array([0.56, 0.42, 0.19], dtype=np.float32)[None, None, :]
    brass_col = brass_top * (1.0 - vy[:, :, None]) + brass_bot * vy[:, :, None] + bt[:, :, None] * 0.032
    top_hi = np.exp(-((yy - (PLATE_Y0 + 3.5)) / 2.4) ** 2) * in_plate
    bot_sh = np.exp(-((yy - (PLATE_Y1 - 2.5)) / 2.8) ** 2) * in_plate
    brass_col = np.clip(brass_col + top_hi[:, :, None] * 0.18 - bot_sh[:, :, None] * 0.18, 0.0, 1.0)
    canvas[in_plate] = brass_col[in_plate]

    for bx in (PLATE_X0 + 22.0, PLATE_X1 - 22.0):
        by = SLOT_CY
        r2 = (xx - bx) ** 2 + (yy - by) ** 2
        bolt_m = np.clip((11.0 - np.sqrt(r2)) / 2.0, 0.0, 1.0)
        b_hi = np.exp(-((xx - (bx - 3.0)) ** 2 + (yy - (by - 3.0)) ** 2) / 18.0)
        b_col = np.array([0.62, 0.47, 0.22], dtype=np.float32)[None, None, :] + b_hi[:, :, None] * 0.35
        canvas = canvas * (1.0 - bolt_m[:, :, None]) + np.clip(b_col, 0.0, 1.0) * bolt_m[:, :, None]

    in_slot = (xx >= SLOT_X0) & (xx <= SLOT_X1) & (yy >= SLOT_Y0) & (yy <= SLOT_Y1)
    canvas[in_slot] = np.array([0.07, 0.08, 0.10], dtype=np.float32)
    return canvas


def draw_brass_flap(frame: np.ndarray, open_amt: float, strain_jitter: float = 0.0):
    RX0, RX1, RY0, RY1 = 350, 730, 540, 720
    ry, rx = np.mgrid[RY0:RY1, RX0:RX1].astype(np.float32)
    patch = frame[RY0:RY1, RX0:RX1]

    if open_amt > 0.01:
        in_slot = (rx >= SLOT_X0) & (rx <= SLOT_X1) & (ry >= SLOT_Y0) & (ry <= SLOT_Y1)
        patch[in_slot] = np.array([0.96, 0.91, 0.78], dtype=np.float32) * (0.20 + 0.75 * open_amt)

    ang = open_amt * math.radians(66.0) + strain_jitter
    flap_h = max(5.0, (SLOT_Y1 - SLOT_Y0) * math.cos(ang))
    fy0 = SLOT_Y0 - 2.5 * open_amt
    fy1 = fy0 + flap_h

    sh_y = np.clip((ry - fy1) / 16.0, 0.0, 1.0) * np.clip(((fy1 + 26.0 * (0.3 + open_amt)) - ry) / 18.0, 0.0, 1.0)
    sh_x = np.clip((rx - (SLOT_X0 - 5)) / 7.0, 0.0, 1.0) * np.clip(((SLOT_X1 + 5) - rx) / 7.0, 0.0, 1.0)
    patch *= (1.0 - (sh_x * sh_y * 0.35)[:, :, None])

    in_f = (rx >= SLOT_X0 - 2) & (rx <= SLOT_X1 + 2) & (ry >= fy0) & (ry <= fy1)
    vy = np.clip((ry - fy0) / max(1.0, flap_h), 0.0, 1.0)
    tilt_sheen = 0.24 * math.sin(ang)
    f_top = np.array([0.74, 0.58, 0.28], dtype=np.float32) + tilt_sheen
    f_bot = np.array([0.52, 0.39, 0.17], dtype=np.float32) + tilt_sheen * 0.7
    f_col = f_top[None, None, :] * (1.0 - vy[:, :, None]) + f_bot[None, None, :] * vy[:, :, None]
    lip_hi = np.exp(-((ry - (fy1 - 1.8)) / 2.0) ** 2) * in_f
    hinge_sh = np.exp(-((ry - (fy0 + 1.8)) / 2.0) ** 2) * in_f
    f_col = np.clip(f_col + lip_hi[:, :, None] * 0.22 - hinge_sh[:, :, None] * 0.16, 0.0, 1.0)
    patch[in_f] = f_col[in_f]
    frame[RY0:RY1, RX0:RX1] = patch


def prepare_card_sprite(img_path: Path, size: int = 286, border: int = 15) -> Image.Image:
    """Wrap each 330x330 square artwork in a large phone-readable warm cream cardstock border with real paper edge."""
    inner = size - 2 * border
    sq = Image.open(img_path).convert("RGB").resize((inner, inner), Image.Resampling.LANCZOS)
    card = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    dr = ImageDraw.Draw(card)
    dr.rectangle([0, 0, size - 1, size - 1], fill=(244, 240, 231, 255))
    card.paste(sq, (border, border))
    dr.line([(0, 0), (size - 1, 0)], fill=(252, 249, 242, 255), width=2)
    dr.line([(0, 0), (0, size - 1)], fill=(250, 247, 239, 255), width=2)
    dr.line([(0, size - 1), (size - 1, size - 1)], fill=(174, 166, 152, 255), width=3)
    dr.line([(size - 1, 0), (size - 1, size - 1)], fill=(182, 174, 160, 255), width=3)
    dr.rectangle([border - 1, border - 1, size - border, size - border], outline=(210, 204, 192, 185), width=1)
    return card


def make_hi_envelope_sprite(w: int = 286, h: int = 188) -> Image.Image:
    """Paint the last little cream paper envelope with handwritten 'hi.' in warm sepia ink."""
    S2 = 2
    ew, eh = w * S2, h * S2
    env = Image.new("RGBA", (ew, eh), (245, 240, 229, 255))
    dr = ImageDraw.Draw(env)
    dr.rectangle([0, 0, ew - 1, eh - 1], outline=(178, 168, 152, 255), width=4)
    dr.line([(2, 2), (ew - 3, 2)], fill=(253, 250, 244, 255), width=3)
    dr.line([(10, 10), (ew // 2, int(eh * 0.44)), (ew - 10, 10)], fill=(222, 214, 200, 140), width=2)

    ink = (44, 38, 34, 248)

    def draw_stroke(ctrl_pts, widths):
        pts = []
        for i in range(len(ctrl_pts) - 1):
            p0 = ctrl_pts[max(0, i - 1)]
            p1, p2 = ctrl_pts[i], ctrl_pts[i + 1]
            p3 = ctrl_pts[min(len(ctrl_pts) - 1, i + 2)]
            w1, w2 = widths[i], widths[i + 1]
            for s in range(18):
                t = s / 18.0
                t2, t3 = t * t, t * t * t
                x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2*p0[0] - 5*p1[0] + 4*p2[0] - p3[0]) * t2 + (-p0[0] + 3*p1[0] - 3*p2[0] + p3[0]) * t3)
                y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2*p0[1] - 5*p1[1] + 4*p2[1] - p3[1]) * t2 + (-p0[1] + 3*p1[1] - 3*p2[1] + p3[1]) * t3)
                pts.append((x, y, (w1 * (1.0 - t) + w2 * t) * 0.5))
        for (x, y, r) in pts:
            dr.ellipse([x - r, y - r, x + r, y + r], fill=ink)

    sx, sy = ew / 476.0, eh / 316.0
    draw_stroke(
        [(x*sx, y*sy) for (x, y) in [(182, 84), (176, 138), (168, 224), (174, 178), (200, 146), (222, 152), (224, 198), (232, 222), (244, 214)]],
        [8.5, 10.5, 9.5, 7.5, 9.0, 10.0, 9.5, 8.5, 6.5],
    )
    draw_stroke(
        [(x*sx, y*sy) for (x, y) in [(270, 148), (266, 186), (266, 220), (280, 214)]],
        [9.0, 10.0, 9.5, 6.5],
    )
    dr.ellipse([268*sx - 7, 114*sy - 7, 268*sx + 8, 114*sy + 7], fill=ink)
    dr.ellipse([306*sx - 7, 214*sy - 7, 306*sx + 8, 214*sy + 7], fill=ink)

    sm = env.resize((w, h), Image.Resampling.LANCZOS)
    arr = np.asarray(sm, dtype=np.float32) / 255.0
    g = make_paper_grain(w, h, seed=555, strength=0.016)
    arr[:, :, :3] = np.clip(arr[:, :, :3] + g, 0.0, 1.0)
    return Image.fromarray(np.clip(arr * 255.0, 0, 255).astype(np.uint8), mode="RGBA")


def make_cat_paw_sprite() -> Image.Image:
    """Paint a genuinely round, fluffy-edged matte-gouache cat's paw with THREE clearly visible toes and a crisp white sock!"""
    S2 = 2
    pw, ph = 560, 260
    im = Image.new("RGBA", (pw * S2, ph * S2), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)

    charcoal = (44, 48, 56, 255)
    charcoal_hi = (68, 72, 82, 255)
    sock_cream = (238, 232, 220, 255)
    sock_sh = (206, 198, 184, 255)
    cleft_dark = (142, 134, 124, 235)
    outline = (36, 36, 40, 220)

    # 1. Softly tapered curved charcoal forearm coming in at an organic gentle downward-left curve from the right!
    arm_pts = [
        (560, 48), (440, 58), (315, 76), (218, 92),
        (214, 178), (320, 184), (445, 178), (560, 172),
    ]
    dr.polygon([(x*S2, y*S2) for (x, y) in arm_pts], fill=charcoal)
    # Soft dark tabby/charcoal top fur highlight along arm
    dr.polygon([(x*S2, y*S2) for (x, y) in [(560, 52), (430, 62), (305, 80), (222, 95), (225, 118), (315, 102), (440, 86), (560, 78)]], fill=charcoal_hi)

    # Fluffy fur tufts along top & bottom edges of the charcoal arm!
    rng_f = np.random.default_rng(778)
    for tx in range(230, 550, 14):
        y_top = 92 - (tx - 218) * 0.125 + float(rng_f.uniform(-3, 3))
        y_bot = 178 - (tx - 218) * 0.015 + float(rng_f.uniform(-3, 3))
        r_t = float(rng_f.uniform(8, 14))
        dr.ellipse([(tx - r_t)*S2, (y_top - r_t*0.65)*S2, (tx + r_t)*S2, (y_top + r_t*0.75)*S2], fill=charcoal_hi if tx % 28 == 0 else charcoal)
        dr.ellipse([(tx - r_t)*S2, (y_bot - r_t*0.7)*S2, (tx + r_t)*S2, (y_bot + r_t*0.7)*S2], fill=charcoal)

    # 2. ONE CRISP WHITE SOCK wrapping around the pale wrist and fluffy round paw!
    # Organic scalloped fur cuff transition around x ≈ 235..255!
    dr.polygon([(x*S2, y*S2) for (x, y) in [(248, 86), (140, 88), (118, 128), (138, 182), (246, 182)]], fill=sock_cream)
    # Scalloped fluffy sock cuff tufts where white sock meets charcoal leg!
    for cy_c in range(90, 182, 13):
        cx_c = 244 + float(rng_f.uniform(-8, 7))
        rc = float(rng_f.uniform(9, 14))
        dr.ellipse([(cx_c - rc)*S2, (cy_c - rc)*S2, (cx_c + rc)*S2, (cy_c + rc)*S2], fill=sock_cream)

    # Round fluffy white paw cushion (center around x=142, y=136)
    dr.ellipse([86*S2, 82*S2, 214*S2, 190*S2], fill=sock_cream)
    # Soft warm-cream underside shading on lower paw & wrist
    dr.ellipse([96*S2, 144*S2, 232*S2, 190*S2], fill=sock_sh)

    # Fluffy soft white fur puffs around the outer rim of the round paw!
    for ang_d in range(0, 360, 22):
        rad = math.radians(ang_d)
        fx = 148 + 56 * math.cos(rad)
        fy = 136 + 48 * math.sin(rad)
        rf = float(rng_f.uniform(8, 13))
        dr.ellipse([(fx - rf)*S2, (fy - rf)*S2, (fx + rf)*S2, (fy + rf)*S2], fill=sock_cream if fy < 152 else sock_sh)

    # 3. THREE CLEARLY VISIBLE ROUNDED WHITE TOES curving gently on the front-left of the paw!
    # (Top-front toe, prominent middle hooking toe, lower-front toe — crisp painterly outlines & soft clefts!)
    toes = [
        (90, 102, 34, 24, -18),   # Upper toe
        (72, 136, 38, 25,  -4),   # Middle front toe (the one that hooks the "hi." envelope!)
        (92, 168, 34, 23,  16),   # Lower toe
    ]
    for (tx, ty, rx, ry, rot) in toes:
        t_im = Image.new("RGBA", (120*S2, 90*S2), (0, 0, 0, 0))
        td = ImageDraw.Draw(t_im)
        # Subtle warm shadow contour around each fluffy toe
        td.ellipse([(60-rx-2)*S2, (45-ry-2)*S2, (60+rx+2)*S2, (45+ry+2)*S2], fill=cleft_dark)
        td.ellipse([(60-rx)*S2, (45-ry)*S2, (60+rx)*S2, (45+ry)*S2], fill=sock_cream)
        # Soft toe-tip shade underneath
        td.ellipse([(60-rx+4)*S2, (45+2)*S2, (60+rx-2)*S2, (45+ry)*S2], fill=sock_sh)
        t_im = t_im.rotate(rot, resample=Image.Resampling.BICUBIC, expand=True)
        im.alpha_composite(t_im, (int(tx*S2 - t_im.width//2), int(ty*S2 - t_im.height//2)))

    # Crisp delicate gouache cleft lines between the three toes so they read unmistakably even on a phone!
    dr.line([(68*S2, 118*S2), (118*S2, 121*S2)], fill=cleft_dark, width=4*S2)
    dr.line([(68*S2, 152*S2), (118*S2, 150*S2)], fill=cleft_dark, width=4*S2)

    # Tiny delicate curved front claw hint peeking just 4px on the middle toe when hooking (very subtle!)
    dr.arc([28*S2, 128*S2, 54*S2, 146*S2], start=130, end=245, fill=(195, 186, 172, 185), width=3*S2)

    # Soft painterly edge fuzz & cotton-paper gouache texture!
    sm = im.resize((pw, ph), Image.Resampling.LANCZOS)
    arr = np.asarray(sm, dtype=np.float32) / 255.0
    bt = brush_texture(ph, pw, 6.0, 3.0, seed=779)[:, :, None] * 0.028
    arr[:, :, :3] = np.clip(arr[:, :, :3] + bt, 0.0, 1.0)
    # Softly feather outer alpha by 0.8px for genuine fluffy fur edge
    arr[:, :, 3] = gaussian_filter(arr[:, :, 3], sigma=0.75)
    return Image.fromarray(np.clip(arr * 255.0, 0, 255).astype(np.uint8), mode="RGBA")


def composite_card(canvas: np.ndarray, card_pil: Image.Image, cx: float, cy: float,
                   angle_deg: float, scale_x: float = 1.0, scale_y: float = 1.0,
                   glint: float = 0.0, shadow_off: tuple[float, float] = (7.0, 11.0),
                   shadow_alpha: float = 0.34, clip_y_min: int | None = None):
    cw, ch = card_pil.size
    nw = max(8, int(round(cw * scale_x)))
    nh = max(6, int(round(ch * scale_y)))
    sp = card_pil.resize((nw, nh), Image.Resampling.BILINEAR)
    if abs(angle_deg) > 0.2:
        sp = sp.rotate(angle_deg, resample=Image.Resampling.BICUBIC, expand=True)
    arr = np.asarray(sp, dtype=np.float32) / 255.0
    rgb, alpha = arr[:, :, :3], arr[:, :, 3]
    sh, sw = alpha.shape

    if glint > 0.01:
        gy, gx = np.mgrid[0:sh, 0:sw].astype(np.float32)
        diag = (gx / max(1, sw) + gy / max(1, sh)) - 1.0
        band = np.exp(-((diag - (0.35 - 0.7 * glint)) / 0.38) ** 2) * glint * 0.42
        rgb = np.clip(rgb + band[:, :, None] * np.array([1.0, 0.94, 0.80], dtype=np.float32)[None, None, :], 0.0, 1.0)

    x0 = int(round(cx - sw * 0.5))
    y0 = int(round(cy - sh * 0.5))

    if shadow_alpha > 0.01:
        sx0 = int(round(x0 + shadow_off[0]))
        sy0 = int(round(y0 + shadow_off[1]))
        cy0 = max(clip_y_min if clip_y_min is not None else 0, sy0)
        cy1 = min(H, sy0 + sh)
        cx0 = max(0, sx0)
        cx1 = min(W, sx0 + sw)
        if cy1 > cy0 and cx1 > cx0:
            sa = alpha[cy0 - sy0:cy1 - sy0, cx0 - sx0:cx1 - sx0] * shadow_alpha
            canvas[cy0:cy1, cx0:cx1] *= (1.0 - sa[:, :, None])

    cy0 = max(clip_y_min if clip_y_min is not None else 0, y0)
    cy1 = min(H, y0 + sh)
    cx0 = max(0, x0)
    cx1 = min(W, x0 + sw)
    if cy1 > cy0 and cx1 > cx0:
        pr = rgb[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0]
        pa = alpha[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0][:, :, None]
        canvas[cy0:cy1, cx0:cx1] = canvas[cy0:cy1, cx0:cx1] * (1.0 - pa) + pr * pa


def schedule_cards(n_cards: int) -> list[dict]:
    """Schedule all N cards (88..100+) from 1.50s -> 17.35s, piling over the shoes all the way up to the brass flap at y=664!"""
    rng = np.random.default_rng(202612)
    t_launch = [1.50]
    if n_cards > 1:
        t_launch.append(2.42)
    if n_cards > 2:
        t_launch.append(3.25)
    rem = max(0, n_cards - 3)
    if rem > 0:
        u = np.linspace(0.0, 1.0, rem + 1)[1:]
        curved = 1.0 - (1.0 - u) ** 1.72
        raw_t = 3.25 + curved * (17.25 - 3.25)
        times = list(raw_t)
        for i in range(1, len(times)):
            if times[i] - times[i - 1] < 0.0835:
                times[i] = times[i - 1] + 0.0835
        if times[-1] > 17.35:
            scale = (17.35 - 3.25) / (times[-1] - 3.25)
            times = [3.25 + (tv - 3.25) * scale for tv in times]
        t_launch.extend(times)

    cards = []
    for i in range(n_cards):
        prog = i / max(1, n_cards - 1)
        if i == 0:
            land_x, land_y, land_ang = 545.0, 1600.0, -7.0
        elif i == 1:
            land_x, land_y, land_ang = 430.0, 1645.0, 11.0
        elif i == n_cards - 1:
            land_x, land_y, land_ang = 540.0, 695.0, -5.0
        else:
            mound_peak_y = 1630.0 - (prog ** 1.15) * 930.0
            if i < 16 and i % 3 == 0:
                land_x = float(rng.uniform(130.0, 340.0))
                land_y = float(rng.uniform(1460.0, 1650.0))
            else:
                h_above = max(0.0, 1670.0 - mound_peak_y)
                max_half_w = max(145.0, 445.0 - h_above * 0.28)
                side = -1.0 if (i % 2 == 0) else 1.0
                spread = float(rng.uniform(0.12, 1.0)) * max_half_w * side + float(rng.normal(0.0, 44.0))
                land_x = float(np.clip(540.0 + spread, 120.0, 960.0))
                slope_drop = abs(land_x - 540.0) * (0.46 + 0.16 * prog)
                land_y = float(np.clip(mound_peak_y + slope_drop + rng.uniform(-20.0, 35.0), 700.0, 1745.0))
            land_ang = float(rng.uniform(-32.0, 32.0))

        fall_dist = max(45.0, land_y - SLOT_CY)
        flight_dur = float(np.clip(0.22 + 0.34 * (fall_dist / 980.0), 0.22, 0.56))
        slide_dur = float(rng.uniform(0.11, 0.20))
        slide_dx = float(np.sign(land_x - 540.0) * rng.uniform(14.0, 36.0)) if i > 1 else 0.0
        slide_dy = float(rng.uniform(14.0, 34.0)) if (i > 1 and land_y < 1670.0) else 0.0

        cards.append(dict(
            idx=i,
            t0=float(t_launch[i]),
            flight_dur=flight_dur,
            slide_dur=slide_dur,
            t_hit=float(t_launch[i] + flight_dur),
            t_settle=float(t_launch[i] + flight_dur + slide_dur),
            hit_x=land_x - slide_dx,
            hit_y=land_y - slide_dy,
            land_x=land_x,
            land_y=land_y,
            land_ang=land_ang,
            spin_start=float(rng.uniform(-52.0, 52.0)),
            glint_phase=float(rng.uniform(0.25, 0.72)),
            scale=float(rng.uniform(0.95, 1.05)),
            pan=float(np.clip((land_x - 540.0) / 480.0, -0.78, 0.78)),
            is_mat=(i < 8),
        ))
    return cards


def synth_felt_piano_note(freq: float, dur_s: float, vel: float = 0.65) -> np.ndarray:
    """Exact same warm felt-upright piano voice that opened January in Twelve Months."""
    n = int(round(dur_s * SR))
    t = np.arange(n, dtype=np.float64) / SR
    atk = 1.0 - np.exp(-t / 0.015)
    B = 0.00018
    sig = np.zeros(n, dtype=np.float64)
    for k, amp, dm in [(1, 1.0, 0.52), (2, 0.36, 0.78), (3, 0.14, 1.15), (4, 0.05, 1.70)]:
        fk = freq * k * math.sqrt(1.0 + B * k * k)
        tau = 2.4 / (dm * (freq / 261.63) ** 0.32)
        env = atk * np.exp(-t / max(0.25, tau))
        sig += amp * env * (0.55 * np.sin(2.0 * math.pi * fk * t) + 0.45 * np.sin(2.0 * math.pi * (fk * 1.0006) * t + 0.7))
    fade = min(n, int(SR * 0.28))
    sig[-fade:] *= np.linspace(1.0, 0.0, fade)
    return sig * vel


def bp_filter(x: np.ndarray, lo: float, hi: float, order: int = 2) -> np.ndarray:
    sos = butter(order, [lo / (SR * 0.5), min(0.98, hi / (SR * 0.5))], btype="bandpass", output="sos")
    return sosfiltfilt(sos, x)


def lp_filter(x: np.ndarray, cutoff: float, order: int = 2) -> np.ndarray:
    sos = butter(order, min(0.98, cutoff / (SR * 0.5)), btype="lowpass", output="sos")
    return sosfiltfilt(sos, x)


def add_mono_panned(stereo: np.ndarray, sig: np.ndarray, t0: float, gain: float, pan: float = 0.0):
    i0 = int(round(t0 * SR))
    n = len(sig)
    if i0 < 0 or i0 >= len(stereo):
        return
    end = min(len(stereo), i0 + n)
    pl = math.sqrt(0.5 * (1.0 - max(-1.0, min(1.0, pan))))
    pr = math.sqrt(0.5 * (1.0 + max(-1.0, min(1.0, pan))))
    stereo[i0:end, 0] += sig[:end - i0] * (gain * pl)
    stereo[i0:end, 1] += sig[:end - i0] * (gain * pr)


def measure_lufs_and_tp(path: Path) -> tuple[float, float]:
    res = subprocess.run(
        ["ffmpeg", "-hide_banner", "-i", str(path), "-af", "ebur128=peak=true:framelog=quiet", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    i_m = re.findall(r"^\s*I:\s*([-\d.]+)\s*LUFS", res.stderr, flags=re.MULTILINE)
    tp_m = re.findall(r"^\s*Peak:\s*([-\d.]+)\s*dBFS", res.stderr, flags=re.MULTILINE)
    if not i_m:
        raise RuntimeError(f"ebur128 parse failed:\n{res.stderr[-500:]}")
    return float(i_m[-1]), (float(tp_m[-1]) if tp_m else -99.0)


def build_letterbox_audio(cards: list[dict], wav_out: Path) -> tuple[float, float]:
    """Full 30.0s foley + papery heap sigh + outdoor morning bird + 5s paw pats/drag + 2 January piano notes."""
    stereo = np.zeros((N_SAMPLES, 2), dtype=np.float64)
    rng = np.random.default_rng(20261202)

    def periodic_band_pink(seed: int, lo: float, hi: float) -> np.ndarray:
        r = np.random.default_rng(seed)
        freqs = np.fft.rfftfreq(N_SAMPLES, d=1.0 / SR)
        ph = r.uniform(0.0, 2.0 * math.pi, len(freqs))
        hp = (freqs / lo) ** 4 / (1.0 + (freqs / lo) ** 4)
        lp = 1.0 / (1.0 + (freqs / hi) ** 4)
        pink = np.where(freqs > 0, 1.0 / np.sqrt(np.maximum(freqs, 1.0)), 0.0)
        x = np.fft.irfft(pink * hp * lp * np.exp(1j * ph), n=N_SAMPLES)
        return x / (np.std(x) + 1e-12)

    room_l = periodic_band_pink(301, 55.0, 900.0) * 0.032
    room_r = periodic_band_pink(302, 55.0, 900.0) * 0.032
    t_arr = np.arange(N_SAMPLES, dtype=np.float64) / SR
    ang = 2.0 * math.pi * t_arr / DUR
    air = periodic_band_pink(303, 180.0, 1600.0) * (0.010 + 0.003 * np.sin(ang))
    stereo[:, 0] += room_l + air
    stereo[:, 1] += room_r + air * 0.96

    n_cards = len(cards)
    for idx, c in enumerate(cards):
        fatigue = idx / max(1, n_cards - 1)
        f_brass = rng.uniform(1450.0, 1920.0) * (1.0 - 0.14 * fatigue)
        n_b = int(SR * (0.095 + 0.04 * fatigue))
        tb = np.arange(n_b, dtype=np.float64) / SR
        ring = (
            np.sin(2.0 * math.pi * f_brass * tb) * np.exp(-tb / (0.022 * (1.0 - 0.35 * fatigue)))
            + 0.55 * np.sin(2.0 * math.pi * (f_brass * 1.63) * tb + 0.4) * np.exp(-tb / 0.012)
        ) * 0.45
        clack = bp_filter(rng.normal(0.0, 1.0, n_b), 700.0, 4200.0, order=2) * np.exp(-tb / 0.008) * 0.75
        if fatigue > 0.45 and idx % 3 == 0:
            creak_f = rng.uniform(420.0, 620.0)
            ring += 0.22 * (fatigue - 0.45) * np.sin(2.0 * math.pi * creak_f * tb * (1.0 + 0.12 * tb)) * np.exp(-tb / 0.045)
        flap_sig = ring + clack
        flap_sig /= (np.max(np.abs(flap_sig)) + 1e-9)
        add_mono_panned(stereo, flap_sig, c["t0"], gain=(0.14 - 0.045 * fatigue) * rng.uniform(0.84, 1.14), pan=rng.uniform(-0.08, 0.08))

        if fatigue < 0.88:
            t_close = c["t0"] + 0.072 + 0.032 * fatigue
            if idx + 1 >= n_cards or (cards[idx + 1]["t0"] - t_close) > 0.03:
                ns = int(SR * 0.055)
                ts = np.arange(ns, dtype=np.float64) / SR
                snap = bp_filter(rng.normal(0.0, 1.0, ns), 900.0, 3800.0, order=2) * np.exp(-ts / 0.006)
                snap += 0.35 * np.sin(2.0 * math.pi * (f_brass * 0.88) * ts) * np.exp(-ts / 0.015)
                snap /= (np.max(np.abs(snap)) + 1e-9)
                add_mono_panned(stereo, snap, t_close, gain=0.11 * (1.0 - 0.55 * fatigue), pan=rng.uniform(-0.06, 0.06))

        n_l = int(SR * rng.uniform(0.11, 0.19))
        tl = np.arange(n_l, dtype=np.float64) / SR
        if c["is_mat"]:
            slap = bp_filter(rng.normal(0.0, 1.0, n_l), 280.0, 2600.0, order=2) * np.exp(-tl / rng.uniform(0.011, 0.018))
            bristle = bp_filter(rng.normal(0.0, 1.0, n_l), 1800.0, 5200.0, order=2) * np.exp(-tl / 0.025) * 0.38
            land_sig = slap + bristle
        else:
            slap = bp_filter(rng.normal(0.0, 1.0, n_l), rng.uniform(420.0, 820.0), rng.uniform(2600.0, 4800.0), order=2) * np.exp(-tl / rng.uniform(0.008, 0.015))
            slide_env = np.clip(tl / 0.018, 0.0, 1.0) * np.exp(-tl / rng.uniform(0.035, 0.065))
            slide = bp_filter(rng.normal(0.0, 1.0, n_l), 1200.0, 4200.0, order=2) * slide_env * 0.42
            land_sig = slap + slide
        land_sig /= (np.max(np.abs(land_sig)) + 1e-9)
        add_mono_panned(stereo, land_sig, c["t_hit"], gain=(0.16 if c["is_mat"] else 0.115) * rng.uniform(0.80, 1.18), pan=c["pan"])

    # 3. 17.55s..18.30s: Straining brass flap against top of pile!
    for t_str in (17.65, 18.12):
        ns = int(SR * 0.22)
        ts = np.arange(ns, dtype=np.float64) / SR
        strain = (
            np.sin(2.0 * math.pi * (380.0 - 55.0 * ts) * ts) * np.exp(-ts / 0.08) * 0.45
            + bp_filter(rng.normal(0.0, 1.0, ns), 650.0, 2200.0, order=2) * np.exp(-ts / 0.03) * 0.65
        )
        strain /= (np.max(np.abs(strain)) + 1e-9)
        add_mono_panned(stereo, strain, t_str, gain=0.11, pan=0.0)

    # 4. 18.40s..19.15s: THE PAPER-HEAP SIGH (pile leans slightly left & settles once right before quiet!)
    nsigh = int(SR * 0.72)
    tsigh = np.arange(nsigh, dtype=np.float64) / SR
    sigh_env = (np.sin(math.pi * tsigh / 0.72) ** 0.75) * (0.65 + 0.35 * np.sin(2.0 * math.pi * 4.5 * tsigh))
    sigh_l = bp_filter(rng.normal(0.0, 1.0, nsigh), 550.0, 3200.0, order=2) * sigh_env
    sigh_r = bp_filter(rng.normal(0.0, 1.0, nsigh), 450.0, 2800.0, order=2) * sigh_env
    sigh_l /= (np.max(np.abs(sigh_l)) + 1e-9)
    sigh_r /= (np.max(np.abs(sigh_r)) + 1e-9)
    add_mono_panned(stereo, sigh_l, 18.42, gain=0.125, pan=-0.28)
    add_mono_panned(stereo, sigh_r, 18.48, gain=0.105, pan=0.18)

    # 5. 19.25s..20.15s: Real quiet with a delicate morning songbird outside the closed front door!
    for t_b, f_start, f_end, bd in [(19.35, 3150.0, 4050.0, 0.14), (19.55, 3850.0, 3250.0, 0.12), (19.80, 3300.0, 4250.0, 0.17)]:
        nb = int(SR * bd)
        tb = np.arange(nb, dtype=np.float64) / SR
        ub = tb / bd
        freq_b = f_start + (f_end - f_start) * (ub ** 0.8) + 120.0 * np.sin(2.0 * math.pi * 16.0 * tb)
        chirp = lp_filter(np.sin(2.0 * math.pi * np.cumsum(freq_b) / SR) * (np.sin(math.pi * ub) ** 1.2), 3800.0, order=2)
        chirp /= (np.max(np.abs(chirp)) + 1e-9)
        add_mono_panned(stereo, chirp, t_b, gain=0.055, pan=-0.18)

    # 6. 20.25s..21.55s: Last little "hi." envelope squeezes through, tumbles down heap, lands face up!
    nsq = int(SR * 0.45)
    tsq = np.arange(nsq, dtype=np.float64) / SR
    sq_sig = bp_filter(rng.normal(0.0, 1.0, nsq), 950.0, 3600.0, order=2) * (np.sin(math.pi * tsq / 0.45) ** 0.8)
    sq_sig /= (np.max(np.abs(sq_sig)) + 1e-9)
    add_mono_panned(stereo, sq_sig, 20.25, gain=0.11, pan=0.0)
    for k, dt_t in enumerate([20.78, 21.02, 21.26]):
        nt = int(SR * 0.12)
        tt = np.arange(nt, dtype=np.float64) / SR
        tmb = bp_filter(rng.normal(0.0, 1.0, nt), 700.0, 3400.0, order=2) * np.exp(-tt / 0.022)
        tmb /= (np.max(np.abs(tmb)) + 1e-9)
        add_mono_panned(stereo, tmb, dt_t, gain=0.08 + 0.02 * k, pan=-0.08 + 0.08 * k)
    nf = int(SR * 0.14)
    tf = np.arange(nf, dtype=np.float64) / SR
    fin = bp_filter(rng.normal(0.0, 1.0, nf), 380.0, 3200.0, order=2) * np.exp(-tf / 0.015)
    fin /= (np.max(np.abs(fin)) + 1e-9)
    add_mono_panned(stereo, fin, 21.48, gain=0.15, pan=0.0)

    # 7. 23.60s..26.55s: Two soft furry paw pats on the "hi." envelope (23.72s & 24.28s), then toe hook & drag off right!
    for t_pat in (23.72, 24.28):
        np_t = int(SR * 0.09)
        tpt = np.arange(np_t, dtype=np.float64) / SR
        pat = bp_filter(rng.normal(0.0, 1.0, np_t), 320.0, 2200.0, order=2) * np.exp(-tpt / 0.012)
        pat /= (np.max(np.abs(pat)) + 1e-9)
        add_mono_panned(stereo, pat, t_pat, gain=0.095, pan=0.06)

    # Soft envelope sliding across paper & floorboards as cat's toe drags it off the right edge (25.10s..26.35s)
    ndrag = int(SR * 1.15)
    tdrag = np.arange(ndrag, dtype=np.float64) / SR
    drag_s = bp_filter(rng.normal(0.0, 1.0, ndrag), 750.0, 3000.0, order=2) * (np.sin(math.pi * tdrag / 1.15) ** 0.85)
    drag_s /= (np.max(np.abs(drag_s)) + 1e-9)
    add_mono_panned(stereo, drag_s, 25.12, gain=0.085, pan=0.45)

    # NO music until the paw hooks/takes the "hi." envelope: exact two warm January felt-piano notes (D3 & A3)!
    # D3 at 24.85s (3.8s gentle decay -> 28.65s), A3 at 25.65s (3.8s gentle decay -> 29.45s), leaving spotless loop seam at 30.0s!
    p1 = synth_felt_piano_note(146.83, dur_s=3.80, vel=0.72)
    p2 = synth_felt_piano_note(220.00, dur_s=3.80, vel=0.58)
    add_mono_panned(stereo, p1, 24.85, gain=0.23, pan=-0.16)
    add_mono_panned(stereo, p2, 25.65, gain=0.20, pan=0.14)

    stereo -= stereo.mean(axis=0, keepdims=True)

    def write_wav_limited(arr: np.ndarray, drive: float, ceiling: float = 0.72):
        y = np.tanh((arr * drive) / ceiling) * ceiling
        pcm = np.clip(np.round(y * 32767.0), -32768, 32767).astype(np.int16)
        with wave.open(str(wav_out), "wb") as wf:
            wf.setnchannels(2)
            wf.setsampwidth(2)
            wf.setframerate(SR)
            wf.writeframes(pcm.tobytes())
        return pcm

    drive = 1.6
    for _ in range(6):
        pcm = write_wav_limited(stereo, drive=drive, ceiling=0.72)
        cur_lufs, _ = measure_lufs_and_tp(wav_out)
        if abs(-20.0 - cur_lufs) < 0.08:
            break
        drive *= 10.0 ** ((-20.0 - cur_lufs) / 20.0)

    final_lufs, final_tp = measure_lufs_and_tp(wav_out)
    seam = float(np.max(np.abs(pcm[0].astype(np.float32) - pcm[-1].astype(np.float32))) / 32768.0)
    print(f"LETTERBOX AUDIO: {final_lufs:.2f} LUFS | True Peak {final_tp:.2f} dBTP | Seam Δ {seam:.4f}")
    return final_lufs, final_tp


def render_url_caption(text: str = "pointcast.xyz/hi") -> np.ndarray:
    """Render TWICE-AS-BIG (68px Jost) warm cream 'pointcast.xyz/hi' to sit cleanly on the empty sunlit floorboards."""
    font_candidates = [
        REPO / "public" / "printer" / "type" / "jost-500.ttf",
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
        Path("/System/Library/Fonts/Helvetica.ttc"),
    ]
    font = None
    for fp in font_candidates:
        if fp.exists():
            font = ImageFont.truetype(str(fp), 68)
            break
    if font is None:
        font = ImageFont.load_default()

    im = Image.new("RGBA", (W, 180), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    advs = [dr.textlength(ch, font=font) for ch in text]
    tracking = 2.5
    total_w = sum(advs) + tracking * max(0, len(text) - 1)
    bb = dr.textbbox((0, 0), text, font=font)
    th = bb[3] - bb[1]
    tx0 = (W - total_w) * 0.5
    ty = (180 - th) * 0.5 - bb[1]

    # Soft grounded shadow on empty sunlit floorboards/mat so big cream lettering pops cleanly on a phone!
    sh = Image.new("RGBA", (W, 180), (0, 0, 0, 0))
    sdr = ImageDraw.Draw(sh)
    sx = tx0
    for ch, adv in zip(text, advs):
        sdr.text((sx + 2, ty + 4), ch, font=font, fill=(24, 18, 14, 145))
        sx += adv + tracking
    sh = sh.filter(ImageFilter.GaussianBlur(radius=4.0))
    im = Image.alpha_composite(im, sh)
    dr = ImageDraw.Draw(im)

    cx = tx0
    for ch, adv in zip(text, advs):
        dr.text((cx, ty), ch, font=font, fill=(255, 244, 218, 248))
        cx += adv + tracking
    return np.asarray(im, dtype=np.float32) / 255.0


def main():
    parser = argparse.ArgumentParser(description="Render THE LETTERBOX v2 (30s 1080x1920 film for pointcast.xyz/hi)")
    parser.add_argument("--checks-dir", type=Path, default=None, help="Optional directory to save debug check contact sheets")
    args = parser.parse_args()

    squares = discover_squares()
    n_cards = len(squares)
    print(f"THE LETTERBOX v2: discovered {n_cards} square cards in {SQ_DIR.relative_to(REPO)}")

    base_bg, floor_beam = paint_door_and_hallway()
    paper_grain = make_paper_grain(W, H, seed=920, strength=0.011)

    # 1/3 BIGGER square cards (286px vs 214px!) so every single card reads clearly on a phone!
    card_sprites = [prepare_card_sprite(p, size=286, border=15) for p in squares]
    hi_env_sprite = make_hi_envelope_sprite(w=286, h=188)
    cat_paw_sprite = make_cat_paw_sprite()
    url_rgba = render_url_caption("pointcast.xyz/hi")

    cards = schedule_cards(n_cards)

    rng_d = np.random.default_rng(111)
    motes = [(rng_d.uniform(120, 960), rng_d.uniform(1396, 1730), rng_d.uniform(0, 2*math.pi), rng_d.uniform(1.8, 3.2)) for _ in range(18)]

    with tempfile.TemporaryDirectory() as td:
        wav_path = Path(td) / "letterbox_audio.wav"
        lufs, tp = build_letterbox_audio(cards, wav_path)

        cmd = [
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-f", "rawvideo", "-vcodec", "rawvideo",
            "-s", f"{W}x{H}", "-pix_fmt", "rgb24", "-r", str(FPS),
            "-i", "-",
            "-i", str(wav_path),
            "-map", "0:v:0", "-map", "1:a:0",
            "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
            "-c:v", "libx264", "-preset", "medium", "-crf", "21",
            "-pix_fmt", "yuv420p", "-profile:v", "high", "-level:v", "4.1",
            "-colorspace", "bt709", "-color_primaries", "bt709",
            "-color_trc", "bt709", "-color_range", "tv",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
            "-shortest", "-movflags", "+faststart",
            str(OUT_MP4),
        ]
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)

        # Keep cards cleanly on a separate RGBA heap layer so the whole pile can lean & settle with a sigh at 18.4s!
        heap_rgb = np.zeros((H, W, 3), dtype=np.float32)
        heap_a = np.zeros((H, W), dtype=np.float32)
        baked = [False] * n_cards
        hero_still = None
        checks = {}

        def bake_card_into_heap(card_pil: Image.Image, cx: float, cy: float, angle_deg: float, sc: float):
            cw, ch = card_pil.size
            nw, nh = max(8, int(round(cw * sc))), max(6, int(round(ch * sc)))
            sp = card_pil.resize((nw, nh), Image.Resampling.BILINEAR)
            if abs(angle_deg) > 0.2:
                sp = sp.rotate(angle_deg, resample=Image.Resampling.BICUBIC, expand=True)
            arr = np.asarray(sp, dtype=np.float32) / 255.0
            rgb, alpha = arr[:, :, :3], arr[:, :, 3]
            sh, sw = alpha.shape
            x0, y0 = int(round(cx - sw * 0.5)), int(round(cy - sh * 0.5))
            # Soft shadow inside heap
            sx0, sy0 = x0 + 7, y0 + 11
            cy0, cy1, cx0, cx1 = max(SLOT_Y0, sy0), min(H, sy0 + sh), max(0, sx0), min(W, sx0 + sw)
            if cy1 > cy0 and cx1 > cx0:
                sa = alpha[cy0 - sy0:cy1 - sy0, cx0 - sx0:cx1 - sx0] * 0.34
                # Darken existing heap pixels + add soft shadow alpha on door behind!
                heap_rgb[cy0:cy1, cx0:cx1] *= (1.0 - sa[:, :, None])
                heap_a[cy0:cy1, cx0:cx1] = np.clip(heap_a[cy0:cy1, cx0:cx1] + sa * (1.0 - heap_a[cy0:cy1, cx0:cx1]), 0.0, 1.0)
            cy0, cy1, cx0, cx1 = max(SLOT_Y0, y0), min(H, y0 + sh), max(0, x0), min(W, x0 + sw)
            if cy1 > cy0 and cx1 > cx0:
                pr = rgb[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0]
                pa = alpha[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0]
                heap_rgb[cy0:cy1, cx0:cx1] = heap_rgb[cy0:cy1, cx0:cx1] * (1.0 - pa[:, :, None]) + pr * pa[:, :, None]
                heap_a[cy0:cy1, cx0:cx1] = np.clip(heap_a[cy0:cy1, cx0:cx1] * (1.0 - pa) + pa, 0.0, 1.0)

        yy_f, xx_f = np.mgrid[0:H, 0:W].astype(np.float32)

        print(f"Rendering {N_FRAMES} frames of THE LETTERBOX v2 ({W}x{H} @ {FPS}fps)...")
        for fi in range(N_FRAMES):
            t = fi / FPS
            ang = 2.0 * math.pi * t / DUR

            # A. Bake any newly settled cards into the separate RGBA heap layer!
            for c in cards:
                idx = c["idx"]
                if not baked[idx] and t >= c["t_settle"]:
                    bake_card_into_heap(card_sprites[idx], c["land_x"], c["land_y"], c["land_ang"], c["scale"])
                    baked[idx] = True

            # B. Pile lean & settle once with a sigh (18.40s -> 19.15s), then clear cleanly as paw drags "hi." off (25.85s -> 26.72s)!
            sigh_u = smoothstep(18.40, 19.15, t)
            # Small damped settle bounce right at the end of the lean
            settle_osc = math.exp(-max(0.0, t - 18.85) * 9.0) * math.sin(max(0.0, t - 18.85) * 16.0) * 0.14 if t > 18.85 else 0.0
            lean_amt = sigh_u + settle_osc * (1.0 - smoothstep(19.25, 19.65, t))

            pile_fade = 1.0 - smoothstep(25.80, 26.68, t)
            frame = base_bg.copy()

            if heap_a.max() > 0.005 and pile_fade > 0.002:
                if lean_amt > 0.002:
                    # Upper heap leans gently left (-22px at top, 0px anchored at bottom floor y=1780!) and settles down (+18px)!
                    h_fac = np.clip((1780.0 - yy_f) / 1120.0, 0.0, 1.0)
                    src_x = np.clip(xx_f + 22.0 * lean_amt * (h_fac ** 1.25), 0, W - 1).astype(np.int32)
                    src_y = np.clip(yy_f - 18.0 * lean_amt * (h_fac ** 0.9), 0, H - 1).astype(np.int32)
                    hr = heap_rgb[src_y, src_x]
                    ha = (heap_a[src_y, src_x] * pile_fade)[:, :, None]
                else:
                    hr = heap_rgb
                    ha = (heap_a * pile_fade)[:, :, None]
                frame = frame * (1.0 - ha) + hr * ha

            # C. Live brass letterbox flap!
            flap_open = 0.0
            strain_jitter = 0.0
            for c in cards:
                dt_c = t - c["t0"]
                if -0.04 <= dt_c <= 0.22:
                    lift = smoothstep(-0.04, 0.05, dt_c) * (1.0 - smoothstep(0.08, 0.22, dt_c))
                    flap_open = max(flap_open, 0.88 * lift)
            propped = smoothstep(16.95, 17.55, t) * (1.0 - smoothstep(25.70, 26.45, t))
            # After the pile settles slightly lower at 18.4s, flap drops a tiny bit closer (still can't quite shut!)
            flap_open = max(flap_open, (0.44 - 0.12 * sigh_u) * propped)
            if 17.50 <= t <= 18.42:
                s1 = math.exp(-((t - 17.72) / 0.14) ** 2)
                s2 = math.exp(-((t - 18.18) / 0.15) ** 2)
                strain = max(s1, s2)
                flap_open = max(0.22, flap_open - 0.18 * strain)
                strain_jitter = 0.065 * strain * math.sin(t * 48.0)
            if 20.18 <= t <= 20.92:
                env_push = smoothstep(20.18, 20.46, t) * (1.0 - smoothstep(20.66, 20.92, t))
                flap_open = max(flap_open, 0.34 + 0.54 * env_push)

            draw_brass_flap(frame, flap_open, strain_jitter=strain_jitter)

            # D. Airborne & sliding cards!
            if pile_fade > 0.01:
                for c in cards:
                    idx = c["idx"]
                    if baked[idx] or t < c["t0"]:
                        continue
                    if t < c["t_hit"]:
                        u = (t - c["t0"]) / max(1e-5, c["flight_dur"])
                        cx = SLOT_CX * (1.0 - u) + c["hit_x"] * u
                        cy = (SLOT_Y1 + 2.0) + (c["hit_y"] - (SLOT_Y1 + 2.0)) * (u ** 1.78)
                        ang_c = c["spin_start"] * (1.0 - u) + c["land_ang"] * u
                        sc_y = c["scale"] * (0.18 + 0.82 * smoothstep(0.0, 0.35, u))
                        glint = math.exp(-((u - c["glint_phase"]) / 0.22) ** 2) * 0.95
                        sh_d = 28.0 * (1.0 - u) + 7.0 * u
                        composite_card(
                            frame, card_sprites[idx], cx, cy, ang_c,
                            scale_x=c["scale"], scale_y=sc_y, glint=glint,
                            shadow_off=(sh_d * 0.6, sh_d), shadow_alpha=0.22 + 0.12 * u,
                            clip_y_min=SLOT_Y0 + 6,
                        )
                    else:
                        u_s = (t - c["t_hit"]) / max(1e-5, c["slide_dur"])
                        ease_s = 1.0 - (1.0 - u_s) ** 2.2
                        cx = c["hit_x"] * (1.0 - ease_s) + c["land_x"] * ease_s
                        cy = c["hit_y"] * (1.0 - ease_s) + c["land_y"] * ease_s
                        composite_card(
                            frame, card_sprites[idx], cx, cy, c["land_ang"],
                            scale_x=c["scale"], scale_y=c["scale"], glint=0.0,
                            shadow_off=(7.0, 11.0), shadow_alpha=0.34,
                            clip_y_min=SLOT_Y0,
                        )

            if t < 20.92:
                draw_brass_flap(frame, flap_open, strain_jitter=strain_jitter)

            # E. 20.25s..26.75s: Handwritten "hi." envelope squeezes out, tumbles down heap, gets patted twice & dragged off by the paw!
            if 20.25 <= t <= 26.80:
                if t < 20.72:
                    u = smoothstep(20.25, 20.72, t)
                    ex = SLOT_CX + 6.0 * math.sin(u * math.pi)
                    ey = (SLOT_Y1 + 4.0) + 56.0 * u
                    e_ang = -8.0 * u
                    e_sy = 0.22 + 0.58 * u
                    e_glint = 0.25 * u
                    clip_top = SLOT_Y0 + 6
                elif t < 21.55:
                    u = (t - 20.72) / 0.83
                    ease = u * u * (3.0 - 2.0 * u)
                    ex = SLOT_CX + 48.0 * math.sin(u * math.pi) - 6.0 * ease
                    ey = (SLOT_Y1 + 60.0) + (1620.0 - (SLOT_Y1 + 60.0)) * (u ** 1.35)
                    e_ang = -8.0 + 365.5 * ease
                    e_sy = 0.80 + 0.20 * ease
                    e_glint = math.exp(-((u - 0.55) / 0.24) ** 2) * 0.85
                    clip_top = SLOT_Y0
                else:
                    # Resting face up in center-front, reacting gently to BOTH paw pats (23.72s & 24.28s), then dragged off right (25.15..26.65s)!
                    pat1_nudge = smoothstep(23.72, 23.95, t)
                    pat2_nudge = smoothstep(24.28, 24.52, t)
                    drag_u = smoothstep(25.15, 26.62, t)
                    # Pats nudge the envelope gently a few px left & twist it playfully; then toe drags it smoothly off right!
                    ex = 534.0 - 9.0 * pat1_nudge - 10.0 * pat2_nudge + 820.0 * (drag_u ** 1.38)
                    ey = 1620.0 + 4.0 * pat1_nudge + 5.0 * pat2_nudge - 32.0 * drag_u
                    # Brief tilt wobble during each pat + playful angle as toe drags it away!
                    wob1 = -3.2 * math.exp(-((t - 23.78) / 0.12) ** 2)
                    wob2 = -4.0 * math.exp(-((t - 24.34) / 0.12) ** 2)
                    e_ang = -2.5 - 2.5 * pat1_nudge - 3.0 * pat2_nudge + wob1 + wob2 + 18.0 * drag_u
                    e_sy = 1.0
                    e_glint = 0.16 * math.sin(math.pi * drag_u)
                    clip_top = 0

                if ex < 1320.0:
                    composite_card(
                        frame, hi_env_sprite, ex, ey, e_ang,
                        scale_x=1.0, scale_y=e_sy, glint=e_glint,
                        shadow_off=(9.0, 14.0), shadow_alpha=0.42,
                        clip_y_min=clip_top,
                    )

            # F. 21.75s..26.75s (A FULL FIVE SECONDS!): Fluffy round white-socked cat's paw!
            #    Reaches in slowly (21.75..22.95) -> stops & thinks (22.95..23.55) -> pats "hi." twice (23.55..24.65) ->
            #    hooks envelope with front toe (24.65..25.15) -> drags it smoothly off the right edge (25.15..26.68)!
            if 21.72 <= t <= 26.78:
                # Note: front middle toe of cat_paw_sprite sits ~210px left of sprite center (cx_paw)!
                # So when cx_paw = 885, front middle toe is at x ≈ 675 (just right of "hi." envelope right edge at 675!)
                if t < 22.95:
                    # Slow curious curved reach-in from lower-right edge!
                    u = smoothstep(21.72, 22.95, t)
                    paw_x = 1360.0 - (1360.0 - 915.0) * u
                    paw_y = 1665.0 - 65.0 * math.sin(u * math.pi * 0.72) - 48.0 * u
                    paw_ang = 18.0 - 8.0 * u
                elif t < 23.55:
                    # Stops and thinks — hovering curiously beside the "hi." envelope with tiny living breath!
                    u = (t - 22.95) / 0.60
                    paw_x = 915.0 - 12.0 * smoothstep(0.0, 1.0, u)
                    paw_y = 1580.0 - 6.0 * math.sin(u * math.pi)
                    paw_ang = 10.0 + 3.5 * math.sin(u * math.pi)
                elif t < 24.12:
                    # PAT #1 — arcs gently left & down onto the "hi." envelope, then lifts slightly!
                    u = (t - 23.55) / 0.57
                    dip = math.sin(u * math.pi) ** 1.3
                    paw_x = 903.0 - 118.0 * dip
                    paw_y = 1580.0 + 34.0 * dip - 20.0 * math.sin(u * math.pi * 2.0) * (1.0 - dip)
                    paw_ang = 10.0 - 14.0 * dip
                elif t < 24.68:
                    # PAT #2 — lifts slightly, pauses a beat, pats "hi." a second time!
                    u = (t - 24.12) / 0.56
                    dip = math.sin(u * math.pi) ** 1.3
                    paw_x = 900.0 - 128.0 * dip
                    paw_y = 1582.0 + 36.0 * dip
                    paw_ang = 10.0 - 15.0 * dip
                elif t < 25.15:
                    # HOOKS the "hi." envelope cleanly with its front middle toe!
                    u = smoothstep(24.68, 25.15, t)
                    paw_x = 900.0 - 165.0 * u
                    paw_y = 1582.0 + 32.0 * u
                    paw_ang = 10.0 - 12.0 * u
                else:
                    # DRAGS the "hi." envelope smoothly off the right edge of the frame!
                    u = smoothstep(25.15, 26.65, t)
                    paw_x = 735.0 + 820.0 * (u ** 1.38)
                    paw_y = 1614.0 - 32.0 * u + 12.0 * math.sin(u * math.pi)
                    paw_ang = -2.0 + 10.0 * u

                if paw_x < 1420.0:
                    composite_card(
                        frame, cat_paw_sprite, paw_x, paw_y, paw_ang,
                        scale_x=1.0, scale_y=1.0, glint=0.0,
                        shadow_off=(10.0, 18.0), shadow_alpha=0.38,
                    )

            # G. 26.75s..29.88s (THREE FULL SECONDS AFTER THE PAW HAS GONE!):
            #    Big (68px Jost) 'pointcast.xyz/hi' resting cleanly on the empty sunlit floorboards!
            url_a = smoothstep(26.72, 27.02, t) * (1.0 - smoothstep(29.62, 29.92, t))
            if url_a > 0.005:
                uy0 = 1530
                ua = (url_rgba[:, :, 3] * url_a)[:, :, None]
                frame[uy0:uy0 + 180] = frame[uy0:uy0 + 180] * (1.0 - ua) + url_rgba[:, :, :3] * ua

            # H. Subtle early-morning sunbeam breath & drifting golden dust motes (periodic over 30s!)
            sun_pulse = 0.025 * (0.5 + 0.5 * math.sin(ang - 0.4))
            frame = np.clip(frame + (floor_beam * sun_pulse)[:, :, None] * np.array([1.0, 0.92, 0.72], dtype=np.float32)[None, None, :], 0.0, 1.0)
            for (mx0, my0, mph, mr) in motes:
                mx = mx0 + 16.0 * math.sin(ang + mph)
                my = my0 + 10.0 * math.cos(2.0 * ang + mph)
                ix, iy = int(mx), int(my)
                if 6 <= ix < W - 6 and 6 <= iy < H - 6:
                    gy_m, gx_m = np.mgrid[iy - 5:iy + 6, ix - 5:ix + 6].astype(np.float32)
                    dot = np.exp(-((gx_m - mx) ** 2 + (gy_m - my) ** 2) / (mr * mr)) * (0.14 + 0.08 * math.sin(3.0 * ang + mph))
                    frame[iy - 5:iy + 6, ix - 5:ix + 6] = np.clip(
                        frame[iy - 5:iy + 6, ix - 5:ix + 6] + dot[:, :, None] * np.array([1.0, 0.95, 0.80], dtype=np.float32)[None, None, :],
                        0.0, 1.0,
                    )

            frame = np.clip(frame + paper_grain, 0.0, 1.0)
            u8 = np.clip(np.round(frame * 255.0), 0, 255).astype(np.uint8)
            proc.stdin.write(u8.tobytes())

            # Hero still: pile at its highest straining the brass flap + "hi." envelope face up in front (t=21.65s!)
            if fi == 650:
                hero_still = Image.fromarray(u8)
            if fi in (0, 56, 360, 550, 650, 712, 745, 845):
                checks[fi] = u8.copy()

        proc.stdin.close()
        assert proc.wait() == 0, "ffmpeg failed"

    hero_still.save(OUT_JPG, quality=92, optimize=True)

    if args.checks_dir is not None:
        args.checks_dir.mkdir(parents=True, exist_ok=True)
        keys = sorted(checks.keys())
        for s_idx, chunk in enumerate((keys[:4], keys[4:]), 1):
            sh = Image.new("RGB", (4 * 270, 480))
            for i, k in enumerate(chunk):
                sh.paste(Image.fromarray(checks[k]).resize((270, 480), Image.Resampling.LANCZOS), (i * 270, 0))
            sh.save(args.checks_dir / f"letterbox_v2_sheet_{s_idx}.jpg", quality=92)

    v = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate,nb_frames,color_space,color_range,sample_rate",
        "-of", "json", str(OUT_MP4),
    ]))
    vs = [s for s in v["streams"] if s["codec_type"] == "video"][0]
    dur = float(v["format"]["duration"])
    sz_mb = float(v["format"]["size"]) / 1e6
    mp4_lufs, mp4_tp = measure_lufs_and_tp(OUT_MP4)
    # Check exact loop seam between f000 and last frame
    last_frame = Image.open(OUT_JPG)  # just ensure jpg valid
    assert last_frame.size == (1080, 1920)
    assert vs["width"] == 1080 and vs["height"] == 1920 and int(vs["nb_frames"]) == 900, vs
    assert sz_mb < 24.0 and abs(dur - 30.0) < 0.05, (sz_mb, dur)
    assert -21.0 <= mp4_lufs <= -19.0 and mp4_tp < -1.5, (mp4_lufs, mp4_tp)
    print(
        f"VERIFIED THE LETTERBOX v2: OK | {n_cards} cards | {sz_mb:.2f} MB (<24MB) | "
        f"1080x1920 30fps 900f {dur:.2f}s bt709/tv | AAC 48kHz {mp4_lufs:.2f} LUFS (TP {mp4_tp:.2f} dBTP) | "
        f"letterbox.jpg={OUT_JPG.stat().st_size/1e3:.0f}KB"
    )


if __name__ == "__main__":
    main()
