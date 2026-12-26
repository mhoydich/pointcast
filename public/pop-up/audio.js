/**
 * Procedural tactile paper, cardstock, glue & book-spine Web Audio foley.
 * Silent until the first user gesture, with an instant mute/unmute toggle.
 * Every sound is synthesized from filtered noise bursts and warm woody/linen
 * resonances driven directly by the page's real angular velocity and angle.
 */
export class PaperAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.started = false;
    this.noiseBuffer = null;
    this.slideGain = null;
    this.slideFilter = null;
    this.lastTheta = null;
    this.lastCreakBucket = -1;
    this.lastCreaseBucket = -1;
    this.lastSettleAt = 0;
  }

  /** Must be called from a direct user gesture (pointerdown / keydown / click). */
  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended' && !this.muted) {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.72;
      this.master.connect(this.ctx.destination);

      // 3-second soft pink-ish cotton paper noise buffer
      const sr = this.ctx.sampleRate;
      const len = sr * 3;
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        // Occasional micro-fiber crinkle
        const crinkle = (Math.random() < 0.0018) ? (Math.random() * 2 - 1) * 0.9 : 0;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + b3 + b4 + b5 + white * 0.12) * 0.14 + crinkle * 0.25));
      }
      this.noiseBuffer = buf;

      // Continuous paper-whisper loop modulated by page speed
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 340;

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1450;
      bp.Q.value = 0.9;
      this.slideFilter = bp;

      const g = this.ctx.createGain();
      g.gain.value = 0;
      this.slideGain = g;

      src.connect(hp);
      hp.connect(bp);
      bp.connect(g);
      g.connect(this.master);
      src.start();
      this.started = true;
    } catch {
      this.ctx = null;
    }
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (this.master && this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.72, now, 0.03);
    }
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') {
      this.ctx.suspend().catch(() => {});
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended' && !this.muted) {
      this.ctx.resume().catch(() => {});
    }
  }

  /**
   * Update continuous paper foley from current spread opening angle theta (radians)
   * and frame dt (seconds).
   */
  update(theta, dt) {
    if (!this.started || !this.ctx || this.ctx.state !== 'running') {
      this.lastTheta = theta;
      return;
    }
    if (this.lastTheta === null) {
      this.lastTheta = theta;
      return;
    }
    const delta = theta - this.lastTheta;
    this.lastTheta = theta;
    const speed = Math.min(8, Math.abs(delta) / Math.max(0.008, dt));
    const now = this.ctx.currentTime;

    // 1. Continuous paper-on-paper & air-whisper rustle
    const targetGain = speed > 0.035 ? Math.min(0.36, Math.pow(speed * 0.22, 0.85) * 0.24) : 0;
    const targetFreq = 950 + Math.min(2200, speed * 540) + Math.sin(theta) * 320;
    this.slideGain.gain.setTargetAtTime(targetGain, now, 0.035);
    this.slideFilter.frequency.setTargetAtTime(targetFreq, now, 0.045);

    // 2. Book spine linen/glue creak near opening/closing hinges (~18 deg and ~162 deg)
    const deg = (theta * 180) / Math.PI;
    const creakZone = deg < 26 ? 0 : (deg > 154 ? 2 : 1);
    if (creakZone !== this.lastCreakBucket && speed > 0.12) {
      this.lastCreakBucket = creakZone;
      this.playSpineCreak(Math.min(1, 0.4 + speed * 0.2));
    }

    // 3. Pleated-paper crisp fold rustle as fireworks fan unfolds across 45°, 85°, 120°, 150°
    const pleatBucket = Math.floor(deg / 34);
    if (pleatBucket !== this.lastCreaseBucket && speed > 0.08 && deg > 15 && deg < 172) {
      this.lastCreaseBucket = pleatBucket;
      this.playPaperPleatSnap(Math.min(1, 0.35 + speed * 0.18), 1100 + pleatBucket * 240);
    }

    // 4. Soft cardstock settle thump when arriving flat open or closed
    if ((deg > 177 || deg < 3) && speed > 0.25 && now - this.lastSettleAt > 0.35) {
      this.lastSettleAt = now;
      this.playCardSettle(deg < 10 ? 0.85 : 0.65);
    }
  }

  /** Warm bookbinding linen & dry-glue spine creak */
  playSpineCreak(intensity = 0.6) {
    if (!this.ctx || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    // Short resonant woody/board pulse
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(148 + Math.random() * 24, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.14);

    const f = this.ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 260;
    f.Q.value = 3.2;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.075 * intensity, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

    osc.connect(f);
    f.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.18);

    // Dry glue fiber crackle burst
    const n = this.ctx.createBufferSource();
    n.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2400 + Math.random() * 600;
    bp.Q.value = 2.4;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.065 * intensity, now + 0.012);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    n.connect(bp);
    bp.connect(ng);
    ng.connect(this.master);
    n.start(now, Math.random() * 2.2, 0.11);
  }

  /** Crisp accordion-pleat heavy cardstock flutter */
  playPaperPleatSnap(intensity = 0.5, centerFreq = 1600) {
    if (!this.ctx || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;
    const n = this.ctx.createBufferSource();
    n.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(centerFreq, now);
    bp.frequency.exponentialRampToValueAtTime(centerFreq * 1.35, now + 0.075);
    bp.Q.value = 1.6;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.095 * intensity, now + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);

    n.connect(bp);
    bp.connect(g);
    g.connect(this.master);
    n.start(now, Math.random() * 2.3, 0.12);
  }

  /** Muted low thump + paper flutter when board settles onto linen table */
  playCardSettle(intensity = 0.7) {
    if (!this.ctx || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14 * intensity, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.12);

    // Subtle paper air-puff
    const n = this.ctx.createBufferSource();
    n.buffer = this.noiseBuffer;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1100;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.linearRampToValueAtTime(0.07 * intensity, now + 0.01);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    n.connect(lp);
    lp.connect(ng);
    ng.connect(this.master);
    n.start(now, Math.random() * 2.0, 0.14);
  }
}
