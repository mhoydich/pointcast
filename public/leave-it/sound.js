// The sound of a pickleball park in the evening, made as it plays. The office desk's, from In or out?
// Your court, the two courts next door, the water, and after dark, crickets.

export class Park {
  constructor() {
    this.ctx = null;
    this.on = true;
    this.night = 0;
    this.nextFar = 0;
    this.nextCricket = 0;
    this.hush = 1;
  }

  start(Ctx = window.AudioContext || window.webkitAudioContext, given = null) {
    if (this.ctx || !(Ctx || given)) {
      this.ctx?.resume?.();
      return;
    }
    const c = given || new Ctx();
    this.ctx = c;
    c.resume?.()?.catch?.(() => {});
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -9;
    comp.ratio.value = 4;
    comp.attack.value = 0.002;
    comp.release.value = 0.1;
    comp.connect(c.destination);
    this.master = c.createGain();
    this.master.gain.value = this.on ? 0.9 : 0;
    this.master.connect(comp);
    // A fence and a wall: two short, dull echoes.
    this.wet = c.createGain();
    this.wet.gain.value = 0.22;
    for (const [d, f, g] of [[0.047, 2300, 0.5], [0.103, 1500, 0.26]]) {
      const dl = c.createDelay(0.3);
      dl.delayTime.value = d;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = f;
      const gg = c.createGain();
      gg.gain.value = g;
      this.wet.connect(dl).connect(lp).connect(gg).connect(this.master);
    }
    const n = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const ch = n.getChannelData(0);
    let s = 1234567;
    for (let i = 0; i < ch.length; i += 1) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      ch[i] = s / 2147483648 - 1;
    }
    this.noise = n;
    // Water, a long way off, breathing.
    this.bed = c.createGain();
    this.bed.gain.value = 0.0001;
    this.bed.connect(this.master);
    const src = c.createBufferSource();
    src.buffer = n;
    src.loop = true;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 420;
    bp.Q.value = 0.4;
    const swell = c.createGain();
    swell.gain.value = 0.6;
    const lfo = c.createOscillator();
    lfo.frequency.value = 0.11;
    const lg = c.createGain();
    lg.gain.value = 0.34;
    lfo.connect(lg).connect(swell.gain);
    src.connect(bp).connect(swell).connect(this.bed);
    src.start();
    lfo.start();
    this.bed.gain.setTargetAtTime(0.13, c.currentTime, 0.8);
  }

  /** Now, or whatever time a film says it is. */
  _t() {
    return this.clock ?? this.ctx.currentTime;
  }

  setOn(on) {
    this.on = on;
    if (this.ctx) {
      this.ctx.resume?.();
      this.master.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, 0.03);
    }
  }

  pause(p) {
    if (!this.ctx) return;
    if (p) this.ctx.suspend?.();
    else this.ctx.resume?.();
  }

  _out(pan) {
    const c = this.ctx;
    const g = c.createGain();
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.value = Math.max(-0.8, Math.min(0.8, pan || 0));
      g.connect(p);
      p.connect(this.master);
      p.connect(this.wet);
    } else {
      g.connect(this.master);
      g.connect(this.wet);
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
    g.gain.linearRampToValueAtTime(gain, t + Math.min(0.0025, dur * 0.1));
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
    s.start(t, (t * 7.31) % 1.5);
    s.stop(t + dur + 0.02);
  }

  /** The pop off a paddle. `far` 0 is yours, 1 is across the net, 2 is another court. */
  pop({ hard = 0.5, pan = 0, far = 1, at = 0 } = {}) {
    if (!this.ctx) return;
    const t = this._t() + at;
    const out = this._out(pan);
    const lv = (far === 0 ? 0.62 : far === 1 ? 0.62 : 0.085) * (0.7 + 0.5 * hard) * this.hush;
    const p = 1 + (hard - 0.5) * 0.22;
    this._tone(out, 'triangle', 860 * p, 430 * p, t, 0.05, lv);
    this._tone(out, 'sine', 1680 * p, 1250 * p, t, 0.034, lv * 0.4);
    if (far < 2) this._hiss(out, 2400, 1.8, t, 0.018, lv * 0.75);
  }

  /** A hard plastic ball on a painted court. */
  bounce({ pan = 0, gain = 1 } = {}) {
    if (!this.ctx) return;
    const t = this._t();
    const out = this._out(pan);
    this._tone(out, 'sine', 1280, 760, t, 0.034, 0.52 * gain);
    this._tone(out, 'triangle', 540, 300, t, 0.045, 0.42 * gain);
    this._hiss(out, 3300, 1.2, t, 0.012, 0.42 * gain);
  }

  /** The same bounce, forty times slower. */
  slowBounce(isOut) {
    if (!this.ctx) return;
    const t = this._t();
    const out = this._out(0);
    this._tone(out, 'sine', 172, 74, t, 0.62, 0.62);
    this._tone(out, 'triangle', 96, 46, t, 0.8, 0.34);
    this._hiss(out, 620, 0.8, t, 0.2, 0.16, 0.5);
    const a = isOut ? [392, 311.1] : [392, 523.3];
    this._tone(out, 'triangle', a[0], a[0], t + 0.05, 0.28, 0.13);
    this._tone(out, 'triangle', a[1], a[1], t + 0.2, 0.5, 0.15);
  }

  /** Air, as the slow ball comes down. */
  rush(dur) {
    if (!this.ctx) return;
    const c = this.ctx;
    const t = this._t();
    const s = c.createBufferSource();
    s.buffer = this.noise;
    s.playbackRate.value = 0.35;
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(160, t);
    f.frequency.exponentialRampToValueAtTime(620, t + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.2, t + dur * 0.92);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.master);
    s.start(t);
    s.stop(t + dur + 0.05);
  }

  /** You, calling it. */
  call() {
    if (!this.ctx) return;
    const t = this._t();
    const out = this._out(0);
    this._tone(out, 'square', 330, 294, t, 0.07, 0.085);
    this._tone(out, 'triangle', 660, 588, t, 0.1, 0.24);
  }

  /** One going by your ear. */
  past(side = 1, wait = 0.1) {
    if (!this.ctx) return;
    const c = this.ctx;
    const t = this._t() + Math.max(0, wait - 0.12);
    const s = c.createBufferSource();
    s.buffer = this.noise;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.1;
    f.frequency.setValueAtTime(900, t);
    f.frequency.exponentialRampToValueAtTime(2100, t + 0.13);
    f.frequency.exponentialRampToValueAtTime(420, t + 0.34);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.42, t + 0.13);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    s.connect(f).connect(g).connect(this._out(side * 0.55));
    s.start(t, 0.3);
    s.stop(t + 0.4);
  }

  /** Two notes: up if you had it, down if you didn't. */
  verdict(right) {
    if (!this.ctx) return;
    const t = this._t();
    const out = this._out(0);
    const a = right ? [392, 523.3] : [392, 311.1];
    this._tone(out, 'triangle', a[0], a[0], t + 0.05, 0.28, 0.13);
    this._tone(out, 'triangle', a[1], a[1], t + 0.2, 0.5, 0.15);
  }

  tick() {
    if (!this.ctx) return;
    this._tone(this._out(0), 'triangle', 740, 700, this._t(), 0.05, 0.1);
  }

  /** Everybody meets at the net. */
  paddleTap() {
    [0, 0.12, 0.2, 0.31].forEach((at, i) => this.pop({ hard: 0.15 + i * 0.05, pan: (i - 1.5) * 0.18, far: 1, at }));
  }

  /** Call every frame: keeps the courts next door busy, and the crickets after dark. */
  around(night) {
    if (!this.ctx || (this.clock === undefined && this.ctx.state !== 'running')) return;
    const t = this._t();
    if (t > this.nextFar) {
      if (this.nextFar) this.pop({ hard: Math.random(), pan: Math.random() < 0.5 ? -0.7 : 0.7, far: 2 });
      this.nextFar = t + (Math.random() < 0.25 ? 1.6 + Math.random() * 2.4 : 0.55 + Math.random() * 0.75) * (1 + night * 1.6);
    }
    if (night > 0.25 && t > this.nextCricket) {
      const out = this._out(0.5);
      for (let i = 0; i < 3; i += 1) this._tone(out, 'sine', 4350, 4300, t + i * 0.045, 0.028, 0.011 * night * this.hush);
      this.nextCricket = t + 0.62 + Math.random() * 0.25;
    }
  }

  quiet(on) {
    this.hush = on ? 0.15 : 1;
    if (this.ctx) this.bed.gain.setTargetAtTime(on ? 0.05 : 0.13, this._t(), 0.12);
  }
}
