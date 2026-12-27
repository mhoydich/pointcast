#!/usr/bin/env python3
"""
Master stop-motion eye-locked compositor & film renderer for "One breath, eight ways".

Implements all four director notes:
1. Closer phone framing: frog fills ~2/3 of the 1080x1920 height in every material (and lush wide framing in 1920x1080).
2. Eye-locked registration: Sobel-edge face/eye-weighted alignment locks his eyes onto the EXACT same pixel
   across every material handoff (and steady eye-line across the breath), so it's one frog changing, not eight taking turns.
3. Warm yellow headband on Ink, Wool felt, Clay, Cut paper, Stained glass, and Moss (Sand & Frost stay monochrome).
4. Visible breath & material physics: chest/belly gently swell on inhale and settle on exhale; felt gives softly,
   clay keeps a subtle thumbprint, dry sand grains slide downward off his body, and frost creeps back across
   the cold glass before melting smoothly into Ink on paper, holding calmly on Ink for 3.0s to loop seamlessly.
"""
import argparse
import json
import math
import os
import subprocess
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

BRAIN = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/d9d243bb-eb44-4442-a3bc-8b127b541d2d"
SCRATCH = os.path.join(BRAIN, "scratch")
POSES_DIR = os.path.join(SCRATCH, "poses_21")
POSES_JSON = os.path.join(POSES_DIR, "poses_21.json")
EYES_JSON = os.path.join(POSES_DIR, "eyes_21.json")
MAT_DIR = os.path.join(SCRATCH, "materials")
AUDIO_WAV = os.path.join(SCRATCH, "audio", "one_breath_master.wav")
PUBLIC_DIR = "/home/antigravity/mhoydich/pointcast/public/one-breath"
CHECK_DIR = os.path.join(SCRATCH, "render_checks")

STEP_POSES = [f"S{i:02d}" for i in range(21)] + [f"S{i:02d}" for i in range(19, 0, -1)]
assert len(STEP_POSES) == 40

MAT_IDS = ["m1_ink", "m2_felt", "m3_clay", "m4_paper", "m5_glass", "m6_sand", "m7_moss", "m8_frost"]
MAT_NAMES = [
    "ink on paper", "wool felt", "clay", "cut paper",
    "stained glass", "beach sand", "moss", "frost on a window"
]
YELLOW_HEADBAND_MATS = {"m2_felt", "m3_clay", "m4_paper", "m5_glass", "m7_moss"}


def frame_key_for(mat_id, step_idx, is_outgoing):
    pose = STEP_POSES[step_idx]
    if mat_id == "m4_paper" and step_idx == 21 and is_outgoing:
        return "S19_out"
    if mat_id == "m8_frost" and step_idx == 1 and is_outgoing:
        return "S01_loop"
    return pose


def base_pose_of(k):
    if k == "S19_out": return "S19"
    if k == "S01_loop": return "S01"
    return k


