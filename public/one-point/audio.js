// Procedural outdoor pickleball foley via Web Audio API.
// Crisp hollow-plastic paddle pops with courtyard slapback, court bounces, net-tape slap,
// and a soft coastal afternoon breeze. Silent until first user gesture.

export class CourtAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.echoIn = null;
    this.noiseBuf = null;
    this.enabled = false;
    this.unlocked = false;
    this.airNode = null;
    this.airGain = null;
  }

  _ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    this.ctx = new AudioCtx();

    // Subtle soft compressor keeps peaks crisp and clean
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.ratio.value = 3.5;
    comp.attack.value = 0.002;
    comp.release.value = 0.08;
    comp.connect(this.ctx.destination);

    this.master = this.ctx.createGain();
    this.master.gain.value = this.enabled ? 0.85 : 0.0;
    this.master.connect(comp);

    // Subtle outdoor court slapback echo (fence / seawall reflections at 44ms & 96ms)
    this.echoIn = this.ctx.createGain();
    this.echoIn.gain.value = 0.24;
    const d1 = this.ctx.createDelay(0.25);
    d1.delayTime.value = 0.044;
    const lp1 = this.ctx.createBiquadFilter();
    lp1.type = 'lowpass';
    lp1.frequency.value = 2100;
    const g1 = this.ctx.createGain();
    g1.gain.value = 0.55;
    this.echoIn.connect(d1);
    d1.connect(lp1);
    lp1.connect(g1);
    g1.connect(this.master);

    const d2 = this.ctx.createDelay(0.25);
    d2.delayTime.value = 0.096;
    const lp2 = this.ctx.createBiquadFilter();
    lp2.type = 'lowpass';
    lp2.frequency.value = 1400;
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.28;
    this.echoIn.connect(d2);
    d2.connect(lp2);
    lp2.connect(g2);
    g2.connect(this.master);

    // 1.0s noise buffer for paddle transients and coastal breeze
    const len = Math.floor(this.ctx.sampleRate * 1.0);
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const ch = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i += 1) ch[i] = Math.random() * 2 - 1;
    return true;
  }

  unlock(enableNow = true) {
    if (!this._ensureContext()) return false;
    this.unlocked = true;
    if (this.ctx.state !== 'running' && this.ctx.state !== 'closed') {
      this.ctx.resume().catch(() => {});
    }
    if (enableNow) this.setEnabled(true);
    return true;
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    if (!this.ctx && this.enabled) this._ensureContext();
    if (this.ctx && this.enabled && this.ctx.state !== 'running' && this.ctx.state !== 'closed') {
      this.ctx.resume().catch(() => {});
    }
    if (this.master && this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(this.enabled ? 0.85 : 0.0001, now, 0.025);
    }
    if (!this.enabled) this.setAmbientPlaying(false);
  }

  setAmbientPlaying(playing) {
    if (!this.ctx || !this.enabled || !playing) {
      if (this.airGain && this.ctx) {
        this.airGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
      }
      return;
    }
    if (!this.airNode) {
      // Soft late-afternoon coastal surf/breeze bed
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 340;
      filt.Q.value = 0.55;
      const g = this.ctx.createGain();
      g.gain.value = 0.0001;
      src.connect(filt);
      filt.connect(g);
      g.connect(this.master);
      src.start();
      this.airNode = src;
      this.airGain = g;
    }
    this.airGain.gain.setTargetAtTime(0.024, this.ctx.currentTime, 0.22);
  }

  playEvent(ev, opts = {}) {
    if (!this.enabled || !this.unlocked || !this.ctx || this.ctx.state !== 'running') return;
    const slowScale = opts.slowMo ? 0.86 : 1.0;
    if (ev.kind === 'hit') this._paddlePop(ev.shotType, ev.pos, slowScale);
    else if (ev.kind === 'bounce') this._courtBounce(ev.pos, slowScale);
    else if (ev.kind === 'net') this._netClip(ev.pos, slowScale);
  }

  _route(pos) {
    const bus = this.ctx.createGain();
    bus.gain.value = 1.0;
    if (pos && this.ctx.createStereoPanner) {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.72, Math.min(0.72, (pos[0] || 0) / 11));
      bus.connect(panner);
      panner.connect(this.master);
      panner.connect(this.echoIn);
    } else {
      bus.connect(this.master);
      bus.connect(this.echoIn);
    }
    return bus;
  }

  _paddlePop(shotType, pos, pitchScale = 1.0) {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dest = this._route(pos);
    const distAtten = pos && pos[1] > 0 ? 0.72 : 1.0;

    // Distinct, unmistakable outdoor pickleball "POCK / TOK!" per shot type
    const profiles = {
      'serve':    { f0: 710, f1: 350, f2: 1460, gain: 0.62, dur: 0.056, click: 0.44 },
      'return':   { f0: 750, f1: 380, f2: 1520, gain: 0.58, dur: 0.054, click: 0.42 },
      'drop':     { f0: 810, f1: 440, f2: 1620, gain: 0.44, dur: 0.044, click: 0.28 },
      'dink':     { f0: 880, f1: 500, f2: 1740, gain: 0.36, dur: 0.038, click: 0.24 },
      'reset':    { f0: 830, f1: 460, f2: 1660, gain: 0.40, dur: 0.042, click: 0.27 },
      'lob':      { f0: 770, f1: 410, f2: 1540, gain: 0.42, dur: 0.048, click: 0.25 },
      'speed-up': { f0: 980, f1: 410, f2: 1960, gain: 0.78, dur: 0.062, click: 0.60 },
      'put-away': { f0: 1020, f1: 390, f2: 2040, gain: 0.82, dur: 0.064, click: 0.62 },
    };
    const p = profiles[shotType] || profiles.dink;

    // 1. Primary hollow polymer core "tok" (rapid pitch drop gives woody/plastic pop!)
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(p.f0 * pitchScale, now);
    osc1.frequency.exponentialRampToValueAtTime(p.f1 * pitchScale, now + p.dur);
    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(p.gain * distAtten, now + 0.002);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
    osc1.connect(g1);
    g1.connect(dest);
    osc1.start(now);
    osc1.stop(now + p.dur + 0.01);

    // 2. Secondary hollow-ball cavity ring (~1.5-2.0 kHz — the signature pickleball ping!)
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(p.f2 * pitchScale, now);
    osc2.frequency.exponentialRampToValueAtTime(p.f2 * 0.76 * pitchScale, now + p.dur * 0.65);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(p.gain * 0.34 * distAtten, now + 0.0015);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + p.dur * 0.68);
    osc2.connect(g2);
    g2.connect(dest);
    osc2.start(now);
    osc2.stop(now + p.dur + 0.01);

    // 3. Sharp carbon paddle-face crack transient (bandpass 2.3 kHz)
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2350 * pitchScale;
    bp.Q.value = 2.0;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(p.click * distAtten, now + 0.0012);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(dest);
    noise.start(now);
    noise.stop(now + 0.025);
  }

  _courtBounce(pos, pitchScale = 1.0) {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dest = this._route(pos);
    const distAtten = pos && pos[1] > 0 ? 0.64 : 0.90;

    // Crisp dry acrylic-court bounce "tik"
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1320 * pitchScale, now);
    osc.frequency.exponentialRampToValueAtTime(700 * pitchScale, now + 0.028);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.24 * distAtten, now + 0.0015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.030);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.036);

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.value = 3200;
    hp.Q.value = 1.6;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.14 * distAtten, now + 0.001);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.011);
    noise.connect(hp);
    hp.connect(ng);
    ng.connect(dest);
    noise.start(now);
    noise.stop(now + 0.018);
  }

  _netClip(pos, pitchScale = 1.0) {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dest = this._route(pos);

    // Unmistakable dull vinyl-tape slap + soft mesh rustle
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(255 * pitchScale, now);
    osc.frequency.exponentialRampToValueAtTime(92 * pitchScale, now + 0.11);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.46, now + 0.0025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.115);
    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.13);

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1100;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.30, now + 0.003);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    noise.connect(lp);
    lp.connect(ng);
    ng.connect(dest);
    noise.start(now);
    noise.stop(now + 0.10);
  }
}
