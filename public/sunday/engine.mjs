import { CUP_STAGES, ENGINE_VERSION, LIMITS, SLUGS } from './protocol.mjs';

const clamp = (n, low, high) => Math.min(high, Math.max(low, Number.isFinite(n) ? n : low));
const hz = midi => 440 * 2 ** ((midi - 69) / 12);

/** One local audio graph. No microphone, samples, network, accounts or inference. */
export class SundayAudio {
  constructor({ contextFactory, timers } = {}) {
    this.contextFactory = contextFactory || (() => {
      const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Context) throw new Error('Web Audio is unavailable in this browser.');
      return new Context({ latencyHint: 'interactive' });
    });
    this.timers = timers || { setTimeout: globalThis.setTimeout.bind(globalThis), clearTimeout: globalThis.clearTimeout.bind(globalThis) };
    this.context = null;
    this.master = null;
    this.voices = new Set();
    this.muted = false;
    this.disposed = false;
    this.armed = false;
    this.generation = 0;
    this.hold = null;
    this.lastError = '';
    this.peakVoices = 0;
    this.droppedNotes = 0;
  }

  async unlock() {
    if (this.disposed || this.muted) return false;
    const generation = this.generation;
    try {
      if (!this.context) {
        this.context = this.contextFactory();
        this.master = this.context.createGain();
        this.master.gain.value = LIMITS.masterGain;
        this.master.connect(this.context.destination);
      }
      if (this.context.state === 'suspended' || this.context.state === 'interrupted') await this.context.resume();
      if (this.disposed || this.muted || generation !== this.generation || this.context.state !== 'running') return false;
      this.armed = true;
      this.lastError = '';
      return true;
    } catch {
      this.armed = false;
      this.lastError = 'Sound could not start. Try again with a tap, or use a browser with Web Audio.';
      return false;
    }
  }

  canPlay() { return !this.disposed && !this.muted && this.armed && this.context?.state === 'running'; }

  addVoice(source, gain, startedAt, endAt, kind) {
    const voice = { source, gain, startedAt, endAt, kind, released: false };
    this.voices.add(voice);
    this.peakVoices = Math.max(this.peakVoices, this.voices.size);
    source.onended = () => {
      this.voices.delete(voice);
      try { source.disconnect(); gain.disconnect(); } catch { /* Already disconnected on disposal. */ }
    };
    return voice;
  }

  trigger({ instrument, midi = 60, velocity = 0.6, duration, durationMs, delayMs = 0 } = {}) {
    if (!this.canPlay() || !SLUGS.includes(instrument) || !Number.isFinite(midi) || !Number.isFinite(velocity)) return false;
    if (this.voices.size >= LIMITS.maxVoices) { this.droppedNotes++; return false; }
    const pitch = Math.round(clamp(midi, 36, 96));
    const strength = clamp(velocity, 0, 1);
    if (strength === 0) return false;
    const defaults = { window: 2.2, seam: 1.7, cup: 4, clock: 1.2 };
    const seconds = clamp(durationMs != null ? durationMs / 1000 : duration ?? defaults[instrument], 0.05, instrument === 'cup' ? 16 : 6);
    const start = this.context.currentTime + clamp(delayMs, 0, 2000) / 1000;
    const gain = this.context.createGain();
    gain.gain.value = 0;
    gain.connect(this.master);
    let source;
    if (instrument === 'cup') {
      source = this.context.createOscillator();
      source.type = 'sine';
      source.frequency.value = hz(pitch);
      source.connect(gain);
      const attack = Math.min(1.5, seconds * 0.25), release = Math.min(1.5, seconds * 0.3);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.075 * strength, start + attack);
      gain.gain.setValueAtTime(0.075 * strength, start + seconds - release);
      gain.gain.linearRampToValueAtTime(0, start + seconds);
    } else {
      source = this.context.createBufferSource();
      source.buffer = synthesize(this.context, instrument, pitch, strength, seconds);
      source.connect(gain);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.075 * strength, start + Math.min(0.015, seconds / 5));
      gain.gain.setValueAtTime(0.075 * strength, start + seconds - Math.min(0.035, seconds / 4));
      gain.gain.linearRampToValueAtTime(0, start + seconds);
    }
    const voice = this.addVoice(source, gain, start, start + seconds, instrument);
    try { source.start(start); source.stop(start + seconds); }
    catch { this.voices.delete(voice); source.disconnect(); gain.disconnect(); return false; }
    return true;
  }

  beginHold() {
    if (!this.canPlay() || this.hold || this.voices.size + CUP_STAGES.length > LIMITS.maxVoices) return false;
    const start = this.context.currentTime;
    const hold = { voices: [], timer: null, startedAt: start };
    this.hold = hold;
    for (const { atMs, midi } of CUP_STAGES) {
      const source = this.context.createOscillator(), gain = this.context.createGain(), when = start + atMs / 1000;
      source.type = 'sine'; source.frequency.value = hz(midi);
      gain.gain.value = 0;
      source.connect(gain); gain.connect(this.master);
      gain.gain.setValueAtTime(0, when);
      gain.gain.linearRampToValueAtTime(0.05, when + 1.5);
      // Audio-clock deadline still stops the cup if browser timers are delayed.
      gain.gain.setValueAtTime(0.05, start + LIMITS.maxHoldMs / 1000);
      gain.gain.linearRampToValueAtTime(0, start + LIMITS.maxHoldMs / 1000 + 1.5);
      const voice = this.addVoice(source, gain, when, start + LIMITS.maxHoldMs / 1000 + 1.5, 'cup-hold');
      hold.voices.push(voice);
      source.start(when); source.stop(voice.endAt);
    }
    hold.timer = this.timers.setTimeout(() => { if (this.hold === hold) this.endHold(); }, LIMITS.maxHoldMs);
    return true;
  }

  releaseVoice(voice, seconds) {
    if (!this.context || !this.voices.has(voice) || voice.released) return;
    voice.released = true;
    const now = this.context.currentTime;
    // A future scheduled voice must never begin after a release/cancellation.
    if (voice.startedAt > now) {
      voice.gain.gain.cancelScheduledValues(0); voice.gain.gain.value = 0;
      try { voice.source.stop(now); } catch { /* Ended already. */ }
      return;
    }
    const end = Math.max(now, Math.min(voice.endAt, now + seconds));
    const param = voice.gain.gain;
    if (typeof param.cancelAndHoldAtTime === 'function') param.cancelAndHoldAtTime(now);
    else { param.cancelScheduledValues(now); param.setValueAtTime(Math.min(0.075, Math.max(0, param.value)), now); }
    param.linearRampToValueAtTime(0, end);
    try { voice.source.stop(end); } catch { /* Ended already. */ }
    voice.endAt = end;
  }

  endHold() {
    const hold = this.hold;
    if (!hold) return false;
    this.hold = null;
    if (hold.timer != null) this.timers.clearTimeout(hold.timer);
    for (const voice of hold.voices) this.releaseVoice(voice, 1.5);
    return true;
  }

  /** Cancellation: cuts pending starts and fades active sound in 40ms. */
  stop() {
    this.generation++;
    this.armed = false;
    if (this.hold?.timer != null) this.timers.clearTimeout(this.hold.timer);
    this.hold = null;
    for (const voice of this.voices) {
      // A previously released cup must still respect this shorter emergency release.
      voice.released = false;
      this.releaseVoice(voice, 0.04);
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) this.stop();
    if (this.master && this.context) {
      const now = this.context.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(this.muted ? 0 : LIMITS.masterGain, now);
    }
  }

  diagnostics() {
    return { version: ENGINE_VERSION, state: this.context?.state || 'uninitialized', armed: this.armed,
      muted: this.muted, activeVoices: this.voices.size, peakVoices: this.peakVoices,
      maxVoices: LIMITS.maxVoices, masterGain: this.muted ? 0 : LIMITS.masterGain,
      holding: Boolean(this.hold), droppedNotes: this.droppedNotes, lastError: this.lastError };
  }

  async dispose() {
    this.stop(); this.disposed = true;
    for (const voice of this.voices) { try { voice.source.stop(); voice.source.disconnect(); voice.gain.disconnect(); } catch {} }
    this.voices.clear();
    this.master?.disconnect();
    if (this.context && this.context.state !== 'closed') { try { await this.context.close(); } catch {} }
  }
}

