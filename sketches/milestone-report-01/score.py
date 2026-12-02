"""Synthesize the letterpress score from card timings in seconds."""

import wave

import numpy as np


SAMPLE_RATE = 48_000
CARD_PITCHES_HZ = (164.81, 196.00, 146.83, 220.00, 196.00, 164.81)
# Fractions of a card's duration at which its wooden taps fall.
TAP_RHYTHMS = ((0.29, 0.59, 0.70), (0.36, 0.53), (0.23, 0.46, 0.76))
# Each tap pairs a pitch above the card's root with a stereo position.
TAP_VOICES = ((1.5, -0.13), (2.0, 0.17), (1.25, 0.03))
# Frequency ratio, relative amplitude and decay of each wooden resonance.
WOOD_OVERTONES = ((1.71, 0.43, 0.52), (3.87, 0.17, 0.19))


def make_score(output, starts, duration):
    """Render a 16-bit stereo WAV, synchronizing the press to each card start."""
    frame_count = round(duration * SAMPLE_RATE)
    card_starts = sorted(set(float(start) for start in starts if 0 <= start < duration))
    stereo_mix = np.zeros((frame_count, 2), dtype=np.float64)
    noise = np.random.default_rng(1701)

    def add_strike(start_time, pitch_hz, gain, decay, pan=0.0):
        first_frame = round(start_time * SAMPLE_RATE)
        if not 0 <= first_frame < frame_count:
            return
        strike_frames = min(round(decay * 7 * SAMPLE_RATE), frame_count - first_frame)
        seconds = np.arange(strike_frames) / SAMPLE_RATE
        attack = -np.expm1(-seconds / 0.003)
        cycles = pitch_hz * seconds + 0.14 * (-np.expm1(-seconds / 0.017))
        tone = np.sin(2 * np.pi * cycles) * np.exp(-seconds / decay)
        for pitch_ratio, amplitude, decay_ratio in WOOD_OVERTONES:
            overtone = np.sin(2 * np.pi * cycles * pitch_ratio)
            tone += amplitude * overtone * np.exp(-seconds / (decay_ratio * decay))

        contact_noise = noise.normal(0, 1, strike_frames)
        contact_noise = np.convolve(contact_noise, np.ones(11) / 11, mode="full")[:strike_frames]
        signal = gain * attack * (tone + 0.24 * contact_noise * np.exp(-seconds / 0.011))
        pan_angle = (pan + 1) * np.pi / 4
        stereo_gains = [np.cos(pan_angle), np.sin(pan_angle)]
        stereo_mix[first_frame:first_frame + strike_frames] += signal[:, None] * stereo_gains

    for card_index, start in enumerate(card_starts):
        has_next_card = card_index + 1 < len(card_starts)
        end = card_starts[card_index + 1] if has_next_card else duration
        span = end - start
        root_hz = CARD_PITCHES_HZ[card_index % len(CARD_PITCHES_HZ)]

        # A low press and a higher clack mark each cut.
        add_strike(start, root_hz / 2, 0.67, 0.19)
        add_strike(start + 0.031, root_hz * 1.5, 0.37, 0.16, -0.13)
        if span > 1.6:
            rhythm = TAP_RHYTHMS[card_index % len(TAP_RHYTHMS)]
            for beat, position in enumerate(rhythm):
                pitch_ratio, pan = TAP_VOICES[beat]
                gain = 0.26 - 0.03 * beat
                decay = 0.17 + 0.035 * beat
                add_strike(start + position * span, root_hz * pitch_ratio, gain, decay, pan)
        if has_next_card and span > 1:
            add_strike(end - 0.16, root_hz * 2, 0.13, 0.057, 0.12)

    if card_starts:
        stereo_mix *= 0.62 / max(np.max(np.abs(stereo_mix)), 0.62)
    if frame_count:
        fade_frames = min(frame_count, round(0.12 * SAMPLE_RATE))
        stereo_mix[-fade_frames:] *= np.linspace(1, 0, fade_frames)[:, None]

    with wave.open(str(output), "wb") as wav:
        wav.setparams((2, 2, SAMPLE_RATE, frame_count, "NONE", "not compressed"))
        wav.writeframes(np.rint(stereo_mix * 32767).astype("<i2").tobytes())
