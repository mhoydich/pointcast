#!/usr/bin/env python3
"""THE LETTERBOX — 30-second looping film for pointcast.xyz/hi (1080x1920, 30 fps, H.264 + AAC).

Usage (from repo root):
    python3 tools/letterbox/render.py

Reads every square card in public/hi/s/*.jpg (ordered by public/hi/index.html, plus any extra
squares in public/hi/s/, excluding card.jpg, cards.jpg, and clips.jpg), renders the painted
early-morning front door, brass letterbox, coir mat, shoes, piling cards, straining flap,
handwritten "hi." envelope, small pointcast.xyz/hi caption, and cat's paw, plus full foley +
two warm January felt-piano notes calibrated to -20.0 LUFS with true peak < -1.5 dBTP.

Outputs:
    public/hi/letterbox.mp4
    public/hi/letterbox.jpg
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

# Brass letterbox geometry (1080x1920)
SLOT_X0, SLOT_X1 = 406, 674
SLOT_Y0, SLOT_Y1 = 682, 718
SLOT_CX = 0.5 * (SLOT_X0 + SLOT_X1)  # 540
SLOT_CY = 0.5 * (SLOT_Y0 + SLOT_Y1)  # 700
PLATE_X0, PLATE_X1 = 368, 712
PLATE_Y0, PLATE_Y1 = 660, 740
DOOR_BOT_Y = 1354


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
    """Shared cold-press cotton paper tooth matching the painted series."""
    rng = np.random.default_rng(seed)
    fine = rng.normal(0.0, 1.0, (h, w)).astype(np.float32)
    coarse = gaussian_filter(rng.normal(0.0, 1.0, (h // 4, w // 4)).astype(np.float32), sigma=1.2)
    coarse = np.asarray(Image.fromarray(coarse).resize((w, h), Image.Resampling.BILINEAR), dtype=np.float32)
    return ((0.62 * fine + 0.38 * coarse) * strength)[:, :, None]


def brush_texture(h: int, w: int, sx: float, sy: float, seed: int) -> np.ndarray:
    """Anisotropic matte-gouache brushwork mottling in [-1, 1]."""
    rng = np.random.default_rng(seed)
    # Generate at 1/2 resolution for speed and organic brush softness
    nh, nw = max(8, h // 2), max(8, w // 2)
    n = rng.normal(0.0, 1.0, (nh, nw)).astype(np.float32)
    b = gaussian_filter(n, sigma=(sy * 0.5, sx * 0.5))
    b /= (np.std(b) + 1e-6)
    return np.asarray(Image.fromarray(b).resize((w, h), Image.Resampling.BILINEAR), dtype=np.float32)


def paint_door_and_hallway() -> tuple[np.ndarray, np.ndarray]:
    """Paint the early-morning inside of a front door, brass letterbox plate, floorboards, coir mat, and shoes in matte gouache.
    Returns (base_scene_f32 [H,W,3], floor_beam_mask [H,W]).
    """
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    canvas = np.zeros((H, W, 3), dtype=np.float32)

    # 1. Pale warm-cream hallway plaster wall (outer surround x < 92 or x > 988, y < 104)
    wall_tex = brush_texture(H, W, 22.0, 32.0, seed=101)
    wall_col = np.array([0.84, 0.81, 0.76], dtype=np.float32)[None, None, :]
    # Soft early-morning cool-to-warm vertical gradient on hall plaster
    wall_grad = (1.0 - 0.10 * np.clip((H - yy) / H, 0.0, 1.0))[:, :, None]
    canvas[:] = np.clip(wall_col * wall_grad + wall_tex[:, :, None] * 0.011, 0.0, 1.0)

    # 2. Painted wooden doorframe molding (x=54..1026, y=64..DOOR_BOT_Y)
    frame_m = (xx >= 54) & (xx <= 1026) & (yy >= 64) & (yy <= DOOR_BOT_Y)
    frame_tex = brush_texture(H, W, 4.0, 28.0, seed=102)
    frame_col = np.array([0.74, 0.71, 0.65], dtype=np.float32)[None, None, :]
    canvas[frame_m] = np.clip((frame_col + frame_tex[:, :, None] * 0.020)[frame_m], 0.0, 1.0)
    # Subtle doorframe shadow lines
    for lx in (54, 72, 92, 988, 1008, 1026):
        d = np.exp(-((xx - lx) / 2.6) ** 2) * (yy >= 64) * (yy <= DOOR_BOT_Y)
        canvas *= (1.0 - 0.18 * d[:, :, None])
    for ly in (64, 84, 104):
        d = np.exp(-((yy - ly) / 2.6) ** 2) * (xx >= 54) * (xx <= 1026)
        canvas *= (1.0 - 0.18 * d[:, :, None])

    # 3. Matte painted heritage slate-blue wooden front door (x=94..986, y=106..DOOR_BOT_Y)
    door_m = (xx >= 94) & (xx <= 986) & (yy >= 106) & (yy <= DOOR_BOT_Y)
    door_v = brush_texture(H, W, 3.5, 36.0, seed=103)
    door_h = brush_texture(H, W, 34.0, 4.0, seed=104)
    # Calm deep slate-teal gouache door (dark & calm in top third ~62/255, softly catching pale morning light near bottom!)
    base_door = np.array([0.23, 0.30, 0.36], dtype=np.float32)[None, None, :]
    # Subtle vertical quiet shadow near top third, warm pale-blue bounce near bottom threshold
    y_door_norm = np.clip((yy - 106.0) / (DOOR_BOT_Y - 106.0), 0.0, 1.0)
    door_shade = (0.86 + 0.24 * (y_door_norm ** 1.4))[:, :, None]
    door_warm_bounce = (np.clip((yy - 1060.0) / 294.0, 0.0, 1.0) ** 1.7)[:, :, None] * np.array([0.13, 0.11, 0.06], dtype=np.float32)[None, None, :]
    # Horizontal rails use horizontal brush grain, vertical stiles use vertical grain
    is_rail = ((yy >= 628) & (yy <= 768)) | (yy >= 1275) | (yy <= 205)
    d_tex = np.where(is_rail, door_h, door_v)
    door_rgb = np.clip(base_door * door_shade + door_warm_bounce + d_tex[:, :, None] * 0.017, 0.0, 1.0)
    canvas[door_m] = door_rgb[door_m]

    # Subtle recessed wooden door panels (upper panels kept ultra-calm & quiet for clean top third!)
    panels = [
        (178, 225, 505, 608, 0.055),   # Top-left panel (very subtle!)
        (575, 225, 902, 608, 0.055),   # Top-right panel (very subtle!)
        (178, 792, 505, 1252, 0.11),   # Lower-left panel
        (575, 792, 902, 1252, 0.11),   # Lower-right panel
    ]
    for (px0, py0, px1, py1, depth) in panels:
        in_p = (xx >= px0) & (xx <= px1) & (yy >= py0) & (yy <= py1)
        # Beveled molding shadow on top & left, subtle pale catchlight on bottom & right
        canvas[in_p] *= (1.0 - depth * 0.45)
        t_sh = np.exp(-((yy - py0) / 3.2) ** 2) * ((xx >= px0) & (xx <= px1))
        l_sh = np.exp(-((xx - px0) / 3.2) ** 2) * ((yy >= py0) & (yy <= py1))
        b_hi = np.exp(-((yy - py1) / 3.2) ** 2) * ((xx >= px0) & (xx <= px1))
        r_hi = np.exp(-((xx - px1) / 3.2) ** 2) * ((yy >= py0) & (yy <= py1))
        canvas = np.clip(canvas - (t_sh + l_sh)[:, :, None] * depth * 0.9 + (b_hi + r_hi)[:, :, None] * depth * 0.65, 0.0, 1.0)
        # Inner raised panel rectangle
        ip0, iy0, ip1, iy1 = px0 + 20, py0 + 20, px1 - 20, py1 - 20
        t2 = np.exp(-((yy - iy0) / 2.2) ** 2) * ((xx >= ip0) & (xx <= ip1))
        l2 = np.exp(-((xx - ip0) / 2.2) ** 2) * ((yy >= iy0) & (yy <= iy1))
        b2 = np.exp(-((yy - iy1) / 2.2) ** 2) * ((xx >= ip0) & (xx <= ip1))
        r2 = np.exp(-((xx - ip1) / 2.2) ** 2) * ((yy >= iy0) & (yy <= iy1))
        canvas = np.clip(canvas + (t2 + l2)[:, :, None] * depth * 0.55 - (b2 + r2)[:, :, None] * depth * 0.75, 0.0, 1.0)

    # Door perimeter dark seam shadow
    for lx in (94, 986):
        d = np.exp(-((xx - lx) / 3.0) ** 2) * (yy >= 106) * (yy <= DOOR_BOT_Y)
        canvas *= (1.0 - 0.35 * d[:, :, None])
    d_top = np.exp(-((yy - 106) / 3.0) ** 2) * (xx >= 94) * (xx <= 986)
    canvas *= (1.0 - 0.35 * d_top[:, :, None])

    # 4. Hallway wooden floorboards (y = DOOR_BOT_Y .. H)
    floor_m = yy >= DOOR_BOT_Y
    wood_tex = brush_texture(H, W, 3.0, 42.0, seed=105)
    plank_base = np.array([0.46, 0.36, 0.27], dtype=np.float32)[None, None, :]
    # Perspective-fanned plank seams radiating gently from horizon center
    f_depth = np.clip((yy - DOOR_BOT_Y) / (H - DOOR_BOT_Y), 0.0, 1.0)
    persp_x = (xx - W * 0.5) / (1.0 + 0.32 * f_depth) + W * 0.5
    plank_id = np.floor(persp_x / 108.0).astype(np.int32)
    # Subtle per-plank tone variation
    rng_p = np.random.default_rng(106)
    plank_tones = rng_p.uniform(0.89, 1.11, size=32).astype(np.float32)
    pt = plank_tones[np.clip(plank_id + 8, 0, 31)][:, :, None]
    # Cool shadow vignette toward bottom & far left/right walls
    floor_vig = (0.72 + 0.30 * np.exp(-((xx - W * 0.5) / 560.0) ** 2)) * (1.0 - 0.22 * f_depth)
    floor_rgb = np.clip(plank_base * pt * floor_vig[:, :, None] + wood_tex[:, :, None] * 0.026, 0.0, 1.0)
    # Crisp dark plank seams
    seam_dist = np.abs((persp_x % 108.0) - 0.0)
    seam_dist = np.minimum(seam_dist, 108.0 - seam_dist)
    seam_line = np.exp(-((seam_dist / 1.8) ** 2)) * floor_m
    floor_rgb *= (1.0 - 0.42 * seam_line[:, :, None])
    canvas[floor_m] = floor_rgb[floor_m]

    # 5. Early-morning pale golden daylight spilling under the bottom of the door!
    # Luminous sliver right at the bottom threshold (x=96..984, y=1348..1366)
    under_x = np.clip((xx - 94.0) / 14.0, 0.0, 1.0) * np.clip((986.0 - xx) / 14.0, 0.0, 1.0)
    sliver = under_x * np.exp(-((yy - (DOOR_BOT_Y + 2.0)) / 5.5) ** 2)
    # Wide soft trapezoid morning sunbeam apron across the floorboards & mat
    beam_half_w = 435.0 + 230.0 * f_depth
    beam_x = np.clip((beam_half_w - np.abs(xx - W * 0.5)) / 85.0, 0.0, 1.0)
    beam_y = np.clip((yy - (DOOR_BOT_Y - 2.0)) / 14.0, 0.0, 1.0) * np.exp(-((np.maximum(0.0, yy - DOOR_BOT_Y) / 410.0) ** 1.4))
    floor_beam = (beam_x * beam_y).astype(np.float32)

    # Warm sunlit floorboards where the morning sliver hits
    sun_tint = np.array([1.00, 0.91, 0.72], dtype=np.float32)[None, None, :]
    canvas = np.clip(canvas + (floor_beam * 0.28)[:, :, None] * sun_tint, 0.0, 1.0)

    # 6. Textured woven coir doormat (trapezoid in perspective: top x=208..872 y=1414, bottom x=142..938 y=1770)
    mat_im = Image.new("L", (W, H), 0)
    mat_poly = [(208, 1414), (872, 1414), (938, 1770), (142, 1770)]
    ImageDraw.Draw(mat_im).polygon(mat_poly, fill=255)
    mat_mask = gaussian_filter(np.asarray(mat_im, dtype=np.float32) / 255.0, sigma=1.6)

    # Soft cast shadow beneath doormat (especially along front & side edges)
    mat_sh_im = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mat_sh_im).polygon([(204, 1422), (876, 1422), (948, 1784), (132, 1784)], fill=255)
    mat_sh = gaussian_filter(np.asarray(mat_sh_im, dtype=np.float32) / 255.0, sigma=6.5) * (1.0 - mat_mask)
    canvas *= (1.0 - 0.42 * mat_sh[:, :, None])

    # Coir bristles + woven border texture
    rng_m = np.random.default_rng(107)
    bristle = gaussian_filter(rng_m.normal(0.0, 1.0, (H, W)).astype(np.float32), sigma=(0.8, 1.8))
    weave = 0.03 * np.sin(yy * 0.45) * np.cos(xx * 0.28)
    coir_base = np.array([0.60, 0.45, 0.29], dtype=np.float32)[None, None, :]
    # Subtle darker outer coir mat border inset by ~26px
    mat_in_im = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mat_in_im).polygon([(234, 1438), (846, 1438), (904, 1742), (176, 1742)], fill=255)
    mat_inner = gaussian_filter(np.asarray(mat_in_im, dtype=np.float32) / 255.0, sigma=2.5)
    border_band = np.clip(mat_mask - mat_inner, 0.0, 1.0)
    # Catch morning sunlight brightly on the top half of the coir mat!
    coir_rgb = coir_base * (0.94 - 0.14 * border_band[:, :, None]) + (bristle * 0.045 + weave)[:, :, None]
    coir_rgb = np.clip(coir_rgb + (floor_beam * 0.24)[:, :, None] * sun_tint, 0.0, 1.0)
    # Crisp painted dark edge around the thick coir mat
    mat_edge = np.clip(gaussian_filter(mat_mask, sigma=2.0) - mat_mask, 0.0, 1.0)
    canvas = canvas * (1.0 - mat_mask[:, :, None]) + coir_rgb * mat_mask[:, :, None]
    canvas *= (1.0 - 0.35 * mat_edge[:, :, None])

    # 7. A pair of everyday matte-gouache lace-up shoes resting naturally on the left side of the mat!
    # Paint onto an RGBA layer at 2x supersampling for clean organic hand-painted shoe curves, zero logos!
    canvas = paint_pair_of_shoes(canvas, floor_beam)

    # 8. Bright morning sliver line right under the door threshold (drawn cleanly on top of floor edge)
    canvas = np.clip(canvas + sliver[:, :, None] * np.array([1.05, 0.96, 0.78], dtype=np.float32)[None, None, :] * 0.92, 0.0, 1.0)

    # 9. Antique brushed brass letterbox outer surround plate (x=368..712, y=660..740)
    canvas = paint_brass_plate(canvas)

    return canvas.astype(np.float32), floor_beam


def paint_pair_of_shoes(canvas: np.ndarray, floor_beam: np.ndarray) -> np.ndarray:
    """Paint a cozy pair of scuffed matte-gouache everyday canvas/leather shoes on the left edge of the hallway."""
    # Draw cleanly in a local 340x240 patch placed at (x0=65, y0=1355)
    X0, Y0, RW, RH = 65, 1355, 340, 240
    S2 = 2
    im = Image.new("RGBA", (RW * S2, RH * S2), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)

    def draw_one_shoe(cx, cy, ang_deg, flip_x=False):
        sh = Image.new("RGBA", (240 * S2, 160 * S2), (0, 0, 0, 0))
        d = ImageDraw.Draw(sh)
        # Ground shadow
        d.ellipse([28*S2, 92*S2, 212*S2, 144*S2], fill=(22, 18, 16, 115))
        # Dark rubber sole
        d.rounded_rectangle([38*S2, 96*S2, 202*S2, 126*S2], radius=14*S2, fill=(44, 38, 35, 255))
        # Main scuffed oxblood/warm-chestnut leather upper
        d.polygon([
            (44*S2, 102*S2), (52*S2, 52*S2), (96*S2, 46*S2),
            (132*S2, 64*S2), (184*S2, 78*S2), (200*S2, 96*S2),
            (196*S2, 112*S2), (46*S2, 112*S2),
        ], fill=(116, 68, 52, 255))
        # Rounded toe cap
        d.ellipse([150*S2, 74*S2, 204*S2, 114*S2], fill=(122, 72, 55, 255))
        # Heel counter
        d.ellipse([42*S2, 52*S2, 96*S2, 112*S2], fill=(102, 58, 45, 255))
        # Warm tan ankle collar opening (dark hollow inside)
        d.ellipse([54*S2, 46*S2, 112*S2, 78*S2], fill=(52, 36, 30, 255))
        d.arc([52*S2, 44*S2, 114*S2, 78*S2], start=190, end=355, fill=(162, 124, 96, 255), width=4*S2)
        # Soft morning top highlight along leather vamp
        d.ellipse([136*S2, 78*S2, 188*S2, 96*S2], fill=(148, 96, 74, 150))
        # Three pale cotton criss-cross laces + soft tongue
        for k in range(3):
            lx = (114 + k * 14) * S2
            ly = (66 + k * 6) * S2
            d.line([(lx, ly), (lx + 10*S2, ly + 8*S2)], fill=(214, 204, 186, 245), width=3*S2)
            d.line([(lx + 10*S2, ly), (lx, ly + 8*S2)], fill=(204, 194, 176, 245), width=3*S2)
        # Subtle painterly dark outline
        d.line([(44*S2, 112*S2), (196*S2, 112*S2)], fill=(48, 34, 28, 220), width=2*S2)
        if flip_x:
            sh = sh.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        sh = sh.rotate(ang_deg, resample=Image.Resampling.BICUBIC, expand=True)
        px = int(cx * S2 - sh.width // 2)
        py = int(cy * S2 - sh.height // 2)
        im.alpha_composite(sh, (px, py))

    # Left shoe slightly further back near door, right shoe casually angled beside it
    draw_one_shoe(128, 86, ang_deg=-14)
    draw_one_shoe(176, 152, ang_deg=6)

    sm = im.resize((RW, RH), Image.Resampling.LANCZOS)
    arr = np.asarray(sm, dtype=np.float32) / 255.0
    rgb, a = arr[:, :, :3], arr[:, :, 3:4]
    # Add subtle gouache brushwork mottling & morning door-light warmth
    bt = brush_texture(RH, RW, 4.0, 4.0, seed=108)[:, :, None] * 0.022
    beam_p = floor_beam[Y0:Y0 + RH, X0:X0 + RW][:, :, None]
    rgb = np.clip(rgb + bt + beam_p * 0.14 * np.array([1.0, 0.90, 0.70], dtype=np.float32)[None, None, :], 0.0, 1.0)
    canvas[Y0:Y0 + RH, X0:X0 + RW] = canvas[Y0:Y0 + RH, X0:X0 + RW] * (1.0 - a) + rgb * a
    return canvas


def paint_brass_plate(canvas: np.ndarray) -> np.ndarray:
    """Paint the weathered brushed antique brass letterbox surround plate onto the door."""
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    # Soft drop shadow behind brass plate
    sh = (
        np.clip((xx - (PLATE_X0 - 4)) / 10.0, 0.0, 1.0) * np.clip(((PLATE_X1 + 8) - xx) / 10.0, 0.0, 1.0)
        * np.clip((yy - (PLATE_Y0 - 2)) / 10.0, 0.0, 1.0) * np.clip(((PLATE_Y1 + 12) - yy) / 10.0, 0.0, 1.0)
    )
    canvas *= (1.0 - 0.36 * sh[:, :, None])

    # Brass outer plate (rounded rectangle with brushed horizontal patina!)
    in_plate = (xx >= PLATE_X0) & (xx <= PLATE_X1) & (yy >= PLATE_Y0) & (yy <= PLATE_Y1)
    bt = brush_texture(H, W, 24.0, 2.5, seed=109)
    # Vertical metallic brass gradient (warm bright ochre-gold top chamfer, deeper bronze lower edge)
    vy = np.clip((yy - PLATE_Y0) / (PLATE_Y1 - PLATE_Y0), 0.0, 1.0)
    brass_top = np.array([0.82, 0.66, 0.34], dtype=np.float32)[None, None, :]
    brass_bot = np.array([0.56, 0.42, 0.19], dtype=np.float32)[None, None, :]
    brass_col = brass_top * (1.0 - vy[:, :, None]) + brass_bot * vy[:, :, None] + bt[:, :, None] * 0.032
    # Chamfer highlight along top/left edges & dark patina rim along bottom/right
    top_hi = np.exp(-((yy - (PLATE_Y0 + 3.0)) / 2.2) ** 2) * in_plate
    bot_sh = np.exp(-((yy - (PLATE_Y1 - 2.0)) / 2.5) ** 2) * in_plate
    brass_col = np.clip(brass_col + top_hi[:, :, None] * 0.18 - bot_sh[:, :, None] * 0.18, 0.0, 1.0)
    canvas[in_plate] = brass_col[in_plate]

    # Two small domed brass mounting bolts at left & right of plate
    for bx in (PLATE_X0 + 18.0, PLATE_X1 - 18.0):
        by = SLOT_CY
        r2 = (xx - bx) ** 2 + (yy - by) ** 2
        bolt_m = np.clip((9.0 - np.sqrt(r2)) / 1.8, 0.0, 1.0)
        b_hi = np.exp(-((xx - (bx - 2.5)) ** 2 + (yy - (by - 2.5)) ** 2) / 14.0)
        b_col = np.array([0.62, 0.47, 0.22], dtype=np.float32)[None, None, :] + b_hi[:, :, None] * 0.35
        canvas = canvas * (1.0 - bolt_m[:, :, None]) + np.clip(b_col, 0.0, 1.0) * bolt_m[:, :, None]

    # Recessed dark mail slot interior (painted clean each frame when flap opens!)
    in_slot = (xx >= SLOT_X0) & (xx <= SLOT_X1) & (yy >= SLOT_Y0) & (yy <= SLOT_Y1)
    canvas[in_slot] = np.array([0.07, 0.08, 0.10], dtype=np.float32)
    return canvas


def draw_brass_flap(frame: np.ndarray, open_amt: float, strain_jitter: float = 0.0):
    """Draw the hinged brass letterbox flap on top of the slot (open_amt in [0, 1]).
    When open_amt > 0, pale early-morning outdoor daylight glows warmly inside the dark slot,
    and the brass flap swings upward around its top hinge at y=SLOT_Y0!
    """
    # ROI strictly around brass letterbox (y = 610..765, x = 392..688)
    RX0, RX1, RY0, RY1 = 392, 688, 610, 765
    ry, rx = np.mgrid[RY0:RY1, RX0:RX1].astype(np.float32)
    patch = frame[RY0:RY1, RX0:RX1]

    # 1. Warm pale morning outdoor daylight visible inside the open mail slot!
    if open_amt > 0.01:
        in_slot = (rx >= SLOT_X0) & (rx <= SLOT_X1) & (ry >= SLOT_Y0) & (ry <= SLOT_Y1)
        # Bright cream-gold outdoor morning sky shining through the slot opening
        slot_light = np.array([0.96, 0.91, 0.78], dtype=np.float32) * (0.20 + 0.75 * open_amt)
        patch[in_slot] = slot_light

    # 2. Hinged brass flap rotating upward on its top edge (SLOT_Y0)
    # Flap height foreshortens with cos(angle) as it swings outward/upward toward camera!
    ang = open_amt * math.radians(66.0) + strain_jitter
    flap_h = max(4.0, (SLOT_Y1 - SLOT_Y0) * math.cos(ang))
    # Slight upward lift of bottom edge as flap opens
    fy0 = SLOT_Y0 - 2.0 * open_amt
    fy1 = fy0 + flap_h

    # Soft shadow cast downward onto door below the lifted flap
    sh_y = np.clip((ry - fy1) / 14.0, 0.0, 1.0) * np.clip(((fy1 + 22.0 * (0.3 + open_amt)) - ry) / 16.0, 0.0, 1.0)
    sh_x = np.clip((rx - (SLOT_X0 - 4)) / 6.0, 0.0, 1.0) * np.clip(((SLOT_X1 + 4) - rx) / 6.0, 0.0, 1.0)
    patch *= (1.0 - (sh_x * sh_y * 0.34)[:, :, None])

    # Brass flap body (catches brighter pale morning light as its face tilts upward!)
    in_f = (rx >= SLOT_X0 - 2) & (rx <= SLOT_X1 + 2) & (ry >= fy0) & (ry <= fy1)
    vy = np.clip((ry - fy0) / max(1.0, flap_h), 0.0, 1.0)
    tilt_sheen = 0.24 * math.sin(ang)
    f_top = np.array([0.74, 0.58, 0.28], dtype=np.float32) + tilt_sheen
    f_bot = np.array([0.52, 0.39, 0.17], dtype=np.float32) + tilt_sheen * 0.7
    f_col = f_top[None, None, :] * (1.0 - vy[:, :, None]) + f_bot[None, None, :] * vy[:, :, None]
    # Crisp specular edge along bottom lip of brass flap
    lip_hi = np.exp(-((ry - (fy1 - 1.5)) / 1.8) ** 2) * in_f
    hinge_sh = np.exp(-((ry - (fy0 + 1.5)) / 1.8) ** 2) * in_f
    f_col = np.clip(f_col + lip_hi[:, :, None] * 0.22 - hinge_sh[:, :, None] * 0.16, 0.0, 1.0)
    patch[in_f] = f_col[in_f]
    frame[RY0:RY1, RX0:RX1] = patch


def prepare_card_sprite(img_path: Path, size: int = 216, border: int = 12) -> Image.Image:
    """Wrap a 330x330 square artwork in a warm cream-white cardstock border with crisp real paper edge."""
    inner = size - 2 * border
    sq = Image.open(img_path).convert("RGB").resize((inner, inner), Image.Resampling.LANCZOS)
    card = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    # Warm archival cardstock paper color
    dr = ImageDraw.Draw(card)
    dr.rectangle([0, 0, size - 1, size - 1], fill=(244, 240, 231, 255))
    card.paste(sq, (border, border))
    # Real paper edge thickness (pale sunlit top/left bevel, subtle warm-grey paper shadow on bottom/right)
    dr.line([(0, 0), (size - 1, 0)], fill=(252, 249, 242, 255), width=2)
    dr.line([(0, 0), (0, size - 1)], fill=(250, 247, 239, 255), width=2)
    dr.line([(0, size - 1), (size - 1, size - 1)], fill=(176, 168, 155, 255), width=2)
    dr.line([(size - 1, 0), (size - 1, size - 1)], fill=(184, 176, 162, 255), width=2)
    # Subtle hair-line inside artwork border
    dr.rectangle([border - 1, border - 1, size - border, size - border], outline=(212, 206, 194, 180), width=1)
    return card


def make_hi_envelope_sprite(w: int = 238, h: int = 158) -> Image.Image:
    """Paint the last little cream paper envelope with handwritten 'hi.' in warm sepia ink."""
    S2 = 2
    ew, eh = w * S2, h * S2
    env = Image.new("RGBA", (ew, eh), (245, 240, 229, 255))
    dr = ImageDraw.Draw(env)
    # Subtle paper edge bevel
    dr.rectangle([0, 0, ew - 1, eh - 1], outline=(182, 172, 156, 255), width=3)
    dr.line([(2, 2), (ew - 3, 2)], fill=(253, 250, 244, 255), width=3)
    # Subtle folded envelope back-seam hint (faint delicate crease)
    dr.line([(8, 8), (ew // 2, int(eh * 0.44)), (ew - 8, 8)], fill=(224, 217, 204, 130), width=2)

    # Hand-draw authentic warm dark-sepia ink handwriting: "hi." using smooth variable-pressure Bézier curves!
    ink = (46, 40, 36, 245)

    def draw_stroke(ctrl_pts, widths):
        # Catmull-Rom / dense polyline interpolation with smooth organic pen pressure
        pts = []
        for i in range(len(ctrl_pts) - 1):
            p0 = ctrl_pts[max(0, i - 1)]
            p1 = ctrl_pts[i]
            p2 = ctrl_pts[i + 1]
            p3 = ctrl_pts[min(len(ctrl_pts) - 1, i + 2)]
            w1, w2 = widths[i], widths[i + 1]
            steps = 18
            for s in range(steps):
                t = s / steps
                t2, t3 = t * t, t * t * t
                x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2*p0[0] - 5*p1[0] + 4*p2[0] - p3[0]) * t2 + (-p0[0] + 3*p1[0] - 3*p2[0] + p3[0]) * t3)
                y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2*p0[1] - 5*p1[1] + 4*p2[1] - p3[1]) * t2 + (-p0[1] + 3*p1[1] - 3*p2[1] + p3[1]) * t3)
                rad = (w1 * (1.0 - t) + w2 * t) * 0.5
                pts.append((x, y, rad))
        for (x, y, r) in pts:
            dr.ellipse([x - r, y - r, x + r, y + r], fill=ink)

    # Center "hi." comfortably inside (ew, eh) = (476, 316)
    # Letter 'h': tall slightly slanted ascender + graceful arch + slight tail flick
    draw_stroke(
        [(182, 86), (176, 138), (168, 224), (174, 178), (200, 146), (222, 152), (224, 198), (232, 222), (244, 214)],
        [7.5, 9.0, 8.5, 6.5, 8.0, 9.0, 8.5, 7.5, 5.5],
    )
    # Letter 'i' stem: warm slight tilt & gentle up-hook
    draw_stroke(
        [(270, 148), (266, 186), (266, 220), (280, 214)],
        [8.0, 9.0, 8.5, 5.5],
    )
    # Dot of 'i' (slightly organic ink dot!)
    dr.ellipse([268 - 6, 114 - 6, 268 + 7, 114 + 6], fill=ink)
    # Period '.'
    dr.ellipse([306 - 6, 214 - 6, 306 + 7, 214 + 6], fill=ink)

    # Add subtle cotton paper grain to envelope
    sm = env.resize((w, h), Image.Resampling.LANCZOS)
    arr = np.asarray(sm, dtype=np.float32) / 255.0
    g = make_paper_grain(w, h, seed=555, strength=0.016)
    arr[:, :, :3] = np.clip(arr[:, :, :3] + g, 0.0, 1.0)
    return Image.fromarray(np.clip(arr * 255.0, 0, 255).astype(np.uint8), mode="RGBA")


def make_cat_paw_sprite() -> Image.Image:
    """Paint a matte-gouache charcoal-black cat's paw reaching gently in from the right edge."""
    S2 = 2
    pw, ph = 420, 170
    im = Image.new("RGBA", (pw * S2, ph * S2), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    # Soft matte-charcoal cat forearm + curved paw extending leftward from right edge
    fur_dark = (34, 38, 46, 255)
    fur_mid = (50, 56, 66, 255)
    fur_rim = (96, 98, 102, 255)

    # Forearm + paw silhouette
    dr.polygon([
        (110*S2, 54*S2), (420*S2, 34*S2), (420*S2, 134*S2), (105*S2, 126*S2),
    ], fill=fur_dark)
    # Soft rounded paw mitten
    dr.ellipse([44*S2, 46*S2, 168*S2, 132*S2], fill=fur_dark)
    # Three gentle rounded toes along front-left curve
    for (tx, ty, rx, ry) in [(48, 66, 26, 18), (38, 90, 28, 19), (54, 112, 26, 18)]:
        dr.ellipse([(tx-rx)*S2, (ty-ry)*S2, (tx+rx)*S2, (ty+ry)*S2], fill=fur_dark)
        dr.ellipse([(tx-rx+5)*S2, (ty-ry+4)*S2, (tx+rx-4)*S2, (ty+ry-4)*S2], fill=fur_mid)
    # Subtle soft fur highlight along top edge catching morning light
    dr.line([(62*S2, 52*S2), (415*S2, 39*S2)], fill=fur_rim, width=5*S2)
    # Subtle dark toe-crease lines
    dr.line([(36*S2, 78*S2), (72*S2, 78*S2)], fill=(22, 25, 30, 220), width=3*S2)
    dr.line([(36*S2, 101*S2), (74*S2, 101*S2)], fill=(22, 25, 30, 220), width=3*S2)

    sm = im.resize((pw, ph), Image.Resampling.LANCZOS)
    arr = np.asarray(sm, dtype=np.float32) / 255.0
    # Add painterly matte fur brush grain
    bt = brush_texture(ph, pw, 8.0, 2.5, seed=777)[:, :, None] * 0.032
    arr[:, :, :3] = np.clip(arr[:, :, :3] + bt, 0.0, 1.0)
    return Image.fromarray(np.clip(arr * 255.0, 0, 255).astype(np.uint8), mode="RGBA")


def composite_card(canvas: np.ndarray, card_pil: Image.Image, cx: float, cy: float,
                   angle_deg: float, scale_x: float = 1.0, scale_y: float = 1.0,
                   glint: float = 0.0, shadow_off: tuple[float, float] = (6.0, 10.0),
                   shadow_alpha: float = 0.34, clip_y_min: int | None = None):
    """Composite a rotated/foreshortened square cardstock print with real paper drop shadow & morning light glint."""
    cw, ch = card_pil.size
    nw = max(8, int(round(cw * scale_x)))
    nh = max(6, int(round(ch * scale_y)))
    sp = card_pil.resize((nw, nh), Image.Resampling.BILINEAR)
    if abs(angle_deg) > 0.2:
        sp = sp.rotate(angle_deg, resample=Image.Resampling.BICUBIC, expand=True)
    arr = np.asarray(sp, dtype=np.float32) / 255.0
    rgb, alpha = arr[:, :, :3], arr[:, :, 3]
    sh, sw = alpha.shape

    # Specular pale-gold morning glint catching the glossy card face as it falls!
    if glint > 0.01:
        gy, gx = np.mgrid[0:sh, 0:sw].astype(np.float32)
        diag = (gx / max(1, sw) + gy / max(1, sh)) - 1.0
        band = np.exp(-((diag - (0.35 - 0.7 * glint)) / 0.38) ** 2) * glint * 0.42
        rgb = np.clip(rgb + band[:, :, None] * np.array([1.0, 0.94, 0.80], dtype=np.float32)[None, None, :], 0.0, 1.0)

    x0 = int(round(cx - sw * 0.5))
    y0 = int(round(cy - sh * 0.5))

    # 1. Soft cast shadow offset beneath card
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

    # 2. Card pixels
    cy0 = max(clip_y_min if clip_y_min is not None else 0, y0)
    cy1 = min(H, y0 + sh)
    cx0 = max(0, x0)
    cx1 = min(W, x0 + sw)
    if cy1 > cy0 and cx1 > cx0:
        pr = rgb[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0]
        pa = alpha[cy0 - y0:cy1 - y0, cx0 - x0:cx1 - x0][:, :, None]
        canvas[cy0:cy1, cx0:cx1] = canvas[cy0:cy1, cx0:cx1] * (1.0 - pa) + pr * pa


def schedule_cards(n_cards: int) -> list[dict]:
    """Compute exact launch times, flight durations, and realistic mound-piling landing spots for ALL n_cards!
    Starts at 1.50s (first card), 2.55s (second card), then accelerates smoothly up to ~11-12/sec,
    piling cleanly from the coir mat over the shoes all the way up to the brass letterbox (y≈732) by 19.8s!
    """
    rng = np.random.default_rng(202612)
    # Build launch times for all N cards:
    # Card 0 at 1.50s, Card 1 at 2.55s, Card 2 at 3.45s, then smooth accelerating curve up to ~19.55s (peak rate <= 12/s!)
    t_launch = [1.50]
    if n_cards > 1:
        t_launch.append(2.55)
    if n_cards > 2:
        t_launch.append(3.45)
    rem = max(0, n_cards - 3)
    if rem > 0:
        # Power curve spacing from t=3.45s -> t=19.55s with min gap >= 0.084s (<= 11.9 cards/sec!)
        u = np.linspace(0.0, 1.0, rem + 1)[1:]
        # Smooth acceleration: slower near 3.45s, fastest ~11.5/s from 13s..19.5s
        curved = 1.0 - (1.0 - u) ** 1.72
        raw_t = 3.45 + curved * (19.55 - 3.45)
        # Enforce strict <= 12/sec cap (gap >= 0.0835s)
        times = list(raw_t)
        for i in range(1, len(times)):
            if times[i] - times[i - 1] < 0.0835:
                times[i] = times[i - 1] + 0.0835
        # Rescale cleanly if pushed past 19.65s
        if times[-1] > 19.65:
            scale = (19.65 - 3.45) / (times[-1] - 3.45)
            times = [3.45 + (tv - 3.45) * scale for tv in times]
        t_launch.extend(times)

    cards = []
    # Mound geometry: grows from wide coir-mat base (y=1680..1520, x=150..930) covering shoes on left,
    # rising steadily layer by layer into a tall triangular/domed paper mountain climbing right up to y=734!
    for i in range(n_cards):
        prog = i / max(1, n_cards - 1)  # 0.0 -> 1.0
        # Target vertical resting height climbs steadily from coir mat (~1660) right up to letterbox lip (~748)!
        # Add natural layer scatter + occasional card sliding down the front/sides of the heap!
        if i == 0:
            # First card lands cleanly near center of coir mat!
            land_x, land_y = 535.0, 1585.0
            land_ang = -7.0
        elif i == 1:
            # Second card lands beside & slightly overlapping first
            land_x, land_y = 445.0, 1625.0
            land_ang = 11.0
        elif i == n_cards - 1:
            # Final regular card wedges right up against the brass letterbox lip so the flap strains against it!
            land_x, land_y = 540.0, 748.0
            land_ang = -5.0
        else:
            # Mound top rises smoothly with prog^1.18 from y=1610 -> y=752
            mound_peak_y = 1610.0 - (prog ** 1.15) * 858.0
            # Most cards build the rising pyramid, while ~28% tumble/slide further down the flanks & cover the shoes!
            if i < 16 and i % 3 == 0:
                # Early cards intentionally spill over & cover the pair of shoes on the left (x=155..345, y=1440..1580)!
                land_x = float(rng.uniform(165.0, 355.0))
                land_y = float(rng.uniform(1435.0, 1610.0))
            else:
                # Triangular mound spread narrows as height climbs toward the letterbox slot!
                h_above_floor = max(0.0, 1650.0 - mound_peak_y)
                max_half_w = max(135.0, 425.0 - h_above_floor * 0.30)
                # Alternate left/right balance with organic randomness so the pile feels weighted & real
                side = -1.0 if (i % 2 == 0) else 1.0
                spread = float(rng.uniform(0.12, 1.0)) * max_half_w * side + float(rng.normal(0.0, 42.0))
                land_x = float(np.clip(540.0 + spread, 125.0, 955.0))
                # Cards farther from center x naturally slide lower down the pile slope!
                slope_drop = abs(land_x - 540.0) * (0.48 + 0.16 * prog)
                land_y = float(np.clip(mound_peak_y + slope_drop + rng.uniform(-22.0, 35.0), 750.0, 1735.0))
            land_ang = float(rng.uniform(-34.0, 34.0))

        # Flight duration shortens naturally as the pile climbs closer to the letterbox!
        fall_dist = max(45.0, land_y - SLOT_CY)
        flight_dur = float(np.clip(0.24 + 0.36 * (fall_dist / 920.0), 0.24, 0.62))
        # Slide-settle duration after first touchdown on the heap
        slide_dur = float(rng.uniform(0.12, 0.22))
        slide_dx = float(np.sign(land_x - 540.0) * rng.uniform(14.0, 36.0)) if i > 1 else 0.0
        slide_dy = float(rng.uniform(14.0, 34.0)) if (i > 1 and land_y < 1660.0) else 0.0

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
            spin_start=float(rng.uniform(-55.0, 55.0)),
            glint_phase=float(rng.uniform(0.25, 0.72)),
            scale=float(rng.uniform(0.94, 1.06)),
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
    lufs = float(i_m[-1])
    tp = float(tp_m[-1]) if tp_m else -99.0
    return lufs, tp


def build_letterbox_audio(cards: list[dict], wav_out: Path) -> tuple[float, float]:
    """Synthesize the complete 30.0s foley + quiet bird + 2 January piano notes track at -20 LUFS, TP < -1.5 dBTP."""
    stereo = np.zeros((N_SAMPLES, 2), dtype=np.float64)
    rng = np.random.default_rng(20261201)

    # 1. Strictly periodic circular-filtered early-morning hallway room tone (zero loop seam click!)
    def periodic_band_pink(seed: int, lo: float, hi: float) -> np.ndarray:
        r = np.random.default_rng(seed)
        freqs = np.fft.rfftfreq(N_SAMPLES, d=1.0 / SR)
        ph = r.uniform(0.0, 2.0 * math.pi, len(freqs))
        # Smooth circular 4th-order bandpass response in frequency domain
        hp = (freqs / lo) ** 4 / (1.0 + (freqs / lo) ** 4)
        lp = 1.0 / (1.0 + (freqs / hi) ** 4)
        pink = np.where(freqs > 0, 1.0 / np.sqrt(np.maximum(freqs, 1.0)), 0.0)
        mag = pink * hp * lp
        x = np.fft.irfft(mag * np.exp(1j * ph), n=N_SAMPLES)
        return x / (np.std(x) + 1e-12)

    room_l = periodic_band_pink(301, 55.0, 900.0) * 0.032
    room_r = periodic_band_pink(302, 55.0, 900.0) * 0.032
    # Faint cool morning street air breathing gently under the door crack
    t_arr = np.arange(N_SAMPLES, dtype=np.float64) / SR
    ang = 2.0 * math.pi * t_arr / DUR
    air = periodic_band_pink(303, 180.0, 1600.0) * (0.010 + 0.003 * np.sin(ang))
    stereo[:, 0] += room_l + air
    stereo[:, 1] += room_r + air * 0.96

    n_cards = len(cards)
    # 2. Per-card brass flap lift/snap (spring getting progressively tired!) + coir/paper landing (no two the same!)
    for idx, c in enumerate(cards):
        fatigue = idx / max(1, n_cards - 1)  # 0.0 fresh snappy brass -> 1.0 tired cushioned spring!
        # A. Brass letterbox flap lift & clack (centered, slight pitch/timbre drift per card)
        f_brass = rng.uniform(1450.0, 1920.0) * (1.0 - 0.14 * fatigue)
        n_b = int(SR * (0.095 + 0.04 * fatigue))
        tb = np.arange(n_b, dtype=np.float64) / SR
        # Metallic brass plate ring (2 inharmonic plate modes + crisp latch clack)
        ring = (
            np.sin(2.0 * math.pi * f_brass * tb) * np.exp(-tb / (0.022 * (1.0 - 0.35 * fatigue)))
            + 0.55 * np.sin(2.0 * math.pi * (f_brass * 1.63) * tb + 0.4) * np.exp(-tb / 0.012)
        ) * 0.45
        clack = bp_filter(rng.normal(0.0, 1.0, n_b), 700.0, 4200.0, order=2) * np.exp(-tb / 0.008) * 0.75
        # Soft spring creak as spring gets tired in the second half!
        if fatigue > 0.45 and idx % 3 == 0:
            creak_f = rng.uniform(420.0, 620.0)
            ring += 0.22 * (fatigue - 0.45) * np.sin(2.0 * math.pi * creak_f * tb * (1.0 + 0.12 * tb)) * np.exp(-tb / 0.045)
        flap_sig = ring + clack
        flap_sig /= (np.max(np.abs(flap_sig)) + 1e-9)
        # Flap lift at t0 (slightly quieter during dense peak burst so it stays natural and never clips!)
        flap_gain = (0.14 - 0.045 * fatigue) * rng.uniform(0.84, 1.14)
        add_mono_panned(stereo, flap_sig, c["t0"], gain=flap_gain, pan=rng.uniform(-0.08, 0.08))

        # Return snap of the brass flap (strong on early cards, slower & muffled as pile climbs!)
        if fatigue < 0.88:
            t_close = c["t0"] + 0.075 + 0.035 * fatigue
            if idx + 1 >= n_cards or (cards[idx + 1]["t0"] - t_close) > 0.03:
                snap = bp_filter(rng.normal(0.0, 1.0, int(SR * 0.055)), 900.0, 3800.0, order=2) * np.exp(-np.arange(int(SR * 0.055)) / (SR * 0.006))
                snap += 0.35 * np.sin(2.0 * math.pi * (f_brass * 0.88) * np.arange(len(snap)) / SR) * np.exp(-np.arange(len(snap)) / (SR * 0.015))
                snap /= (np.max(np.abs(snap)) + 1e-9)
                add_mono_panned(stereo, snap, t_close, gain=0.11 * (1.0 - 0.55 * fatigue), pan=rng.uniform(-0.06, 0.06))

        # B. Paper card landing on coir mat (early cards) OR paper-on-paper slap & slide (panned by landing x!)
        n_l = int(SR * rng.uniform(0.11, 0.19))
        tl = np.arange(n_l, dtype=np.float64) / SR
        if c["is_mat"]:
            # Dry bristly coir mat thump + crisp cardstock slap
            slap = bp_filter(rng.normal(0.0, 1.0, n_l), 280.0, 2600.0, order=2) * np.exp(-tl / rng.uniform(0.011, 0.018))
            bristle = bp_filter(rng.normal(0.0, 1.0, n_l), 1800.0, 5200.0, order=2) * np.exp(-tl / 0.025) * 0.38
            land_sig = slap + bristle
        else:
            # Crisp cardstock paper-on-paper slap + tiny paper slide friction
            f_lo = rng.uniform(420.0, 820.0)
            f_hi = rng.uniform(2600.0, 4800.0)
            slap = bp_filter(rng.normal(0.0, 1.0, n_l), f_lo, f_hi, order=2) * np.exp(-tl / rng.uniform(0.008, 0.015))
            slide_env = np.clip(tl / 0.018, 0.0, 1.0) * np.exp(-tl / rng.uniform(0.035, 0.065))
            slide = bp_filter(rng.normal(0.0, 1.0, n_l), 1200.0, 4200.0, order=2) * slide_env * 0.42
            land_sig = slap + slide
        land_sig /= (np.max(np.abs(land_sig)) + 1e-9)
        land_gain = (0.16 if c["is_mat"] else 0.115) * rng.uniform(0.80, 1.18)
        add_mono_panned(stereo, land_sig, c["t_hit"], gain=land_gain, pan=c["pan"])

    # 3. 19.9s..21.2s: Tired brass flap straining twice against the top of the card pile!
    for t_str in (20.10, 20.82):
        ns = int(SR * 0.24)
        ts = np.arange(ns, dtype=np.float64) / SR
        strain = (
            np.sin(2.0 * math.pi * (380.0 - 55.0 * ts) * ts) * np.exp(-ts / 0.08) * 0.45
            + bp_filter(rng.normal(0.0, 1.0, ns), 650.0, 2200.0, order=2) * np.exp(-ts / 0.03) * 0.65
        )
        strain /= (np.max(np.abs(strain)) + 1e-9)
        add_mono_panned(stereo, strain, t_str, gain=0.11, pan=0.0)

    # 4. 21.4s..22.5s: Real quiet with a delicate morning songbird outside the closed front door!
    for t_b, f_start, f_end, bd in [(21.58, 3150.0, 4050.0, 0.14), (21.78, 3850.0, 3250.0, 0.12), (22.02, 3300.0, 4250.0, 0.17)]:
        nb = int(SR * bd)
        tb = np.arange(nb, dtype=np.float64) / SR
        ub = tb / bd
        freq_b = f_start + (f_end - f_start) * (ub ** 0.8) + 120.0 * np.sin(2.0 * math.pi * 16.0 * tb)
        ph_b = 2.0 * math.pi * np.cumsum(freq_b) / SR
        chirp = np.sin(ph_b) * (np.sin(math.pi * ub) ** 1.2)
        # Muffled softly through the wooden front door (lowpass 3800 Hz + tiny level!)
        chirp = lp_filter(chirp, 3800.0, order=2)
        chirp /= (np.max(np.abs(chirp)) + 1e-9)
        add_mono_panned(stereo, chirp, t_b, gain=0.055, pan=-0.18)

    # 5. 22.55s..24.10s: One last little envelope squeezes through the strained slot, tumbles down the heap, slaps face up!
    # Tight paper squeeze through brass (22.55s..23.02s)
    nsq = int(SR * 0.48)
    tsq = np.arange(nsq, dtype=np.float64) / SR
    sq_sig = bp_filter(rng.normal(0.0, 1.0, nsq), 950.0, 3600.0, order=2) * (np.sin(math.pi * tsq / 0.48) ** 0.8)
    sq_sig /= (np.max(np.abs(sq_sig)) + 1e-9)
    add_mono_panned(stereo, sq_sig, 22.55, gain=0.11, pan=0.0)
    # Soft cascading paper tumble down the card mound (23.08s..23.88s)
    for k, dt_t in enumerate([23.12, 23.36, 23.62]):
        nt = int(SR * 0.12)
        tt = np.arange(nt, dtype=np.float64) / SR
        tmb = bp_filter(rng.normal(0.0, 1.0, nt), 700.0, 3400.0, order=2) * np.exp(-tt / 0.022)
        tmb /= (np.max(np.abs(tmb)) + 1e-9)
        add_mono_panned(stereo, tmb, dt_t, gain=0.08 + 0.02 * k, pan=-0.08 + 0.08 * k)
    # Crisp clean final paper flip/land face up at 23.96s!
    nf = int(SR * 0.14)
    tf = np.arange(nf, dtype=np.float64) / SR
    fin = bp_filter(rng.normal(0.0, 1.0, nf), 380.0, 3200.0, order=2) * np.exp(-tf / 0.015)
    fin /= (np.max(np.abs(fin)) + 1e-9)
    add_mono_panned(stereo, fin, 23.96, gain=0.15, pan=0.0)

    # 6. 27.15s..28.45s: Cat's paw slides card off right + TWO WARM JANUARY PIANO NOTES (D3 & A3)!
    # Soft card sliding gently across paper as paw hooks it (27.65s..28.35s)
    npaw = int(SR * 0.65)
    tpaw = np.arange(npaw, dtype=np.float64) / SR
    paw_s = bp_filter(rng.normal(0.0, 1.0, npaw), 900.0, 3200.0, order=2) * (np.sin(math.pi * tpaw / 0.65) ** 0.9)
    paw_s /= (np.max(np.abs(paw_s)) + 1e-9)
    add_mono_panned(stereo, paw_s, 27.65, gain=0.075, pan=0.45)

    # NO music until the paw: exact two warm felt-piano notes that opened January (D3=146.83 Hz, A3=220.00 Hz)!
    # Finish decaying cleanly before 29.92s so loop point is 100% seamless!
    p1 = synth_felt_piano_note(146.83, dur_s=2.45, vel=0.72)  # D3 at 27.35s -> ends 29.80s
    p2 = synth_felt_piano_note(220.00, dur_s=1.82, vel=0.58)  # A3 at 28.05s -> ends 29.87s
    add_mono_panned(stereo, p1, 27.35, gain=0.22, pan=-0.16)
    add_mono_panned(stereo, p2, 28.05, gain=0.20, pan=0.14)

    # Gentle warm tape soft-limiter & exact -20.00 LUFS calibration with True Peak strictly < -1.5 dBTP!
    stereo -= stereo.mean(axis=0, keepdims=True)

    def write_wav_limited(arr: np.ndarray, drive: float, ceiling: float = 0.72):
        # Smooth tanh soft limiter keeps true peak safely around -2.8 dBTP (< -1.5 dBTP!)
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
        cur_lufs, cur_tp = measure_lufs_and_tp(wav_out)
        if abs(-20.0 - cur_lufs) < 0.08:
            break
        drive *= 10.0 ** ((-20.0 - cur_lufs) / 20.0)

    final_lufs, final_tp = measure_lufs_and_tp(wav_out)
    seam = float(np.max(np.abs(pcm[0].astype(np.float32) - pcm[-1].astype(np.float32))) / 32768.0)
    print(f"LETTERBOX AUDIO: {final_lufs:.2f} LUFS | True Peak {final_tp:.2f} dBTP | Seam Δ {seam:.4f}")
    return final_lufs, final_tp


def render_url_caption(text: str = "pointcast.xyz/hi") -> np.ndarray:
    """Render small quiet warm-cream caption 'pointcast.xyz/hi' using the repo's Jost font (with safe fallback)."""
    font_candidates = [
        REPO / "public" / "printer" / "type" / "jost-500.ttf",
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
        Path("/System/Library/Fonts/Helvetica.ttc"),
    ]
    font = None
    for fp in font_candidates:
        if fp.exists():
            font = ImageFont.truetype(str(fp), 34)
            break
    if font is None:
        font = ImageFont.load_default()

    im = Image.new("RGBA", (W, 120), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    bbox = dr.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = (W - tw) // 2
    ty = (120 - th) // 2
    # Subtle soft floor shadow behind small pale cream text so it reads cleanly over dark wood floorboards
    dr.text((tx + 1, ty + 2), text, font=font, fill=(18, 15, 13, 165))
    dr.text((tx, ty), text, font=font, fill=(244, 238, 226, 235))
    return np.asarray(im, dtype=np.float32) / 255.0


def main():
    parser = argparse.ArgumentParser(description="Render THE LETTERBOX (30s 1080x1920 film for pointcast.xyz/hi)")
    parser.add_argument("--checks-dir", type=Path, default=None, help="Optional directory to save debug check contact sheets")
    args = parser.parse_args()

    squares = discover_squares()
    n_cards = len(squares)
    print(f"THE LETTERBOX: discovered {n_cards} square cards in {SQ_DIR.relative_to(REPO)}")

    # 1. Paint static morning front door & hallway background
    print("Painting morning front door, brass letterbox, coir mat, and shoes...")
    base_bg, floor_beam = paint_door_and_hallway()
    paper_grain = make_paper_grain(W, H, seed=920, strength=0.011)

    # 2. Load & frame all N square cards with white paper borders
    print(f"Framing {n_cards} square cards with cardstock borders...")
    card_sprites = [prepare_card_sprite(p, size=214, border=12) for p in squares]
    hi_env_sprite = make_hi_envelope_sprite(w=246, h=162)
    cat_paw_sprite = make_cat_paw_sprite()
    url_rgba = render_url_caption("pointcast.xyz/hi")

    # 3. Schedule card launches & realistic mound piling physics
    cards = schedule_cards(n_cards)

    # Pick one prominent front-right card that stays live (not baked into settled heap) so the cat's paw takes IT away!
    paw_target_idx = None
    best_score = -1e9
    for c in cards:
        if 0.35 <= c["idx"] / max(1, n_cards) <= 0.85 and 610 <= c["land_x"] <= 840 and 1440 <= c["land_y"] <= 1690:
            sc = c["land_y"] - abs(c["land_x"] - 725.0)
            if sc > best_score:
                best_score = sc
                paw_target_idx = c["idx"]
    if paw_target_idx is None:
        paw_target_idx = max(0, n_cards - 12)
    paw_card = cards[paw_target_idx]

    # Pre-generate subtle floating morning dust motes in the floor sunbeam (strictly periodic over 30s!)
    rng_d = np.random.default_rng(111)
    motes = [(rng_d.uniform(160, 920), rng_d.uniform(1368, 1680), rng_d.uniform(0, 2*math.pi), rng_d.uniform(1.8, 3.2)) for _ in range(18)]

    # 4. Build -20.00 LUFS, True Peak < -1.5 dBTP audio track
    with tempfile.TemporaryDirectory() as td:
        wav_path = Path(td) / "letterbox_audio.wav"
        lufs, tp = build_letterbox_audio(cards, wav_path)

        # 5. Open BT.709 H.264 + AAC muxing ffmpeg writer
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

        # Incremental settled-heap canvas (starts identical to base_bg; cards bake in permanently once settled!)
        settled = base_bg.copy()
        baked = [False] * n_cards
        hero_still = None
        checks = {}

        print(f"Rendering {N_FRAMES} frames of THE LETTERBOX ({W}x{H} @ {FPS}fps)...")
        for fi in range(N_FRAMES):
            t = fi / FPS
            ang = 2.0 * math.pi * t / DUR

            # A. Bake any newly settled cards onto the resting heap canvas (except the cat's paw target card!)
            for c in cards:
                idx = c["idx"]
                if not baked[idx] and idx != paw_target_idx and t >= c["t_settle"]:
                    composite_card(
                        settled, card_sprites[idx], c["land_x"], c["land_y"],
                        c["land_ang"], scale_x=c["scale"], scale_y=c["scale"],
                        glint=0.0, shadow_off=(6.0, 9.0), shadow_alpha=0.33,
                        clip_y_min=SLOT_Y0,
                    )
                    baked[idx] = True

            # B. Start frame from settled heap (or dissolve cleanly back to empty morning base_bg at 28.60..29.75s!)
            loop_clear = smoothstep(28.60, 29.75, t)
            if loop_clear > 0.001:
                frame = settled * (1.0 - loop_clear) + base_bg * loop_clear
            else:
                frame = settled.copy()

            # C. Compute live brass letterbox flap opening angle!
            flap_open = 0.0
            strain_jitter = 0.0
            for c in cards:
                dt_c = t - c["t0"]
                if -0.04 <= dt_c <= 0.24:
                    # Flap swings up cleanly as each card emerges!
                    lift = smoothstep(-0.04, 0.05, dt_c) * (1.0 - smoothstep(0.08, 0.24, dt_c))
                    flap_open = max(flap_open, 0.88 * lift)
            # Once pile climbs all the way to the letterbox (~19.1s..28.6s), the flap can't shut — stays propped open!
            propped = smoothstep(19.05, 19.85, t) * (1.0 - smoothstep(28.55, 29.45, t))
            flap_open = max(flap_open, 0.42 * propped)
            # 19.95s..21.25s: flap strains twice trying to shut against the top of the card pile!
            if 19.95 <= t <= 21.35:
                s1 = math.exp(-((t - 20.22) / 0.16) ** 2)
                s2 = math.exp(-((t - 20.92) / 0.18) ** 2)
                strain = max(s1, s2)
                flap_open = max(0.24, flap_open - 0.16 * strain)
                strain_jitter = 0.06 * strain * math.sin(t * 48.0)
            # 22.45s..23.15s: flap pushes wider as the last little "hi." envelope squeezes through!
            if 22.45 <= t <= 23.25:
                env_push = smoothstep(22.45, 22.72, t) * (1.0 - smoothstep(22.95, 23.25, t))
                flap_open = max(flap_open, 0.42 + 0.50 * env_push)

            # D. Draw the brass flap BEFORE airborne cards emerging from behind it, OR draw flap cleanly over slot top!
            draw_brass_flap(frame, flap_open, strain_jitter=strain_jitter)

            # E. Composite any currently airborne or sliding cards (plus the live paw-target card!)
            if loop_clear < 0.995:
                for c in cards:
                    idx = c["idx"]
                    if baked[idx]:
                        continue
                    if t < c["t0"]:
                        continue

                    if idx == paw_target_idx and t >= c["t_settle"]:
                        # Resting at front-right of heap until cat's paw pulls it smoothly off-screen to the right (27.75s..28.55s)!
                        pull_u = smoothstep(27.72, 28.52, t)
                        if pull_u >= 0.999:
                            continue
                        px = c["land_x"] + 520.0 * (pull_u ** 1.45)
                        py = c["land_y"] - 22.0 * pull_u
                        pang = c["land_ang"] + 16.0 * pull_u
                        composite_card(
                            frame, card_sprites[idx], px, py, pang,
                            scale_x=c["scale"], scale_y=c["scale"],
                            glint=0.18 * math.sin(math.pi * pull_u),
                            shadow_off=(6.0, 9.0), shadow_alpha=0.33 * (1.0 - loop_clear),
                            clip_y_min=SLOT_Y0,
                        )
                        continue

                    # Airborne flight (t0 -> t_hit) or sliding down heap (t_hit -> t_settle)
                    if t < c["t_hit"]:
                        u = (t - c["t0"]) / max(1e-5, c["flight_dur"])
                        # Card slides forward out of horizontal slot (foreshortened scale_y opens up as it tips down!)
                        cx = SLOT_CX * (1.0 - u) + c["hit_x"] * u
                        # Parabolic gravity arc starting right from slot bottom lip
                        cy = (SLOT_Y1 + 2.0) + (c["hit_y"] - (SLOT_Y1 + 2.0)) * (u ** 1.78)
                        ang_c = c["spin_start"] * (1.0 - u) + c["land_ang"] * u
                        sc_y = c["scale"] * (0.18 + 0.82 * smoothstep(0.0, 0.35, u))
                        # Morning sunlight glint catches card face mid-fall!
                        glint = math.exp(-((u - c["glint_phase"]) / 0.22) ** 2) * 0.95
                        # Shadow grows closer as card approaches heap
                        sh_d = 26.0 * (1.0 - u) + 6.0 * u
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
                            shadow_off=(6.0, 9.0), shadow_alpha=0.33,
                            clip_y_min=SLOT_Y0,
                        )

            # Re-draw top lip of brass flap subtly over cards emerging right at y=SLOT_Y0..SLOT_Y1 so they emerge FROM INSIDE the slot!
            if t < 23.25:
                draw_brass_flap(frame, flap_open, strain_jitter=strain_jitter)

            # F. 22.50s..29.75s: One last little "hi." envelope squeezes out, tumbles down the whole heap, turns face up in front!
            if 22.50 <= t <= 29.78:
                env_vis = 1.0 - loop_clear
                if t < 23.02:
                    # Squeezing slowly out of the strained brass letterbox!
                    u = smoothstep(22.50, 23.02, t)
                    ex = SLOT_CX + 6.0 * math.sin(u * math.pi)
                    ey = (SLOT_Y1 + 4.0) + 52.0 * u
                    e_ang = -8.0 * u
                    e_sy = 0.22 + 0.58 * u
                    e_glint = 0.25 * u
                    clip_top = SLOT_Y0 + 6
                elif t < 24.02:
                    # Tumbles & slides down the entire colorful heap to the center-front foreground, flipping face up!
                    u = (t - 23.02) / 1.00
                    ease = u * u * (3.0 - 2.0 * u)
                    ex = SLOT_CX + 46.0 * math.sin(u * math.pi) - 4.0 * ease
                    ey = (SLOT_Y1 + 56.0) + (1662.0 - (SLOT_Y1 + 56.0)) * (u ** 1.35)
                    # Gentle tumble-flip arriving cleanly level (-3 deg) face up!
                    e_ang = -8.0 + 365.0 * ease
                    e_sy = 0.80 + 0.20 * ease
                    e_glint = math.exp(-((u - 0.55) / 0.24) ** 2) * 0.85
                    clip_top = SLOT_Y0
                else:
                    # Resting calmly face up in the front foreground with handwritten "hi." clearly legible!
                    ex, ey, e_ang, e_sy, e_glint, clip_top = 536.0, 1662.0, -2.5, 1.0, 0.0, 0

                if env_vis > 0.01:
                    if env_vis < 0.99:
                        # Softly fade envelope out with the pile at the end of the loop
                        tmp_e = hi_env_sprite.copy()
                        a_ch = tmp_e.getchannel("A").point(lambda p: int(p * env_vis))
                        tmp_e.putalpha(a_ch)
                        sp_use = tmp_e
                    else:
                        sp_use = hi_env_sprite
                    composite_card(
                        frame, sp_use, ex, ey, e_ang,
                        scale_x=1.0, scale_y=e_sy, glint=e_glint,
                        shadow_off=(8.0, 13.0), shadow_alpha=0.40 * env_vis,
                        clip_y_min=clip_top,
                    )

            # G. 26.85s..29.85s (last three seconds): small quiet 'pointcast.xyz/hi' right under the "hi." envelope!
            url_a = smoothstep(26.85, 27.25, t) * (1.0 - smoothstep(29.35, 29.82, t))
            if url_a > 0.005:
                uy0 = 1765
                ua = (url_rgba[:, :, 3] * url_a)[:, :, None]
                frame[uy0:uy0 + 120] = frame[uy0:uy0 + 120] * (1.0 - ua) + url_rgba[:, :, :3] * ua

            # H. 27.00s..28.60s: Painted matte-gouache cat's paw reaches in from the right, hooks a card, and takes it away!
            if 26.98 <= t <= 28.62:
                if t < 27.58:
                    # Reaching gently in from right edge to paw_card!
                    u = smoothstep(26.98, 27.58, t)
                    paw_x = 1280.0 - (1280.0 - (paw_card["land_x"] + 165.0)) * u
                    paw_y = paw_card["land_y"] - 14.0 + 10.0 * math.sin(u * math.pi)
                    paw_ang = 5.0 * (1.0 - u)
                elif t < 27.76:
                    # Brief gentle tap/hook pause on the card!
                    paw_x = paw_card["land_x"] + 165.0
                    paw_y = paw_card["land_y"] - 14.0
                    paw_ang = 0.0
                else:
                    # Pulling card smoothly off-screen to the right!
                    u = smoothstep(27.72, 28.56, t)
                    paw_x = (paw_card["land_x"] + 165.0) + 540.0 * (u ** 1.45)
                    paw_y = paw_card["land_y"] - 14.0 - 22.0 * u
                    paw_ang = -4.0 * u

                composite_card(
                    frame, cat_paw_sprite, paw_x, paw_y, paw_ang,
                    scale_x=1.0, scale_y=1.0, glint=0.0,
                    shadow_off=(8.0, 14.0), shadow_alpha=0.36,
                )

            # I. Subtle early-morning sunbeam breath & drifting golden dust motes near floor crack (periodic over 30s!)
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

            # J. Shared cold-press cotton-paper tooth
            frame = np.clip(frame + paper_grain, 0.0, 1.0)
            u8 = np.clip(np.round(frame * 255.0), 0, 255).astype(np.uint8)
            proc.stdin.write(u8.tobytes())

            # Hero still: pile at its highest straining the brass letterbox + handwritten "hi." envelope face up in front (t=24.80s!)
            if fi == 744:
                hero_still = Image.fromarray(u8)
            if fi in (0, 56, 240, 480, 608, 744, 830, 899):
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
            sh.save(args.checks_dir / f"letterbox_sheet_{s_idx}.jpg", quality=92)

    # Final verification
    v = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate,nb_frames,color_space,color_range,sample_rate",
        "-of", "json", str(OUT_MP4),
    ]))
    vs = [s for s in v["streams"] if s["codec_type"] == "video"][0]
    as_ = [s for s in v["streams"] if s["codec_type"] == "audio"][0]
    dur = float(v["format"]["duration"])
    sz_mb = float(v["format"]["size"]) / 1e6
    mp4_lufs, mp4_tp = measure_lufs_and_tp(OUT_MP4)
    loop_d = float(np.abs(checks[0].astype(np.float32) - checks[899].astype(np.float32)).mean())
    assert vs["width"] == 1080 and vs["height"] == 1920 and int(vs["nb_frames"]) == 900, vs
    assert sz_mb < 24.0 and abs(dur - 30.0) < 0.05, (sz_mb, dur)
    assert -21.0 <= mp4_lufs <= -19.0 and mp4_tp < -1.5, (mp4_lufs, mp4_tp)
    print(
        f"VERIFIED THE LETTERBOX: OK | {n_cards} cards | {sz_mb:.2f} MB (<24MB) | "
        f"1080x1920 30fps 900f {dur:.2f}s bt709/tv | AAC 48kHz {mp4_lufs:.2f} LUFS (TP {mp4_tp:.2f} dBTP) | "
        f"loop_Δ={loop_d:.2f}/255 | letterbox.jpg={OUT_JPG.stat().st_size/1e3:.0f}KB"
    )


if __name__ == "__main__":
    main()
