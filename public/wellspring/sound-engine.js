/**
 * Wellspring Cmaj9 Ambient Sound Engine (Web Audio API)
 * Inspired by PointCast /drum-v6 Cmaj9 choir & /keyboard-signal pentatonic bloom.
 */
const CMAJ9_FREQS = [261.63, 293.66, 329.63, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25, 783.99];

let ctx = null;
let enabled = false;

function ensureCtx() {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) ctx = new AudioCtx();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setSoundEnabled(val) {
  enabled = Boolean(val);
  if (enabled) ensureCtx();
  return enabled;
}

export function isSoundEnabled() {
  return enabled;
}

export function playChime(noteIndex = null, { force = false } = {}) {
  if (!enabled && !force) return;
  const ac = ensureCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const freq = CMAJ9_FREQS[(noteIndex ?? Math.floor(Math.random() * CMAJ9_FREQS.length)) % CMAJ9_FREQS.length];

  const osc = ac.createOscillator();
  const harmonic = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'sine';
  harmonic.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  harmonic.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

  const hGain = ac.createGain();
  hGain.gain.setValueAtTime(0.03, now);
  hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

  osc.connect(gain);
  harmonic.connect(hGain);
  hGain.connect(gain);
  gain.connect(ac.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + 1.2);
  harmonic.stop(now + 0.6);
}

export function playChord({ force = false } = {}) {
  if (!enabled && !force) return;
  [0, 2, 3, 5, 7].forEach((n, i) => {
    setTimeout(() => playChime(n, { force: true }), i * 75);
  });
}
