// Third shot — Web Audio park atmosphere and crisp contact sounds.
// No external files: everything is synthesized in the browser.

export class ParkSound {
  constructor() {
    this.ctx = null;
    this.on = true;
    this.hush = 1;
    this.nextFar = 0;
  }

  start(Ctx = window.AudioContext || window.webkitAudioContext) {
    if (this.ctx) {
      if (this.on && this.ctx.state !== 'running' && this.ctx.state !== 'closed') {
        this.ctx.resume?.()?.catch?.(() => {});
      }
      return;
    }
    if (!Ctx) return;
    const c = new Ctx();
    this.ctx = c;
    c.resume?.()?.catch?.(() => {});

    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.ratio.value = 3.5;
    comp.attack.value = 0.002;
    comp.release.value = 0.11;
    comp.connect(c.destination);

    this.master = c.createGain();
    this.master.gain.value = this.on ? 0.92 : 0;
    this.master.connect(comp);

    // Subtle fence/wall reflections for outdoor court depth.
    this.wet = c.createGain();
    this.wet.gain.value = 0.2;
    for (const [d, f, g] of [[0.044, 2200, 0.45], [0.098, 1450, 0.22]]) {
      const dl = c.createDelay(0.25);
      dl.delayTime.value = d;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = f;
      const gg = c.createGain();
      gg.gain.value = g;
      this.wet.connect(dl).connect(lp).connect(gg).connect(this.master);
    }

    // Deterministic noise buffer.
    const n = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const ch = n.getChannelData(0);
    let s = 1234567;
    for (let i = 0; i < ch.length; i += 1) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      ch[i] = s / 2147483648 - 1;
    }
    this.noise = n;

