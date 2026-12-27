import json, os, re, subprocess
import numpy as np
from scipy.io import wavfile

"""
Pure real breath + small tactile material noises — NO voice and NO music.
24.000s seamlessly looping stereo master (-16 LUFS, TP < -1.5 dBTP):
  0.0s - 10.0s : One calm, intimate breath in (Ink -> Felt -> Clay -> Cut paper)
 10.0s - 10.6s : Quiet natural pause at the top of the breath (Stained glass)
 10.6s - 20.8s : One calm, warm breath out (Stained glass -> Sand -> Moss -> Frost -> Ink)
 20.8s - 24.0s : Quiet settling stillness on the held Ink on paper shot, looping invisibly to 0.0s
"""

SR = 48000
DUR = 24.0
N = int(SR * DUR)
t = np.arange(N, dtype=np.float64) / SR
rng = np.random.default_rng(20261226)

def circ_bandpass(sig, f_lo, f_hi, order=2.5):
    X = np.fft.rfft(sig)
    freqs = np.fft.rfftfreq(len(sig), d=1.0 / SR)
    eps = 1e-9
    hp = 1.0 / np.sqrt(1.0 + (f_lo / (freqs + eps)) ** (2.0 * order))
    lp = 1.0 / np.sqrt(1.0 + (freqs / (f_hi + eps)) ** (2.0 * order))
    H = hp * lp
    H[0] = 0.0
    return np.fft.irfft(X * H, n=len(sig))

def circ_lowpass(sig, fc, order=2.0):
    X = np.fft.rfft(sig)
    freqs = np.fft.rfftfreq(len(sig), d=1.0 / SR)
    H = 1.0 / np.sqrt(1.0 + (freqs / (fc + 1e-9)) ** (2.0 * order))
    return np.fft.irfft(X * H, n=len(sig))

def smooth_win(t_arr, start, end, fade=0.85):
    L = (end - start) % DUR
    rel = (t_arr - start) % DUR
    w = np.zeros_like(t_arr)
    m_in = rel < fade
    w[m_in] = 0.5 - 0.5 * np.cos(np.pi * rel[m_in] / fade)
    m_sus = (rel >= fade) & (rel < L)
    w[m_sus] = 1.0
    m_out = (rel >= L) & (rel < L + fade)
    w[m_out] = 0.5 + 0.5 * np.cos(np.pi * (rel[m_out] - L) / fade)
    return w

def stereo_white():
    return rng.standard_normal(N), rng.standard_normal(N)

def add_burst(buf_L, buf_R, t0, dur, f_lo, f_hi, amp, pan=0.5, sharp=1.5):
    """Add a short physical tactile noise gesture (brush stroke, paper slide, clay rub, sand slip, frost tick)."""
    i0 = int(t0 * SR) % N
    length = max(64, int(dur * SR))
    raw = rng.standard_normal(length)
    # Bandpass locally via FFT
    X = np.fft.rfft(raw)
    freqs = np.fft.rfftfreq(length, d=1.0 / SR)
    eps = 1e-9
    H = (1.0 / np.sqrt(1.0 + (f_lo / (freqs + eps)) ** 4)) * (1.0 / np.sqrt(1.0 + (freqs / (f_hi + eps)) ** 4))
    H[0] = 0.0
    filt = np.fft.irfft(X * H, n=length)
    filt /= (np.std(filt) + 1e-9)
    u = np.linspace(0.0, 1.0, length)
    env = (np.sin(np.pi * u) ** sharp) * np.exp(-1.4 * u)
    sig = filt * env * amp
    gL = np.cos(pan * np.pi * 0.5)
    gR = np.sin(pan * np.pi * 0.5)
    idx = (i0 + np.arange(length)) % N
    buf_L[idx] += sig * gL
    buf_R[idx] += sig * gR

# =============================================================================
# 1. ONE REAL BREATH IN (0.2s -> 10.0s) AND ONE REAL BREATH OUT (10.6s -> 20.8s)
#    Pure physical turbulent airflow through nose/throat/chest — NO pitch, NO voice, NO music.
# =============================================================================
nL, nR = stereo_white()
# Mostly centered intimate microphone capture with subtle natural room width
bL = 0.88 * nL + 0.12 * nR
bR = 0.88 * nR + 0.12 * nL

# Natural organic breath-flow irregularity (slowly varying airflow turbulence, not periodic sine)
turbulence = 1.0 + 0.14 * circ_lowpass(rng.standard_normal(N), 1.4)
turbulence = np.clip(turbulence, 0.72, 1.32)

