// Procedural acoustic pickleball foley via Web Audio API.
// Silent until first user gesture; obeys mute toggle and tab visibility.

export class CourtAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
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
    this.master = this.ctx.createGain();
    this.master.gain.value = this.enabled ? 0.72 : 0.0;
    this.master.connect(this.ctx.destination);

    // Pre-generate 0.5s white noise buffer for transient snaps and soft outdoor air
    const len = Math.floor(this.ctx.sampleRate * 0.5);
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const ch = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i += 1) ch[i] = Math.random() * 2 - 1;
    return true;
  }

  unlock(enableNow = true) {
    if (!this._ensureContext()) return false;
    this.unlocked = true;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (enableNow) this.setEnabled(true);
    return true;
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    if (!this.ctx && this.enabled) this._ensureContext();
    if (this.ctx && this.enabled && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.master && this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(this.enabled ? 0.72 : 0.0001, now, 0.025);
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
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuf;
      src.loop = true;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 420;
      filt.Q.value = 0.7;
      const g = this.ctx.createGain();
      g.gain.value = 0.0001;
      src.connect(filt);
      filt.connect(g);
      g.connect(this.master);
      src.start();
      this.airNode = src;
      this.airGain = g;
    }
    this.airGain.gain.setTargetAtTime(0.016, this.ctx.currentTime, 0.18);
  }

  playEvent(ev) {
    if (!this.enabled || !this.unlocked || !this.ctx || this.ctx.state !== 'running') return;
    if (ev.kind === 'hit') this._paddlePop(ev.shotType, ev.pos);
    else if (ev.kind === 'bounce') this._courtBounce(ev.pos);
    else if (ev.kind === 'net') this._netClip(ev.pos);
  }

  _panForPos(pos) {
    if (!pos || !this.ctx.createStereoPanner) return null;
    const panner = this.ctx.createStereoPanner();
    panner.pan.value = Math.max(-0.75, Math.min(0.75, (pos[0] || 0) / 11));
    panner.connect(this.master);
    return panner;
  }

  _paddlePop(shotType, pos) {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dest = this._panForPos(pos) || this.master;
    const distAtten = pos && pos[1] > 0 ? 0.68 : 1.0;

    // Characteristic hollow polypropylene pickleball "tok / pop"
    const profiles = {
      'serve':    { f0: 660, f1: 310, gain: 0.44, dur: 0.065, click: 0.28 },
      'return':   { f0: 710, f1: 340, gain: 0.42, dur: 0.062, click: 0.26 },
      'drop':     { f0: 760, f1: 390, gain: 0.30, dur: 0.052, click: 0.18 },
      'dink':     { f0: 840, f1: 460, gain: 0.24, dur: 0.044, click: 0.15 },
      'reset':    { f0: 790, f1: 420, gain: 0.27, dur: 0.048, click: 0.18 },
      'lob':      { f0: 730, f1: 370, gain: 0.28, dur: 0.055, click: 0.16 },
      'speed-up': { f0: 940, f1: 360, gain: 0.56, dur: 0.068, click: 0.38 },
      'put-away': { f0: 980, f1: 340, gain: 0.60, dur: 0.070, click: 0.40 },
    };
    const p = profiles[shotType] || profiles.dink;

    // 1. Hollow plastic shell resonance
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(p.f0, now);
    osc.frequency.exponentialRampToValueAtTime(p.f1, now + p.dur);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(p.gain * distAtten, now + 0.003);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);

    osc.connect(oscGain);
    oscGain.connect(dest);
    osc.start(now);
    osc.stop(now + p.dur + 0.01);

    // 2. Crisp paddle-face contact transient
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1750;
    bp.Q.value = 2.4;

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(p.click * distAtten, now + 0.0015);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(dest);
    noise.start(now);
    noise.stop(now + 0.03);
  }

  _courtBounce(pos) {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dest = this._panForPos(pos) || this.master;
    const distAtten = pos && pos[1] > 0 ? 0.62 : 0.88;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1240, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.032);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.18 * distAtten, now + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.034);

    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  _netClip(pos) {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const dest = this._panForPos(pos) || this.master;

    // Muffled vinyl tape thud + slight mesh rattle
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.09);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.32, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + 0.11);

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuf;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 950;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.22, now + 0.004);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    noise.connect(lp);
    lp.connect(ng);
    ng.connect(dest);
    noise.start(now);
    noise.stop(now + 0.09);
  }
}