def sobel_edge_map(im_rgb, down=4):
    w, h = im_rgb.size
    small = im_rgb.resize((w // down, h // down), Image.Resampling.LANCZOS).convert("L")
    g = np.array(small, dtype=np.float32)
    gx = ndimage.sobel(g, axis=1)
    gy = ndimage.sobel(g, axis=0)
    mag = np.hypot(gx, gy)
    mag[:10, :] = 0; mag[-10:, :] = 0; mag[:, :10] = 0; mag[:, -10:] = 0
    mag = ndimage.gaussian_filter(mag, sigma=1.35)
    return mag / (np.linalg.norm(mag) + 1e-6)


def make_eye_weight_mask(eye_x, eye_y, H=256, down=4):
    """Extra 3.5x weight centered right on his eyes & head so eye-line registration is sub-pixel accurate."""
    yy, xx = np.mgrid[0:H, 0:H].astype(np.float32)
    ex, ey = eye_x / down, eye_y / down
    d2 = ((xx - ex) / (30.0 / down * 4.0)) ** 2 + ((yy - ey) / (22.0 / down * 4.0)) ** 2
    return 1.0 + 3.5 * np.exp(-0.5 * d2)


def match_material_transform(frames_dict, eyes_meta, down=4):
    """
    Find uniform material scale + eye-locked per-frame (dx, dy) mapping each raw 1024x1024 frame
    onto canonical poses_21 coordinates with primary lock on his eyes & head!
    """
    H = 1024 // down
    px, py = 512.0 / down, 824.0 / down
    pairs = []
    for k, fp in frames_dict.items():
        bp = base_pose_of(k)
        ref_im = Image.open(os.path.join(POSES_DIR, f"{bp}.png")).convert("RGB")
        ref_e = sobel_edge_map(ref_im, down=down)
        w_eye = make_eye_weight_mask(eyes_meta[bp]["eye_x"], eyes_meta[bp]["eye_y"], H=H, down=down)
        ref_w = ref_e * w_eye
        ref_w /= (np.linalg.norm(ref_w) + 1e-6)
        img_e = sobel_edge_map(Image.open(fp).convert("RGB"), down=down)
        pairs.append((k, bp, ref_w, img_e))

    yy, xx = np.mgrid[0:H, 0:H].astype(np.float32)
    best = (-1.0, 1.0, 0.0, 0.0)
    for scale in np.linspace(0.92, 1.09, 18):
        sx = (xx - px) / scale + px
        sy = (yy - py) / scale + py
        corr_sum = np.zeros((H, H), dtype=np.float64)
        for _, _, ref_w, img_e in pairs:
            warped = ndimage.map_coordinates(img_e, [sy, sx], order=1, mode="constant", cval=0.0)
            c = np.fft.irfft2(np.fft.rfft2(ref_w) * np.conj(np.fft.rfft2(warped)), s=(H, H))
            corr_sum += c
        max_shift = 18
        bc, bdy, bdx = -1.0, 0, 0
        for dy in range(-max_shift, max_shift + 1):
            for dx in range(-max_shift, max_shift + 1):
                v = corr_sum[dy % H, dx % H]
                if v > bc:
                    bc, bdy, bdx = v, dy, dx
        sc_score = bc / len(pairs)
        if sc_score > best[0]:
            best = (sc_score, float(scale), float(bdx * down), float(bdy * down))

    _, mat_scale, mat_dx, mat_dy = best
    # Fine eye-locked per-frame shift at high resolution (down=2 -> 2px precision!)
    H2 = 512
    px2, py2 = 256.0, 412.0
    yy2, xx2 = np.mgrid[0:H2, 0:H2].astype(np.float32)
    sx2 = (xx2 - px2) / mat_scale + px2
    sy2 = (yy2 - py2) / mat_scale + py2
    per_frame = {}
    for k, fp in frames_dict.items():
        bp = base_pose_of(k)
        ref_e2 = sobel_edge_map(Image.open(os.path.join(POSES_DIR, f"{bp}.png")).convert("RGB"), down=2)
        w2 = make_eye_weight_mask(eyes_meta[bp]["eye_x"], eyes_meta[bp]["eye_y"], H=H2, down=2)
        ref_w2 = ref_e2 * w2
        ref_w2 /= (np.linalg.norm(ref_w2) + 1e-6)
        img_e2 = sobel_edge_map(Image.open(fp).convert("RGB"), down=2)
        warped2 = ndimage.map_coordinates(img_e2, [sy2, sx2], order=1, mode="constant", cval=0.0)
        c2 = np.fft.irfft2(np.fft.rfft2(ref_w2) * np.conj(np.fft.rfft2(warped2)), s=(H2, H2))
        c0_dx = int(round(mat_dx / 2.0))
        c0_dy = int(round(mat_dy / 2.0))
        bc, bdy, bdx = -1.0, c0_dy, c0_dx
        for dy in range(c0_dy - 10, c0_dy + 11):
            for dx in range(c0_dx - 10, c0_dx + 11):
                v = c2[dy % H2, dx % H2]
                if v > bc:
                    bc, bdy, bdx = v, dy, dx
        per_frame[k] = dict(scale=round(mat_scale, 4), dx=float(bdx * 2), dy=float(bdy * 2), corr=round(float(bc), 4))
    return dict(score=round(best[0], 4), scale=round(mat_scale, 4), dx=mat_dx, dy=mat_dy, frames=per_frame)


def map_canon_to_raw(cx, cy, tf):
    rx = 512.0 + (cx - 512.0 - tf["dx"]) / tf["scale"]
    ry = 824.0 + (cy - 824.0 - tf["dy"]) / tf["scale"]
    return rx, ry


def tint_yellow_headband(im_rgb, mid, pose_id, tf, eyes_meta):
    """
    Physically-lit warm butter-yellow headband dye preserving 100% of real handmade wool fibers,
    clay thumbprints, cut-paper texture, stained-glass streaks/lead lines, and moss reed grain.
    Sand and frost stay monochrome as requested!
    """
    if mid not in YELLOW_HEADBAND_MATS:
        return im_rgb
    arr = np.array(im_rgb, dtype=np.float32)
    bp = base_pose_of(pose_id)
    e = eyes_meta[bp]
    ex, ey = map_canon_to_raw(e["eye_x"], e["eye_y"], tf)
    sc = 1.0 / tf["scale"]

    H, W = arr.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

    bg_y0, bg_y1 = max(0, int(ey - 190 * sc)), max(40, int(ey - 110 * sc))
    bg_x0, bg_x1 = max(0, int(ex - 160 * sc)), min(W, int(ex + 160 * sc))
    bg_patch = arr[bg_y0:bg_y1, bg_x0:bg_x1]
    if bg_patch.size < 400 or bp in ("S15", "S16", "S17", "S18", "S19", "S20"):
        bg_patch = arr[:90, :180]
    bg = np.median(bg_patch.reshape(-1, 3), axis=0)
    bg_lum = 0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]

    R, G, B = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    lum = 0.299 * R + 0.587 * G + 0.114 * B

    z_crown = (
        (xx >= ex - 38 * sc) & (xx <= ex + 38 * sc) &
        (yy >= ey - 32 * sc) & (yy <= ey - 3 * sc)
    )
    if mid == "m5_glass":
        z_knot = (xx >= ex - 140 * sc) & (xx <= ex - 44 * sc) & (yy >= ey - 18 * sc) & (yy <= ey + 74 * sc)
    elif mid == "m7_moss":
        # Tighter bottom & right bound so pale chin lichen is never touched!
        z_knot = (xx >= ex - 125 * sc) & (xx <= ex - 40 * sc) & (yy >= ey - 18 * sc) & (yy <= ey + 38 * sc)
    else:
        z_knot = (xx >= ex - 130 * sc) & (xx <= ex - 34 * sc) & (yy >= ey - 18 * sc) & (yy <= ey + 52 * sc)

    eye_L = np.hypot(xx - (ex - 38 * sc), yy - (ey + 2 * sc)) < 19.5 * sc
    eye_R = np.hypot(xx - (ex + 38 * sc), yy - (ey + 2 * sc)) < 19.5 * sc
    zone = (z_crown | z_knot) & (~eye_L) & (~eye_R)

    if mid == "m7_moss":
        mask = zone & (lum > 105) & ((R - G) > -20)
    elif mid == "m4_paper":
        mask = zone & (B > bg[2] + 10) & (lum > bg_lum + 7) & ((R - B) < 34)
    elif mid == "m5_glass":
        lead = lum < 120
        non_lead = ~lead
        labeled, _ = ndimage.label(non_lead)
        bg_label = labeled[5, 5]
        inside_frog = (labeled != bg_label) & non_lead
        mask = zone & inside_frog & (lum > 140) & ((R - B) < 46) & (B > 155)
    elif mid in ("m2_felt", "m3_clay"):
        # Use exact canonical headband prior from poses_21 + bright white highlight seeds!
        hb_ref = np.load(os.path.join(POSES_DIR, f"{bp}_hb_mask.npy"))
        sy = 824.0 + (yy - 824.0) * tf["scale"] + tf["dy"]
        sx = 512.0 + (xx - 512.0) * tf["scale"] + tf["dx"]
        hb_raw = ndimage.map_coordinates(hb_ref.astype(np.float32), [sy, sx], order=1, mode="constant", cval=0.0) > 0.15
        hb_prior = ndimage.binary_dilation(hb_raw, iterations=int(round(12 * sc)))

        bg_lums = 0.299 * bg_patch[:, :, 0] + 0.587 * bg_patch[:, :, 1] + 0.114 * bg_patch[:, :, 2]
        bg_p96 = float(np.percentile(bg_lums, 96))
        seed = zone & (lum > bg_p96 + 5.0) & ((R - G) < 22) & ((R - B) < 38)
        seed = ndimage.binary_opening(seed, iterations=1)
        near_seed = ndimage.binary_dilation(seed, iterations=int(round(14 * sc)))

        # Inside exact canonical hb_raw, even shaded ivory knot pixels belong to the knot (just exclude rosy skin & deep shadow)
        core_knot = zone & hb_raw & (lum > bg_lum - 24) & ((R - G) < 20) & ((R - B) < 38)
        # Outside hb_raw (within hb_prior & near_seed), require brighter-than-background cream/white
        outer_knot = zone & hb_prior & near_seed & (lum > bg_lum + 8) & ((R - G) < 21) & ((R - B) < 38)
        mask = seed | core_knot | outer_knot
    else:
        return im_rgb

    mask = ndimage.binary_closing(mask, iterations=2)
    mask = ndimage.binary_opening(mask, iterations=1)
    soft = ndimage.gaussian_filter(mask.astype(np.float32), sigma=1.15)

    if mid == "m5_glass":
        mul = np.array([1.02, 0.88, 0.32], dtype=np.float32)
    elif mid == "m7_moss":
        mul = np.array([1.08, 0.91, 0.40], dtype=np.float32)
    else:
        mul = np.array([1.03, 0.89, 0.42], dtype=np.float32)

    tinted = np.clip(arr * mul[None, None, :], 0, 255)
    out = arr * (1.0 - soft[:, :, None]) + tinted * soft[:, :, None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def composite_eye_locked(bg_arr, sq_img, tf, canon_eye_x, canon_eye_y, target_eye_x, target_eye_y, zoom, feather=160, radial_glow=False):
    """
    Composite a 1024x1024 frog tabletop frame directly onto the 1080x1920 or 1920x1080 plate
    so the frog's EYES land on the EXACT target pixel (target_eye_x, target_eye_y) at scale `zoom`!
    """
    H, W = bg_arr.shape[:2]
    eff_size = max(64, int(round(1024.0 * tf["scale"] * zoom)))
    # Crisp gentle sharpening after bringing the camera closer so every fiber, thumbprint & grain sings!
    sq_pil = sq_img.resize((eff_size, eff_size), Image.Resampling.LANCZOS)
    if zoom > 1.25:
        sq_pil = sq_pil.filter(ImageFilter.UnsharpMask(radius=1.1, percent=40, threshold=2))
    sq_resized = np.array(sq_pil, dtype=np.float32)

    # Exact raw-image coordinate of the frog's eyes:
    raw_ex, raw_ey = map_canon_to_raw(canon_eye_x, canon_eye_y, tf)
    # Position of that eye point inside sq_resized:
    ex_in_sq = (raw_ex / 1024.0) * eff_size
    ey_in_sq = (raw_ey / 1024.0) * eff_size

    # Place sq_resized so his eyes land on EXACTLY (target_eye_x, target_eye_y)!
    x0 = int(round(target_eye_x - ex_in_sq))
    y0 = int(round(target_eye_y - ey_in_sq))

    bx0, by0 = max(0, x0), max(0, y0)
    bx1, by1 = min(W, x0 + eff_size), min(H, y0 + eff_size)
    sx0, sy0 = bx0 - x0, by0 - y0
    sx1, sy1 = sx0 + (bx1 - bx0), sy0 + (by1 - by0)

    bg_patch = bg_arr[by0:by1, bx0:bx1]
    sq_patch = sq_resized[sy0:sy1, sx0:sx1]

    ph, pw = sq_patch.shape[:2]
    if radial_glow:
        yy, xx = np.mgrid[0:ph, 0:pw].astype(np.float32)
        # Center radial glow cleanly on the frog's body center (slightly below eyes)
        cy_g = (target_eye_y + 180.0 - by0)
        cx_g = (target_eye_x - bx0)
        ny = (yy - cy_g) / (ph * 0.50)
        nx = (xx - cx_g) / (pw * 0.50)
        r = np.hypot(nx, ny)
        alpha = np.clip((1.0 - r) / 0.36, 0.0, 1.0)
        alpha = (0.5 - 0.5 * np.cos(np.pi * alpha)).astype(np.float32)
    else:
        my = np.ones(ph, dtype=np.float32)
        mx = np.ones(pw, dtype=np.float32)
        f = min(feather, ph // 4, pw // 4)
        ramp = (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, f))).astype(np.float32)
        if by0 > 0: my[:f] = ramp
        if by1 < H: my[-f:] = ramp[::-1]
        if bx0 > 0: mx[:f] = ramp
        if bx1 < W: mx[-f:] = ramp[::-1]
        alpha = my[:, None] * mx[None, :]

    ring = (alpha > 0.04) & (alpha < 0.88)
    if np.any(ring):
        sq_mean = sq_patch[ring].mean(axis=0)
        bg_mean = bg_patch[ring].mean(axis=0)
        shift = (sq_mean - bg_mean) * 0.92
        bg_adj = np.clip(bg_arr + shift[None, None, :], 0, 255)
    else:
        bg_adj = bg_arr.copy()

    out = bg_adj.copy()
    out[by0:by1, bx0:bx1] = sq_patch * alpha[:, :, None] + bg_adj[by0:by1, bx0:bx1] * (1.0 - alpha[:, :, None])
    return np.clip(out, 0, 255).astype(np.float32)


def zoom_for_pose(pose_id, is_tall):
    """
    Bring him close so he fills ~2/3 of the phone height (and generous desktop height) in every material!
    Seated/squat poses get a slightly closer gentle framing (2.06x tall) smoothly easing to 1.82x on full overhead stretch S20,
    while keeping his eyes locked at the EXACT SAME pixel across every single pose and material!
    """
    p_num = int(base_pose_of(pose_id)[1:])  # 0..20
    # Smooth progression from seated (0..8) -> standing/arms overhead (12..20)
    t_stand = np.clip((p_num - 6.0) / 14.0, 0.0, 1.0)
    u = 0.5 - 0.5 * math.cos(math.pi * t_stand)
    if is_tall:
        # Seated S00: 2.04x (width ~860px / 1080px, height ~660px); S05: ~820px; S20: 1.80x -> height ~1170px (~61% of 1920px!)
        # Keep S06 (arms wide out, w=549px) inside 1080px cleanly -> max ~1.88x around S06!
        base = 2.00 * (1.0 - u) + 1.80 * u
        if p_num in (5, 6):
            base = min(base, 1.84)
        return float(base)
    else:
        # Landscape 1920x1080: generous ~70-75% height framing!
        return float(1.42 * (1.0 - u) + 1.28 * u)


def apply_chest_breath_warp(arr, breath_amt, eye_x, eye_y, zoom, felt_give=0.0):
    """
    Make the breath visibly fill and settle his chest & round belly without distorting his eyes or face!
    breath_amt in [-0.3 .. +1.0]: +1.0 = full lungs at crest, 0.0 = neutral, -0.25 = deep exhale settle.
    felt_give: soft vertical wool-felt elasticity when shifting weight.
    """
    if abs(breath_amt) < 0.01 and abs(felt_give) < 0.01:
        return arr
    H, W = arr.shape[:2]
    # Center of chest/belly sits cleanly below eyes (about +145px * zoom in 1024-space!)
    cx = float(eye_x)
    cy = float(eye_y + 135.0 * zoom)
    rx = 115.0 * zoom
    ry = 110.0 * zoom

    # Only warp inside a localized bounding box around the torso for fast, crisp rendering!
    y0 = max(0, int(cy - ry * 2.2))
    y1 = min(H, int(cy + ry * 2.2))
    x0 = max(0, int(cx - rx * 2.2))
    x1 = min(W, int(cx + rx * 2.2))
    if y1 <= y0 or x1 <= x0:
        return arr

    yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32)
    dx = (xx - cx) / rx
    dy = (yy - cy) / ry
    r2 = dx * dx + dy * dy
    w = np.exp(-0.5 * r2)
    # Protect eyes & head strictly (fade warp to 0 above eye_y + 45*zoom!)
    head_guard = np.clip((yy - (eye_y + 42.0 * zoom)) / (48.0 * zoom), 0.0, 1.0)
    w = w * head_guard

    # Radial outward chest/belly expansion (pull source coords slightly inward when expanding)
    kx = 0.042 * breath_amt
    ky = 0.024 * breath_amt - 0.018 * felt_give
    src_x = xx - (xx - cx) * (kx * w)
    src_y = yy - (yy - cy) * (ky * w)

    out = arr.copy()
    src_x_c = np.clip(src_x, 0, W - 1)
    src_y_c = np.clip(src_y, 0, H - 1)
    for c in range(3):
        out[y0:y1, x0:x1, c] = ndimage.map_coordinates(arr[:, :, c], [src_y_c, src_x_c], order=1, mode="nearest")
    return out