/** A deterministic mono source uses one voice regardless of its partial count. */
export function synthesize(context, kind, midi, velocity, seconds) {
  const sampleRate = context.sampleRate, length = Math.ceil(seconds * sampleRate);
  const buffer = context.createBuffer(1, length, sampleRate), data = buffer.getChannelData(0), frequency = hz(midi);
  if (kind === 'seam') {
    const period = Math.max(2, Math.round(sampleRate / frequency)), ring = new Float32Array(period);
    let seed = (midi * 2654435761) >>> 0;
    for (let i = 0; i < period; i++) { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; ring[i] = seed / 2147483648 - 1; }
    const mean = ring.reduce((sum, value) => sum + value, 0) / period;
    for (let i = 0; i < period; i++) ring[i] = (ring[i] - mean) * 0.5;
    const damping = 0.975 + velocity * 0.022;
    const falloff = Math.exp(-0.45 / sampleRate);
    let envelope = 1;
    for (let i = 0; i < length; i++) { const j = i % period; data[i] = ring[j] * envelope; ring[j] = damping * (ring[j] + ring[(j + 1) % period]) * 0.5; envelope *= falloff; }
  } else {
    const partials = kind === 'window' ? [[1, 0.56, 1.8], [2.01, 0.24, 2.8], [2.76, 0.13, 3.8], [4.08, 0.07, 5.5]] : [[1, 0.72, 3.3], [2.75, 0.2, 6.5], [4.1, 0.08, 9]];
    // Complex resonators reproduce sin(phase) * exponential decay with only
    // multiply/add operations per sample; this keeps the first gesture light.
    const resonators = partials.filter(([ratio]) => frequency * ratio < sampleRate * 0.45).map(([ratio, amplitude, decay]) => {
      const phase = 2 * Math.PI * frequency * ratio / sampleRate, falloff = Math.exp(-decay / sampleRate);
      return { real: 1, imag: 0, rotationReal: Math.cos(phase) * falloff, rotationImag: Math.sin(phase) * falloff,
        amplitude: amplitude * (ratio === 1 ? 1 : 0.55 + velocity * 0.45) };
    });
    for (let i = 0; i < length; i++) {
      let value = 0;
      for (const resonator of resonators) {
        value += resonator.imag * resonator.amplitude;
        const real = resonator.real * resonator.rotationReal - resonator.imag * resonator.rotationImag;
        resonator.imag = resonator.real * resonator.rotationImag + resonator.imag * resonator.rotationReal;
        resonator.real = real;
      }
      data[i] = value;
    }
  }
  // A tiny per-buffer edge envelope prevents abrupt ends even on a short score note.
  const attack = Math.max(1, Math.floor(sampleRate * 0.008)), release = Math.max(1, Math.floor(sampleRate * 0.025));
  for (let i = 0; i < length; i++) data[i] *= Math.min(1, i / attack, (length - 1 - i) / release);
  return buffer;
}