# Inhale envelope (0.2s -> 10.0s): soft onset, steady deep draw filling lungs, gentle taper to crest
inh = np.zeros(N)
m_i = (t >= 0.2) & (t <= 10.0)
u_i = (t[m_i] - 0.2) / 9.8
inh[m_i] = (np.maximum(0.0, np.sin(np.pi * u_i)) ** 1.15) * (0.76 + 0.24 * np.sin(np.pi * (u_i ** 0.65)))

# Exhale envelope (10.65s -> 20.85s): warm sighing release, slightly fuller early then trailing gently into stillness
exh = np.zeros(N)
m_e = (t >= 10.65) & (t <= 20.85)
u_e = (t[m_e] - 10.65) / 10.2
exh[m_e] = (np.maximum(0.0, np.sin(np.pi * u_e)) ** 1.08) * (1.12 - 0.36 * u_e)

# Multi-band vocal-tract airflow coloring (non-pitched resonant air chambers only)
# Inhale: crisp nasal airflow (420Hz chest air + 1350Hz palate + 3400Hz nostril edge)
in_chest_L = circ_bandpass(bL, 220, 480, 2.2)
in_nasal_L = circ_bandpass(bL, 1050, 2250, 2.0)
in_edge_L  = circ_bandpass(bL, 2800, 5600, 1.8)
in_chest_R = circ_bandpass(bR, 220, 480, 2.2)
in_nasal_R = circ_bandpass(bR, 1050, 2250, 2.0)
in_edge_R  = circ_bandpass(bR, 2800, 5600, 1.8)

rise = np.clip((t - 0.2) / 9.8, 0.0, 1.0)
breath_in_L = inh * turbulence * (0.42 * in_chest_L + (0.36 + 0.16 * rise) * in_nasal_L + (0.14 + 0.10 * rise) * in_edge_L)
breath_in_R = inh * turbulence * (0.42 * in_chest_R + (0.36 + 0.16 * rise) * in_nasal_R + (0.14 + 0.10 * rise) * in_edge_R)

# Exhale: warmer, lower open-air release (180-390Hz throat + 680-1500Hz warm mouth air + gentle soft 1800-3400Hz hiss)
ex_low_L  = circ_bandpass(bL, 175, 390, 2.2)
ex_mid_L  = circ_bandpass(bL, 650, 1500, 2.0)
ex_soft_L = circ_bandpass(bL, 1800, 3500, 1.8)
ex_low_R  = circ_bandpass(bR, 175, 390, 2.2)
ex_mid_R  = circ_bandpass(bR, 650, 1500, 2.0)
ex_soft_R = circ_bandpass(bR, 1800, 3500, 1.8)

fall = np.clip((t - 10.65) / 10.2, 0.0, 1.0)
breath_ex_L = exh * turbulence * (0.52 * ex_low_L + (0.38 - 0.12 * fall) * ex_mid_L + (0.12 - 0.06 * fall) * ex_soft_L)
breath_ex_R = exh * turbulence * (0.52 * ex_low_R + (0.38 - 0.12 * fall) * ex_mid_R + (0.12 - 0.06 * fall) * ex_soft_R)

mix_L = 0.95 * (breath_in_L + breath_ex_L)
mix_R = 0.95 * (breath_in_R + breath_ex_R)

# =============================================================================
# 2. EACH MATERIAL'S OWN SMALL PHYSICAL NOISE ON TOP (ZERO MUSIC, ZERO VOICE!)
# =============================================================================
foley_L = np.zeros(N, dtype=np.float64)
foley_R = np.zeros(N, dtype=np.float64)

# --- M1: Ink on paper (0.0 - 2.5s, plus quiet return 20.5 - 24.0s): soft wet brush bristle whispers on cotton paper ---
for st, dur, pan in [(0.15, 0.34, 0.45), (0.65, 0.42, 0.56), (1.20, 0.36, 0.42), (1.80, 0.44, 0.54), (2.25, 0.30, 0.48), (20.95, 0.45, 0.50)]:
    add_burst(foley_L, foley_R, st, dur, 1400, 4800, 0.09, pan=pan, sharp=1.8)
    add_burst(foley_L, foley_R, st + 0.04, dur * 0.7, 500, 1400, 0.04, pan=pan, sharp=2.0)

# --- M2: Wool felt (2.5 - 5.0s): soft muffled wool fibers giving & gentle felting-pad press ---
w2 = smooth_win(t, 2.4, 5.1, fade=0.6)
f2L, f2R = stereo_white()
felt_mod = 0.5 + 0.5 * np.clip(circ_lowpass(np.abs(rng.standard_normal(N)), 3.2), 0, 1.5)
foley_L += circ_bandpass(f2L, 140, 560, 2.5) * w2 * felt_mod * 0.22
foley_R += circ_bandpass(f2R, 140, 560, 2.5) * w2 * felt_mod * 0.22
for st, pan in [(2.65, 0.44), (3.20, 0.55), (3.85, 0.47), (4.45, 0.53)]:
    # Soft wool squish / fabric give
    add_burst(foley_L, foley_R, st, 0.36, 160, 620, 0.14, pan=pan, sharp=1.4)
    add_burst(foley_L, foley_R, st + 0.06, 0.22, 900, 2400, 0.035, pan=pan, sharp=2.0)