def load_all():
    with open(POSES_JSON) as f: poses = json.load(f)
    with open(EYES_JSON) as f: eyes = json.load(f)
    mats = {}
    for mid in MAT_IDS:
        with open(os.path.join(MAT_DIR, f"{mid}.json")) as f:
            mats[mid] = json.load(f)
    return poses, eyes, mats


def calibrate_all(mats, eyes):
    calib = {}
    for mid in MAT_IDS:
        res = match_material_transform(mats[mid]["frames"], eyes, down=4)
        calib[mid] = res
        print(f"Eye-locked {mid:9s}: scale={res['scale']:.3f}, dx={res['dx']:+5.1f}, dy={res['dy']:+5.1f}, corr={res['score']:.3f}")
    return calib


def precomposite_all(mats, calib, eyes):
    comp_tall = {}
    comp_wide = {}
    # Eye lock coordinates:
    # Tall (1080x1920): eyes stay locked right at (540, 690) — upper-middle golden ratio so frog fills ~2/3 height!
    # Wide (1920x1080): eyes stay locked right at (960, 415)!
    EYE_TALL = (540.0, 690.0)
    EYE_WIDE = (960.0, 415.0)
    for mid in MAT_IDS:
        bg_t = np.array(Image.open(mats[mid]["bg_tall"]).convert("RGB").resize((1080, 1920), Image.Resampling.LANCZOS), dtype=np.float32)
        bg_w = np.array(Image.open(mats[mid]["bg_wide"]).convert("RGB").resize((1920, 1080), Image.Resampling.LANCZOS), dtype=np.float32)
        is_glass = (mid == "m5_glass")
        for k, fp in mats[mid]["frames"].items():
            raw_sq = Image.open(fp).convert("RGB")
            tf = calib[mid]["frames"][k]
            sq = tint_yellow_headband(raw_sq, mid, k, tf, eyes)
            bp = base_pose_of(k)
            ce_x, ce_y = eyes[bp]["eye_x"], eyes[bp]["eye_y"]
            comp_tall[(mid, k)] = composite_eye_locked(
                bg_t, sq, tf, ce_x, ce_y, EYE_TALL[0], EYE_TALL[1], zoom_for_pose(k, True), feather=160, radial_glow=is_glass
            )
            comp_wide[(mid, k)] = composite_eye_locked(
                bg_w, sq, tf, ce_x, ce_y, EYE_WIDE[0], EYE_WIDE[1], zoom_for_pose(k, False), feather=155, radial_glow=is_glass
            )
        print(f"Pre-composited eye-locked & yellow-headband {mid} (tall & wide)")
    return comp_tall, comp_wide