    // Gentle distant afternoon breeze bed.
    this.bed = c.createGain();
    this.bed.gain.value = 0.0001;
    this.bed.connect(this.master);
    const src = c.createBufferSource();
    src.buffer = n;
    src.loop = true;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 390;
    bp.Q.value = 0.35;
    const swell = c.createGain();
    swell.gain.value = 0.55;
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.09;
    const lg = c.createGain();
    lg.gain.value = 0.28;
    lfo.connect(lg).connect(swell.gain);
    src.connect(bp).connect(swell).connect(this.bed);
    src.start();
    lfo.start();
    this.bed.gain.setTargetAtTime(0.08, c.currentTime, 0.7);
  }

  _t() {
    return this.ctx.currentTime;
  }

  setOn(on) {
    this.on = Boolean(on);
    if (!this.ctx) return;
    if (this.on) this.ctx.resume?.()?.catch?.(() => {});
    this.master.gain.setTargetAtTime(this.on ? 0.92 : 0, this.ctx.currentTime, 0.025);
  }

  pause(paused) {
    if (!this.ctx) return;
    if (paused) this.ctx.suspend?.()?.catch?.(() => {});
    else if (this.on) this.ctx.resume?.()?.catch?.(() => {});
  }

  wake() {
    if (this.ctx && this.on && this.ctx.state !== 'running' && this.ctx.state !== 'closed') {
      this.ctx.resume?.()?.catch?.(() => {});
    }
  }

  quiet(on, tau = 0.14) {
    this.hush = on ? 0.08 : 1;
    if (this.ctx && this.bed) {
      this.bed.gain.setTargetAtTime(on ? 0.015 : 0.08, this._t(), tau);
    }
  }

  _out(pan = 0, wetScale = 1) {
    const c = this.ctx;
    const g = c.createGain();
    const w = c.createGain();
    w.gain.value = wetScale;
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = Math.max(-0.8, Math.min(0.8, pan));
      g.connect(p);
      p.connect(this.master);
      p.connect(w).connect(this.wet);
    } else {
      g.connect(this.master);
      g.connect(w).connect(this.wet);
    }
    return g;
  }

  _tone(dest, type, f0, f1, t, dur, gain) {
    const c = this.ctx;
    const o = c.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + Math.min(0.0022, dur * 0.12));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  _hiss(dest, freq, q, t, dur, gain, rate = 1) {
    const c = this.ctx;
    const s = c.createBufferSource();
    s.buffer = this.noise;
    s.playbackRate.value = rate;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.0012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(dest);
    s.start(t, (t * 7.31) % 1.4);
    s.stop(t + dur + 0.02);
  }

  /** Soft, clean carbon-face contact off your paddle on a third-shot drop. */
  dropContact({ power = 0.6, spin = 0, pan = 0 } = {}) {
    if (!this.ctx || !this.on) return;
    const t = this._t();
    const out = this._out(pan, 0.9);
    const lv = (0.38 + 0.24 * power) * (this.hush < 0.5 ? 1 : this.hush);
    const pitch = 0.94 + power * 0.14;
    this._tone(out, 'triangle', 740 * pitch, 390 * pitch, t, 0.044, lv);
    this._tone(out, 'sine', 1420 * pitch, 980 * pitch, t, 0.028, lv * 0.34);
    this._hiss(out, spin > 10 ? 2750 : 2100, 1.9, t, 0.016, lv * 0.45);
  }

  /** Distant muffled pop from neighboring park courts. */
  farPop(pan = 0, hard = 0.4) {
    if (!this.ctx || !this.on || this.hush < 0.5) return;
    const t = this._t();
    const out = this._out(pan, 0.4);
    const lv = 0.055 * (0.7 + 0.45 * hard) * this.hush;
    const p = 0.92 + hard * 0.2;
    this._tone(out, 'triangle', 840 * p, 420 * p, t, 0.042, lv);
    this._tone(out, 'sine', 1580 * p, 1180 * p, t, 0.026, lv * 0.3);
  }

  /** Soft nylon tape catch + small muted rattle. */
  netTap(pan = 0) {
    if (!this.ctx || !this.on) return;
    const t = this._t();
    const out = this._out(pan, 0.7);
    this._tone(out, 'triangle', 220, 96, t, 0.11, 0.48);
    this._tone(out, 'sine', 420, 165, t + 0.008, 0.06, 0.18);
    this._hiss(out, 680, 1.2, t, 0.075, 0.36, 0.7);
    this._hiss(out, 1150, 2.2, t + 0.045, 0.05, 0.1, 0.9);
  }

  /** Sharp, unmistakable punch volley when an opponent puts away a float. */
  putAway(pan = 0) {
    if (!this.ctx || !this.on) return;
    const t = this._t();
    const out = this._out(pan, 1.15);
    this._tone(out, 'triangle', 980, 380, t, 0.062, 0.76);
    this._tone(out, 'sine', 1940, 1180, t, 0.042, 0.44);
    this._hiss(out, 2650, 1.4, t, 0.024, 0.65, 1.1);
  }

  /**
   * The best sound in the game: the first soft drop bounce on painted acrylic blue.
   * Clean hollow plastic knock with warm park body and a gentle resonant settle.
   */
  kitchenDrop(pan = 0) {
    if (!this.ctx || !this.on) return;
    const t = this._t();
    const out = this._out(pan, 1.25);
    // Warm textured outdoor knock.
    this._tone(out, 'sine', 1360, 740, t, 0.042, 0.56);
    this._tone(out, 'triangle', 580, 270, t, 0.058, 0.46);
    this._tone(out, 'sine', 290, 130, t, 0.075, 0.24);
    this._hiss(out, 3150, 1.5, t, 0.015, 0.34, 1.0);
    // Quiet subtle warmth right after the knock so it feels deeply earned.
    this._tone(out, 'sine', 523.25, 523.25, t + 0.055, 0.36, 0.085);
    this._tone(out, 'triangle', 659.25, 659.25, t + 0.095, 0.42, 0.07);
  }

  /** Plain hard plastic bounce on the court for misses and follow-up bounces. */
  bounce({ pan = 0, gain = 0.65 } = {}) {
    if (!this.ctx || !this.on) return;
    const t = this._t();
    const out = this._out(pan, 0.75);
    this._tone(out, 'sine', 1240, 710, t, 0.032, 0.42 * gain);
    this._tone(out, 'triangle', 520, 280, t, 0.042, 0.34 * gain);
    this._hiss(out, 3300, 1.2, t, 0.011, 0.32 * gain);
  }

  /** Gentle quiet tick when rolling in the next ball. */
  nextTick() {
    if (!this.ctx || !this.on) return;
    this._tone(this._out(0, 0.2), 'triangle', 660, 620, this._t(), 0.04, 0.06);
  }

  /** Call per frame to keep the neighboring park courts softly alive. */
  around() {
    if (!this.ctx || !this.on || this.ctx.state !== 'running') return;
    const t = this._t();
    if (t > this.nextFar) {
      if (this.nextFar && this.hush > 0.5) {
        this.farPop(Math.random() < 0.5 ? -0.72 : 0.72, Math.random());
      }
      this.nextFar = t + (Math.random() < 0.3 ? 1.8 + Math.random() * 2.6 : 0.8 + Math.random() * 1.1);
    }
  }
}