# --- M3: Clay (5.0 - 7.5s): damp clay thumbprint press & soft earthy canvas rub ---
w3 = smooth_win(t, 4.9, 7.6, fade=0.6)
f3L, f3R = stereo_white()
foley_L += circ_bandpass(f3L, 220, 780, 2.2) * w3 * 0.11
foley_R += circ_bandpass(f3R, 220, 780, 2.2) * w3 * 0.11
for st, pan in [(5.15, 0.48), (5.68, 0.54), (6.15, 0.44), (6.68, 0.52), (7.18, 0.49)]:
    # Soft damp thumb-press thud + tiny wet matte squelch
    add_burst(foley_L, foley_R, st, 0.18, 120, 420, 0.18, pan=pan, sharp=1.2)
    add_burst(foley_L, foley_R, st + 0.03, 0.11, 1200, 3200, 0.06, pan=pan, sharp=2.2)

# --- M4: Cut paper (7.5 - 10.0s): crisp layered cotton cardstock rustling & delicate dry edge slides ---
for st, dur, pan in [(7.55, 0.26, 0.42), (8.05, 0.30, 0.58), (8.52, 0.28, 0.45), (9.02, 0.32, 0.55), (9.50, 0.35, 0.49)]:
    add_burst(foley_L, foley_R, st, dur, 2200, 7200, 0.13, pan=pan, sharp=1.6)
    add_burst(foley_L, foley_R, st + 0.05, dur * 0.6, 950, 2400, 0.06, pan=1.0 - pan, sharp=1.9)

# --- M5: Stained glass (10.0 - 12.5s): subtle cool glass-on-tabletop graze & tiny delicate non-musical glass clinks ---
w5 = smooth_win(t, 9.9, 12.6, fade=0.6)
f5L, f5R = stereo_white()
# Faint cool air over smooth glass pane
foley_L += circ_bandpass(f5L, 2600, 6200, 2.2) * w5 * 0.045
foley_R += circ_bandpass(f5R, 2600, 6200, 2.2) * w5 * 0.045
# Small physical leaded-glass settle ticks & soft finger-on-glass rub (damped inharmonic glass modes, NOT a song!)
for st, pan, amp in [(10.18, 0.47, 0.09), (11.10, 0.54, 0.06), (11.95, 0.46, 0.05)]:
    i0 = int(st * SR)
    L_t = int(0.45 * SR)
    dt = np.arange(L_t) / SR
    # Damped physical glass tap/clink: inharmonic high partials decaying quickly like real thin stained glass
    clink = (
        0.55 * np.exp(-dt * 18.0) * np.sin(2 * np.pi * 2415.0 * dt)
        + 0.35 * np.exp(-dt * 28.0) * np.sin(2 * np.pi * 4187.0 * dt + 0.4)
        + 0.20 * np.exp(-dt * 42.0) * np.sin(2 * np.pi * 6310.0 * dt + 1.1)
    ) * (1.0 - np.exp(-dt * 900.0)) * amp
    idx = (i0 + np.arange(L_t)) % N
    foley_L[idx] += clink * np.cos(pan * np.pi * 0.5)
    foley_R[idx] += clink * np.sin(pan * np.pi * 0.5)
    add_burst(foley_L, foley_R, st, 0.16, 1800, 4800, 0.05, pan=pan, sharp=2.0)

# --- M6: Beach sand (12.5 - 15.0s): unmistakable crisp dry granular sand hush & grains sliding off! ---
w6 = smooth_win(t, 12.4, 15.1, fade=0.65)
f6L, f6R = stereo_white()
# Continuous fine dry quartz sand sifting + cascading micro-grain trickles
sift_L = 0.60 + 0.40 * np.clip(circ_lowpass(np.abs(rng.standard_normal(N)), 7.5), 0, 1.8)
sift_R = 0.60 + 0.40 * np.clip(circ_lowpass(np.abs(rng.standard_normal(N)), 7.5), 0, 1.8)
foley_L += circ_bandpass(f6L, 2600, 8800, 1.6) * w6 * sift_L * 0.26
foley_R += circ_bandpass(f6R, 2600, 8800, 1.6) * w6 * sift_R * 0.26
for st, dur, pan in [(12.75, 0.45, 0.42), (13.30, 0.52, 0.58), (13.95, 0.48, 0.45), (14.48, 0.50, 0.53)]:
    add_burst(foley_L, foley_R, st, dur, 3200, 9200, 0.16, pan=pan, sharp=1.4)