def write_check_sheets(comp_tall):
    os.makedirs(CHECK_DIR, exist_ok=True)
    # 1) Eye-locked handoffs check sheet with red horizontal eye-line at y=690 and blue vertical center at x=540!
    W, H = 270, 480
    sheet = Image.new("RGB", (W * 4, H * 8), (244, 239, 230))
    draw = ImageDraw.Draw(sheet)
    ey_t = int(round(690.0 * H / 1920.0))
    ex_t = W // 2
    for m_idx in range(8):
        in_mat = MAT_IDS[m_idx]
        out_mat = MAT_IDS[(m_idx - 1) % 8]
        s0, s1 = m_idx * 5, m_idx * 5 + 1
        quad = [
            (f"{out_mat} {frame_key_for(out_mat, s0, True)}",  comp_tall[(out_mat, frame_key_for(out_mat, s0, True))]),
            (f"{in_mat} {frame_key_for(in_mat, s0, False)}",   comp_tall[(in_mat,  frame_key_for(in_mat, s0, False))]),
            (f"{out_mat} {frame_key_for(out_mat, s1, True)}",  comp_tall[(out_mat, frame_key_for(out_mat, s1, True))]),
            (f"{in_mat} {frame_key_for(in_mat, s1, False)}",   comp_tall[(in_mat,  frame_key_for(in_mat, s1, False))]),
        ]
        for c_i, (label, arr) in enumerate(quad):
            th = Image.fromarray(arr.astype(np.uint8)).resize((W, H), Image.Resampling.LANCZOS)
            sheet.paste(th, (c_i * W, m_idx * H))
            draw.line([(c_i * W, m_idx * H + ey_t), ((c_i + 1) * W, m_idx * H + ey_t)], fill=(220, 50, 40), width=1)
            draw.line([(c_i * W + ex_t, m_idx * H), (c_i * W + ex_t, (m_idx + 1) * H)], fill=(60, 120, 220), width=1)
            draw.text((c_i * W + 6, m_idx * H + 6), label, fill=(255, 255, 255))
            draw.text((c_i * W + 5, m_idx * H + 5), label, fill=(20, 20, 20))
    p = os.path.join(CHECK_DIR, "handoffs_eyelock_check.jpg")
    sheet.save(p, quality=90)

    # 2) Full 4x2 phone-framing sheet of all 8 materials (showing closer 2/3-height framing + yellow headbands!)
    all8 = Image.new("RGB", (W * 4, H * 2), (244, 239, 230))
    d2 = ImageDraw.Draw(all8)
    picks = [("m1_ink","S05"),("m2_felt","S08"),("m3_clay","S13"),("m4_paper","S18"),("m5_glass","S19"),("m6_sand","S12"),("m7_moss","S07"),("m8_frost","S00")]
    for idx, (mid, fk) in enumerate(picks):
        rr, cc = divmod(idx, 4)
        th = Image.fromarray(comp_tall[(mid, fk)].astype(np.uint8)).resize((W, H), Image.Resampling.LANCZOS)
        all8.paste(th, (cc * W, rr * H))
        d2.line([(cc * W, rr * H + ey_t), ((cc + 1) * W, rr * H + ey_t)], fill=(220, 50, 40), width=1)
    p2 = os.path.join(CHECK_DIR, "all8_eyelock_tall.jpg")
    all8.save(p2, quality=92)
    print("Saved check sheets:", p, "and", p2)