# --- M7: Moss (15.0 - 17.5s): soft velvety damp moss pressing on cool slate + faint misty rustle ---
w7 = smooth_win(t, 14.9, 17.6, fade=0.65)
f7L, f7R = stereo_white()
foley_L += circ_bandpass(f7L, 380, 1600, 2.0) * w7 * 0.11
foley_R += circ_bandpass(f7R, 380, 1600, 2.0) * w7 * 0.11
for st, dur, pan in [(15.20, 0.42, 0.46), (15.85, 0.38, 0.56), (16.45, 0.44, 0.43), (17.05, 0.36, 0.52)]:
    add_burst(foley_L, foley_R, st, dur, 600, 2400, 0.09, pan=pan, sharp=1.7)
    add_burst(foley_L, foley_R, st + 0.04, 0.14, 180, 520, 0.07, pan=pan, sharp=1.3)

# --- M8: Frost on a window (17.5 - 20.6s): microscopic ice-crystal ticks & frost creeping across cold glass ---
w8 = smooth_win(t, 17.4, 20.6, fade=0.65)
f8L, f8R = stereo_white()
foley_L += circ_bandpass(f8L, 4200, 10500, 1.8) * w8 * 0.09
foley_R += circ_bandpass(f8R, 4200, 10500, 1.8) * w8 * 0.09
# Tiny sporadic frost-crystal micro-crackles as frost creeps inward across the pane
for _ in range(38):
    st = float(rng.uniform(17.55, 20.35))
    dur = float(rng.uniform(0.012, 0.045))
    pan = float(rng.uniform(0.22, 0.78))
    amp = float(rng.uniform(0.05, 0.15))
    add_burst(foley_L, foley_R, st, dur, 4800, 12500, amp, pan=pan, sharp=2.4)

# Combine breath + tactile material foley + ultra-quiet natural room air (so the 3s hold feels alive, not dead digital zero)
rL, rR = stereo_white()
room_L = circ_bandpass(rL, 90, 520, 2.0) * 0.022
room_R = circ_bandpass(rR, 90, 520, 2.0) * 0.022

mix_L = mix_L + 0.78 * foley_L + room_L
mix_R = mix_R + 0.78 * foley_R + room_R

assert not np.isnan(mix_L).any() and not np.isnan(mix_R).any(), "NaN in audio!"

# Seamless 25ms circular seam smoothing around 24.0s -> 0.0s
M = int(0.025 * SR)
blend = np.linspace(0.0, 1.0, M)
for arr in (mix_L, mix_R):
    edge = 0.5 * (arr[0] + arr[-1])
    arr[:M] = arr[:M] * blend + edge * (1.0 - blend)
    arr[-M:] = arr[-M:] * (1.0 - blend) + edge * blend

stereo = np.stack([mix_L, mix_R], axis=1)
peak = np.max(np.abs(stereo))
if peak > 0:
    stereo = stereo / peak * 0.72

out_dir = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/d9d243bb-eb44-4442-a3bc-8b127b541d2d/scratch/audio"
raw_wav = os.path.join(out_dir, "one_breath_raw.wav")
master_wav = os.path.join(out_dir, "one_breath_master.wav")
wavfile.write(raw_wav, SR, np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16))

p1 = subprocess.run(["ffmpeg", "-y", "-i", raw_wav, "-af", "loudnorm=I=-16:TP=-1.5:LRA=8:print_format=json", "-f", "null", "-"], capture_output=True, text=True, check=True)
stats = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S).group(0))
af = f"loudnorm=I=-16:TP=-1.5:LRA=8:linear=true:measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:offset={stats['target_offset']}"
subprocess.run(["ffmpeg", "-y", "-i", raw_wav, "-af", af, "-ar", "48000", "-ac", "2", master_wav], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

p2 = subprocess.run(["ffmpeg", "-y", "-i", master_wav, "-af", "loudnorm=I=-16:TP=-1.5:LRA=8:print_format=json", "-f", "null", "-"], capture_output=True, text=True, check=True)
final_stats = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p2.stderr, re.S).group(0))
sr2, data2 = wavfile.read(master_wav)
seam_jump = float(np.max(np.abs(data2[0].astype(float) - data2[-1].astype(float)))) / 32768.0
print("Final PURE BREATH + FOLEY audio:", final_stats["input_i"], "LUFS, TP:", final_stats["input_tp"], "dBTP, dur:", len(data2)/sr2, "s, loop_seam_jump:", f"{seam_jump:.5f}")