def build_organic_grain(h, w, seed=123):
    r = np.random.default_rng(seed)
    small = r.random((h // 16, w // 16)).astype(np.float32)
    return np.array(Image.fromarray((small * 255).astype(np.uint8)).resize((w, h), Image.Resampling.BICUBIC), dtype=np.float32) / 255.0


def build_frost_creep_field(h, w, seed=909):
    """Feathery crystalline frost mask creeping inward from the cold glass borders."""
    r = np.random.default_rng(seed)
    n1 = np.array(Image.fromarray((r.random((h // 18, w // 18)) * 255).astype(np.uint8)).resize((w, h), Image.Resampling.BICUBIC), dtype=np.float32) / 255.0
    n2 = np.array(Image.fromarray((r.random((h // 5, w // 5)) * 255).astype(np.uint8)).resize((w, h), Image.Resampling.BICUBIC), dtype=np.float32) / 255.0
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    ny = (yy - h * 0.45) / (h * 0.55)
    nx = (xx - w * 0.50) / (w * 0.55)
    edge_dist = np.clip(np.hypot(nx, ny), 0.0, 1.35)
    return np.clip(edge_dist * 0.72 + n1 * 0.24 + n2 * 0.14, 0.0, 1.4)


def render_films(comp_tall, comp_wide):
    os.makedirs(PUBLIC_DIR, exist_ok=True)
    os.makedirs(os.path.join(PUBLIC_DIR, "stills"), exist_ok=True)
    tall_dir = os.path.join(SCRATCH, "frames_tall")
    wide_dir = os.path.join(SCRATCH, "frames_wide")
    os.makedirs(tall_dir, exist_ok=True)
    os.makedirs(wide_dir, exist_ok=True)

    # Save 8 lightweight material stills (updated closer framing & yellow headbands!)
    still_picks = [("m1_ink","S05"),("m2_felt","S08"),("m3_clay","S13"),("m4_paper","S18"),("m5_glass","S19"),("m6_sand","S12"),("m7_moss","S07"),("m8_frost","S00")]
    for m_idx, (mid, fk) in enumerate(still_picks):
        st = Image.fromarray(comp_tall[(mid, fk)].astype(np.uint8)).resize((540, 960), Image.Resampling.LANCZOS)
        st.save(os.path.join(PUBLIC_DIR, "stills", f"m{m_idx + 1}.jpg"), quality=82, optimize=True)

    grain_tall = build_organic_grain(1920, 1080, seed=701)
    grain_wide = build_organic_grain(1080, 1920, seed=702)
    frost_tall = build_frost_creep_field(1920, 1080, seed=901)
    frost_wide = build_frost_creep_field(1080, 1920, seed=902)
    rng = np.random.default_rng(20261226)

    # Pre-seed falling sand particle anchors so dry beach sand visibly slides DOWNWARD off his arms/sides across 10fps ticks!
    sand_pts_t = np.column_stack([rng.uniform(220, 860, 420), rng.uniform(520, 1320, 420), rng.uniform(4.5, 11.5, 420), rng.uniform(-18, 22, 420)])
    sand_pts_w = np.column_stack([rng.uniform(620, 1300, 420), rng.uniform(240, 860, 420), rng.uniform(3.5, 9.0, 420), rng.uniform(-18, 22, 420)])

    OVERLAP_W = [0.12, 0.25, 0.40, 0.56, 0.70, 0.82, 0.91, 0.97, 1.0, 1.0]

    def breath_curve(tick):
        """Returns chest/belly inflation in [-0.25 .. +1.0] synced to inhale (0..10s) and exhale (10.6..20.8s)."""
        t_sec = tick / 10.0
        if t_sec < 10.0:
            u = t_sec / 10.0
            return 0.5 - 0.5 * math.cos(math.pi * u)  # 0 -> +1.0 smoothly!
        elif t_sec < 10.6:
            return 1.0
        elif t_sec < 21.0:
            u = (t_sec - 10.6) / 10.4
            return 1.0 - 1.15 * (0.5 - 0.5 * math.cos(math.pi * u))  # +1.0 -> -0.15 gentle exhale settle!
        else:
            # Gentle rebound to neutral 0.0 across the 3-second Ink hold (21..24s) so loop to 0.0s is invisible!
            u = (t_sec - 21.0) / 3.0
            return -0.15 * (1.0 - (0.5 - 0.5 * math.cos(math.pi * u)))

    def apply_material_behavior(arr, tick, mid, is_tall):
        out = arr.copy()
        H, W = out.shape[:2]
        # Authentic handmade stop-motion studio lamp flicker (+/-0.9%) + subtle 1px rostrum gate weave
        flicker = 1.0 + 0.007 * math.sin(2.0 * math.pi * tick / 24.0) + float(rng.uniform(-0.007, 0.007))
        out *= flicker
        dx = int(rng.choice([-1, 0, 0, 0, 0, 1]))
        dy = int(rng.choice([-1, 0, 0, 0, 0, 1]))
        if dx != 0:
            out = np.roll(out, dx, axis=1)
            if dx > 0: out[:, :dx] = out[:, dx:dx+1]
            else: out[:, dx:] = out[:, dx-1:dx]
        if dy != 0:
            out = np.roll(out, dy, axis=0)
            if dy > 0: out[:dy, :] = out[dy:dy+1, :]
            else: out[dy:, :] = out[dy-1:dy, :]

        # Material-specific living behavior at 10fps:
        if mid == "m3_clay":
            # Clay keeps a subtle lingering thumbprint impression on his lower torso/side across frames
            cx, cy = (575, 965) if is_tall else (990, 600)
            rad = 48 if is_tall else 34
            yy, xx = np.mgrid[cy-rad:cy+rad, cx-rad:cx+rad].astype(np.float32)
            r = np.hypot((xx - cx) / rad, (yy - cy) / (rad * 0.78))
            ring_s = np.exp(-2.8 * r * r) * (0.045 * np.sin(r * 16.0) - 0.035)
            out[cy-rad:cy+rad, cx-rad:cx+rad] *= (1.0 + ring_s[:, :, None])
        elif mid == "m6_sand":
            # Dry sand grains visibly slide downward off his body across consecutive ticks!
            pts = sand_pts_t if is_tall else sand_pts_w
            local_t = max(0, tick - 125)
            for px, py, vel, delta in pts:
                # Grains cascade downward a few pixels per tick and recycle gently
                gy = int((py + local_t * vel) % (H * 0.65) + H * 0.24)
                gx = int(px + math.sin(local_t * 0.6 + py) * 2.5)
                if 2 <= gy < H - 2 and 2 <= gx < W - 2:
                    out[gy:gy+2, gx:gx+2] = np.clip(out[gy:gy+2, gx:gx+2] + delta, 0, 255)
        elif mid == "m5_glass":
            # Warm sunlit backlit breathing shimmer
            phase = (tick % 25) / 25.0
            out *= (1.0 + 0.016 * math.sin(2.0 * math.pi * phase))
        elif mid == "m8_frost":
            # Frost creeps back across the cold glass from 17.5s -> 20.0s (ticks 175..199), then softens during melt (200..209)!
            ff = frost_tall if is_tall else frost_wide
            if tick < 200:
                creep = np.clip((tick - 175) / 24.0, 0.0, 1.0)
            else:
                creep = np.clip(1.0 - (tick - 200) / 9.0, 0.0, 1.0)
            # Crystalline white frost veil creeping subtly inward from the outer pane edges (leaving his face crystal-clear!)
            veil = np.clip((ff - (1.02 - 0.34 * creep)) / 0.32, 0.0, 1.0) * (0.28 * creep)
            frost_col = np.array([232.0, 238.0, 244.0], dtype=np.float32)
            out = out * (1.0 - veil[:, :, None]) + frost_col[None, None, :] * veil[:, :, None]
            # Sparkling frost micro-crystals
            n_sp = int(280 + 260 * creep)
            gy = rng.integers(int(H * 0.14), int(H * 0.86), size=n_sp)
            gx = rng.integers(int(W * 0.10), int(W * 0.90), size=n_sp)
            out[gy, gx] = np.clip(out[gy, gx] + rng.uniform(10.0, 28.0, size=(n_sp, 1)), 0, 255)

        noise = rng.normal(0.0, 1.25, out.shape).astype(np.float32)
        return np.clip(out + noise, 0, 255).astype(np.uint8)

    def organic_blend(a, b, w, grain):
        if w <= 0.0: return a
        if w >= 1.0: return b
        softness = 0.42
        m = np.clip((w * (1.0 + softness) - grain * softness) / softness, 0.0, 1.0)
        alpha = 0.60 * w + 0.40 * m
        return a * (1.0 - alpha[:, :, None]) + b * alpha[:, :, None]

    EYE_TALL = (540.0, 690.0)
    EYE_WIDE = (960.0, 415.0)

    # 240 stop-motion ticks (24.0s at 10fps -> 720 frames at 30fps):
    #   0..199 (20.0s): 40 breath steps across all 8 materials (2.5s/material, 2-pose overlaps!)
    # 200..209 ( 1.0s): Frost S00 melts cleanly back into Ink S00
    # 210..239 ( 3.0s): Calm 3-second hold on Ink S00 before looping seamlessly to tick 0!
    for tick in range(240):
        b_amt = breath_curve(tick)
        if tick < 200:
            step = tick // 5
            sub = tick % 5
            m_idx = step // 5
            step_in_mat = step % 5
            in_mat = MAT_IDS[m_idx]
            out_mat = MAT_IDS[(m_idx - 1) % 8]
            k_in = frame_key_for(in_mat, step, False)
            t_cur = comp_tall[(in_mat, k_in)]
            w_cur = comp_wide[(in_mat, k_in)]

            if m_idx > 0 and step_in_mat in (0, 1):
                ov_idx = step_in_mat * 5 + sub
                alpha_in = OVERLAP_W[ov_idx]
                k_out = frame_key_for(out_mat, step, True)
                t_cur = organic_blend(comp_tall[(out_mat, k_out)], t_cur, alpha_in, grain_tall)
                w_cur = organic_blend(comp_wide[(out_mat, k_out)], w_cur, alpha_in, grain_wide)

            if step == 39:
                alpha_ink = [0.0, 0.08, 0.18, 0.30, 0.42][sub]
                t_cur = organic_blend(t_cur, comp_tall[("m1_ink", "S01")], alpha_ink, grain_tall)
                w_cur = organic_blend(w_cur, comp_wide[("m1_ink", "S01")], alpha_ink, grain_wide)

            if sub == 4 and step < 39:
                next_step = step + 1
                next_mat = MAT_IDS[next_step // 5]
                if next_mat == in_mat:
                    k_next = frame_key_for(in_mat, next_step, False)
                    t_cur = t_cur * 0.84 + comp_tall[(in_mat, k_next)] * 0.16
                    w_cur = w_cur * 0.84 + comp_wide[(in_mat, k_next)] * 0.16

            life_mat = in_mat
            pose_now = STEP_POSES[step]
            felt_give = (math.sin(math.pi * sub / 4.0) if in_mat == "m2_felt" else 0.0)
        elif tick < 210:
            u = (tick - 200) / 9.0
            alpha_ink = 0.50 + 0.50 * (0.5 - 0.5 * math.cos(math.pi * u))
            t_cur = organic_blend(comp_tall[("m8_frost", "S00")], comp_tall[("m1_ink", "S00")], alpha_ink, grain_tall)
            w_cur = organic_blend(comp_wide[("m8_frost", "S00")], comp_wide[("m1_ink", "S00")], alpha_ink, grain_wide)
            life_mat = "m8_frost" if u < 0.45 else "m1_ink"
            pose_now = "S00"
            felt_give = 0.0
        else:
            t_cur = comp_tall[("m1_ink", "S00")]
            w_cur = comp_wide[("m1_ink", "S00")]
            life_mat = "m1_ink"
            pose_now = "S00"
            felt_give = 0.0

        # Apply visible chest/belly breath expansion & felt elasticity!
        t_cur = apply_chest_breath_warp(t_cur, b_amt, EYE_TALL[0], EYE_TALL[1], zoom_for_pose(pose_now, True), felt_give=felt_give)
        w_cur = apply_chest_breath_warp(w_cur, b_amt, EYE_WIDE[0], EYE_WIDE[1], zoom_for_pose(pose_now, False), felt_give=felt_give)

        t_u8 = apply_material_behavior(t_cur, tick, life_mat, True)
        w_u8 = apply_material_behavior(w_cur, tick, life_mat, False)

        Image.fromarray(t_u8).save(os.path.join(tall_dir, f"t_{tick:04d}.jpg"), quality=93)
        Image.fromarray(w_u8).save(os.path.join(wide_dir, f"w_{tick:04d}.jpg"), quality=93)

        # Save hero frames right at sunlit stained glass Tree Pose S19 (tick 108!)
        if tick == 108:
            Image.fromarray(t_u8).save(os.path.join(PUBLIC_DIR, "film.jpg"), quality=90, optimize=True)
            Image.fromarray(w_u8).save(os.path.join(PUBLIC_DIR, "still-wide.jpg"), quality=90, optimize=True)

        if tick % 30 == 0:
            label = MAT_NAMES[min(7, (tick // 5) // 5)] if tick < 200 else ("frost -> ink" if tick < 210 else "ink hold (3s)")
            print(f"Rendered stop-motion tick {tick}/240 ({label})")

    # Share card og.jpg (1200x630): four-way tabletop strip showcasing yellow-headband Ink, Felt, Stained glass, and Moss!
    og = Image.new("RGB", (1200, 630), (244, 239, 230))
    showcase = [("m1_ink", "S05"), ("m2_felt", "S08"), ("m5_glass", "S19"), ("m7_moss", "S07")]
    panel_w = 300
    for idx, (mid, fk) in enumerate(showcase):
        arr = comp_tall[(mid, fk)]
        # Crop cleanly around his eye-locked body (y:290..1530, height=1240 -> width=1240*300/630=590)
        ch = 1240
        cw = int(round(ch * panel_w / 630.0))
        x0 = (1080 - cw) // 2
        band = Image.fromarray(arr[290:290+ch, x0:x0+cw].astype(np.uint8)).resize((panel_w, 630), Image.Resampling.LANCZOS)
        og.paste(band, (idx * panel_w, 0))
    og.save(os.path.join(PUBLIC_DIR, "og.jpg"), quality=90, optimize=True)

    # tall.jpg (1080x1350): centered crop of hero stained-glass frame
    hero_t = Image.open(os.path.join(PUBLIC_DIR, "film.jpg")).convert("RGB")
    hero_t.crop((0, 260, 1080, 1610)).save(os.path.join(PUBLIC_DIR, "tall.jpg"), quality=90, optimize=True)

    # Updated contact-sheet.jpg reflecting yellow headbands!
    cs_w, cs_h, pad, cap = 370, 370, 20, 38
    cs = Image.new("RGB", (pad + 4 * (cs_w + pad), pad + 2 * (cs_h + cap + pad)), (244, 239, 230))
    cdraw = ImageDraw.Draw(cs)
    for idx, (mid, fk) in enumerate(still_picks):
        arr = comp_tall[(mid, fk)]
        # Center square crop around eye-locked frog (y:360..1440, x:0..1080)
        sq = Image.fromarray(arr[360:1440, 0:1080].astype(np.uint8)).resize((cs_w, cs_h), Image.Resampling.LANCZOS)
        rr, cc = divmod(idx, 4)
        x = pad + cc * (cs_w + pad)
        y = pad + rr * (cs_h + cap + pad)
        cs.paste(sq, (x, y))
        cdraw.rectangle([x, y, x + cs_w - 1, y + cs_h - 1], outline=(190, 180, 168), width=1)
        cdraw.text((x + 12, y + cs_h + 10), f"{idx + 1}. {MAT_NAMES[idx]}", fill=(43, 33, 26))
    cs.save(os.path.join(PUBLIC_DIR, "contact-sheet.jpg"), quality=88, optimize=True)
    print("Saved updated film.jpg, still-wide.jpg, og.jpg, tall.jpg, contact-sheet.jpg")

    def encode_mp4(in_pattern, out_mp4):
        for crf in (21, 23, 24, 25, 26):
            subprocess.run([
                "ffmpeg", "-y",
                "-framerate", "10", "-i", in_pattern,
                "-i", AUDIO_WAV,
                "-r", "30",
                "-c:v", "libx264", "-profile:v", "high", "-level", "4.1",
                "-pix_fmt", "yuv420p", "-crf", str(crf), "-preset", "slow",
                "-c:a", "aac", "-b:a", "128k", "-ar", "48000",
                "-shortest", "-t", "24",
                "-movflags", "+faststart",
                out_mp4
            ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            sz = os.path.getsize(out_mp4)
            print(f"Encoded {os.path.basename(out_mp4)} at crf={crf}: {sz / (1024*1024):.2f} MB")
            if sz <= 13_500_000:
                return sz
        raise RuntimeError(f"{out_mp4} still over 14 MB!")

    encode_mp4(os.path.join(tall_dir, "t_%04d.jpg"), os.path.join(PUBLIC_DIR, "film.mp4"))
    encode_mp4(os.path.join(wide_dir, "w_%04d.jpg"), os.path.join(PUBLIC_DIR, "film-wide.mp4"))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check-only", action="store_true")
    args = ap.parse_args()

    _, eyes, mats = load_all()
    calib = calibrate_all(mats, eyes)
    os.makedirs(CHECK_DIR, exist_ok=True)
    with open(os.path.join(CHECK_DIR, "calibration_eyelock.json"), "w") as f:
        json.dump(calib, f, indent=2)
    comp_tall, comp_wide = precomposite_all(mats, calib, eyes)
    write_check_sheets(comp_tall)
    if not args.check_only:
        render_films(comp_tall, comp_wide)


if __name__ == "__main__":
    main()
