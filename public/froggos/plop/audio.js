// Froggo Plop · Flow Set — 5-Stem Living Pond Song + Hyper-Tactile Web Audio SFX
// Every toy gesture feels physically real AND smoothly layers a lush ambient pond song:
// Stem 0: Warm Rhodes Pad (unlocked on Snap)
// Stem 1: Kalimba Pluck Loop (planted by your gestures!)
// Stem 2: Soft Pond Shaker & Brush (unlocked on Slice)
// Stem 3: Deep Warm Sub-Bass Pluck (unlocked on Ripple)
// Stem 4: Shimmering Bell Choir Harmonics (unlocked on Orbit)

export const SCALE = [
  { name: 'C4', freq: 261.63, color: '#9BD1A5' },
  { name: 'D4', freq: 293.66, color: '#F9C76B' },
  { name: 'E4', freq: 329.63, color: '#F48B8E' },
  { name: 'G4', freq: 392.00, color: '#82B8F8' },
  { name: 'A4', freq: 440.00, color: '#C6B1FA' },
  { name: 'C5', freq: 523.25, color: '#7AD0C7' },
  { name: 'D5', freq: 587.33, color: '#F7A678' },
  { name: 'E5', freq: 659.25, color: '#B8E086' },
];

export class FlowAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.delay = null;
    this.noiseBuf = null;
    this.sandGain = null;
    this.sandFilter = null;
    this.muted = false;

    // Living 8-step musical loop + 5 progressive flow stems
    this.slots = new Array(8).fill(null);
    this.writeCursor = 0;
    this.playhead = 0;
    this.bpm = 88; // relaxed hypnotic flow tempo
    this.loopRunning = true;
    this.stemsUnlocked = 1; // 1..5 as you flow through toys!
    this.vinylRate = 1.0; // modulated live by Toy 5 (Orbit Vinyl)!
    this.timer = null;

    this.onStep = null;
    this.onSlotsChange = null;
    this.onStemsChange = null;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();

      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.78;

      // Soft master warm lowpass so everything feels dreamy & never harsh
      const warmth = this.ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.value = 6800;

      // Lush tape echo
      this.delay = this.ctx.createDelay(0.75);
      this.delay.delayTime.value = 0.34;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.28;
      const df = this.ctx.createBiquadFilter();
      df.type = 'lowpass';
      df.frequency.value = 2100;
      this.delay.connect(df);
      df.connect(fb);
      fb.connect(this.delay);
      df.connect(warmth);

      warmth.connect(this.master);
      this.master.connect(this.ctx.destination);
      this.warmth = warmth;

      this._buildNoiseBuffer();
      this._initContinuousSlice();
      this._startSequencer();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _buildNoiseBuffer() {
    const sr = this.ctx.sampleRate;
    const len = sr * 2;
    const buf = this.ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.950 * b2 + w * 0.048;
      d[i] = (b0 + b1 + b2 + w * 0.14) * 1.4;
    }
    this.noiseBuf = buf;
  }

  _initContinuousSlice() {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;

    this.sandFilter = this.ctx.createBiquadFilter();
    this.sandFilter.type = 'bandpass';
    this.sandFilter.frequency.value = 1700;
    this.sandFilter.Q.value = 1.1;

    this.sandGain = this.ctx.createGain();
    this.sandGain.gain.value = 0;

    src.connect(this.sandFilter);
    this.sandFilter.connect(this.sandGain);
    this.sandGain.connect(this.warmth);
    src.start();
  }

  setSandVelocity(speed) {
    if (!this.ctx || !this.sandGain) return;
    const now = this.ctx.currentTime;
    const norm = Math.min(1, Math.max(0, speed / 28));
    this.sandGain.gain.setTargetAtTime(norm * 0.22, now, 0.025);
    this.sandFilter.frequency.setTargetAtTime(1100 + norm * 2500, now, 0.03);
  }

  setVinylRate(rate) {
    this.vinylRate = Math.max(0.55, Math.min(1.65, rate));
  }

  unlockStem(count) {
    const next = Math.max(this.stemsUnlocked, Math.min(5, count));
    if (next !== this.stemsUnlocked) {
      this.stemsUnlocked = next;
      this.onStemsChange?.(this.stemsUnlocked);
    }
  }

  setMuted(flag) {
    this.muted = flag;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(flag ? 0 : 0.78, this.ctx.currentTime, 0.02);
    }
  }

  toggleLoop() {
    this.loopRunning = !this.loopRunning;
    return this.loopRunning;
  }

  clearLoop() {
    this.slots.fill(null);
    this.writeCursor = 0;
    this.onSlotsChange?.(this.slots);
  }

  randomizeLoop() {
    this.ensure();
    const pattern = [0, 2, 4, 5, 3, 4, 7, 5];
    for (let i = 0; i < 8; i++) {
      this.slots[i] = Math.random() < 0.85
        ? { noteIdx: pattern[i], timbre: i % 2 ? 'kalimba' : 'bell', color: SCALE[pattern[i]].color }
        : null;
    }
    this.onSlotsChange?.(this.slots);
  }

  plantNote(noteIdx, timbre = 'kalimba') {
    this.ensure();
    const idx = ((noteIdx % SCALE.length) + SCALE.length) % SCALE.length;
    this.slots[this.writeCursor] = {
      noteIdx: idx,
      timbre,
      color: SCALE[idx].color,
    };
    const at = this.writeCursor;
    this.writeCursor = (this.writeCursor + 1) % 8;
    this.onSlotsChange?.(this.slots, at);
    return SCALE[idx];
  }

  _startSequencer() {
    if (this.timer) clearInterval(this.timer);
    const stepMs = (60 / this.bpm / 2) * 1000;
    this.timer = setInterval(() => {
      if (!this.loopRunning || !this.ctx || this.ctx.state !== 'running') return;
      const step = this.playhead;
      const slot = this.slots[step];
      const hasAnyNote = this.slots.some(Boolean);

      // Stem 0: Dreamy Warm Rhodes Pad on step 0 & step 4 once any note is planted
      if (hasAnyNote && (step === 0 || step === 4)) {
        const chord = step === 0 ? [261.63, 329.63, 392.0, 493.88] : [220.0, 261.63, 329.63, 392.0];
        this._playPadChord(chord, 0.055);
      }

      // Stem 1: Planted user melody notes
      if (slot) {
        this._playMelodyVoice(slot.noteIdx, slot.timbre, 0.44);
      }

      // Stem 2: Soft pond shaker on off-beats once unlocked (>=2)
      if (hasAnyNote && this.stemsUnlocked >= 2 && step % 2 === 1) {
        this._playShaker(step === 3 || step === 7 ? 0.055 : 0.032);
      }

      // Stem 3: Warm rounded sub-bass pluck on steps 0, 3, 6 once unlocked (>=3)
      if (hasAnyNote && this.stemsUnlocked >= 3 && (step === 0 || step === 3 || step === 6)) {
        const bassFreq = step === 0 ? 130.81 : step === 3 ? 146.83 : 110.0;
        this._playBass(bassFreq * this.vinylRate, 0.16);
      }

      // Stem 4: High sparkling bell harmony on steps 2 & 7 once unlocked (>=4)
      if (hasAnyNote && this.stemsUnlocked >= 4 && (step === 2 || step === 7)) {
        const hi = step === 2 ? 5 : 7;
        this._playMelodyVoice(hi, 'bell', 0.22);
      }

      this.onStep?.(step, slot);
      this.playhead = (this.playhead + 1) % 8;
    }, stepMs);
  }

  // ---------- TACTILE TOY SFX ----------

  // 1. Crisp artisan chocolate bar SNAP!
  playSnap(noteIdx = 0) {
    this.ensure();
    const now = this.ctx.currentTime;
    // Short crisp snap transient (bandpassed noise click)
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2900, now);
    bp.Q.value = 1.8;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.42, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(this.warmth);
    src.start(now);
    src.stop(now + 0.05);

    // Woody cocoa marimba body
    const idx = ((noteIdx % SCALE.length) + SCALE.length) % SCALE.length;
    this._playMelodyVoice(idx, 'wood', 0.85);
    this.plantNote(idx, 'wood');
    return SCALE[idx];
  }

  // 2. Juicy domed dew-bubble POP!
  playBubblePop(noteIdx = 2, pitchBoost = 1.0) {
    this.ensure();
    const now = this.ctx.currentTime;
    const idx = ((noteIdx % SCALE.length) + SCALE.length) % SCALE.length;
    const f = SCALE[idx].freq * pitchBoost;

    // Classic plop upward bubble chirp
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f * 0.68, now);
    osc.frequency.exponentialRampToValueAtTime(f * 2.15, now + 0.045);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.28, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(g);
    g.connect(this.warmth);
    osc.start(now);
    osc.stop(now + 0.1);

    this._playMelodyVoice(idx, 'kalimba', 0.72);
    this.plantNote(idx, 'kalimba');
    return SCALE[idx];
  }

  // 3. Kinetic sand clean slab drop thud + warm pluck
  playSliceDrop(noteIdx = 1) {
    this.ensure();
    const now = this.ctx.currentTime;
    const idx = ((noteIdx % SCALE.length) + SCALE.length) % SCALE.length;
    // Soft plush thump
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.11);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.26, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(g);
    g.connect(this.warmth);
    osc.start(now);
    osc.stop(now + 0.15);

    this._playMelodyVoice(idx, 'kalimba', 0.78);
    this.plantNote(idx, 'kalimba');
    return SCALE[idx];
  }

  // 4. Zen water drop + shimmering lotus bell chime
  playRippleBell(noteIdx = 4, waterDrop = true) {
    this.ensure();
    const now = this.ctx.currentTime;
    const idx = ((noteIdx % SCALE.length) + SCALE.length) % SCALE.length;
    if (waterDrop) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(1080, now + 0.055);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
      osc.connect(g);
      g.connect(this.warmth);
      osc.start(now);
      osc.stop(now + 0.085);
    }
    this._playMelodyVoice(idx, 'bell', 0.8);
    this.plantNote(idx, 'bell');
    return SCALE[idx];
  }

  // 5. Vinyl charm pluck (pitch-shifted by live vinyl spin speed!)
  playVinylCharm(noteIdx = 0) {
    this.ensure();
    const idx = ((noteIdx % SCALE.length) + SCALE.length) % SCALE.length;
    this._playMelodyVoice(idx, 'bell', 0.78);
    this.plantNote(idx, 'bell');
    return SCALE[idx];
  }

  playFlowCompleteChord() {
    this.ensure();
    [0, 2, 4, 5, 7].forEach((n, i) => {
      setTimeout(() => this._playMelodyVoice(n, 'bell', 0.42), i * 68);
    });
  }

  playBuddyChirp() {
    this.ensure();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.055);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.13);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(g);
    g.connect(this.warmth);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  // ---------- INTERNAL SYNTH VOICES ----------
  _playPadChord(freqs, vol) {
    const now = this.ctx.currentTime;
    freqs.forEach((f) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f * this.vinylRate, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(vol, now + 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      osc.connect(g);
      g.connect(this.warmth);
      osc.start(now);
      osc.stop(now + 1.5);
    });
  }

  _playShaker(vol) {
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5200;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.warmth);
    src.start(now);
    src.stop(now + 0.065);
  }

  _playBass(freq, vol) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    osc.connect(g);
    g.connect(this.warmth);
    osc.start(now);
    osc.stop(now + 0.45);
  }

  _playMelodyVoice(noteIdx, timbre, vol = 0.7) {
    if (!this.ctx || !this.warmth) return;
    const now = this.ctx.currentTime;
    const baseFreq = (SCALE[noteIdx]?.freq || 261.63) * this.vinylRate;

    if (timbre === 'wood') {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * 1.03, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.03);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.24 * vol, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      osc.connect(g);
      g.connect(this.warmth);
      g.connect(this.delay);
      osc.start(now);
      osc.stop(now + 0.28);
      return;
    }

    if (timbre === 'bell') {
      [
        { m: 1.0, a: 0.20, d: 1.05 },
        { m: 2.01, a: 0.09, d: 0.72 },
        { m: 3.03, a: 0.04, d: 0.44 },
      ].forEach((p) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq * 2 * p.m, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(p.a * vol, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.d);
        osc.connect(g);
        g.connect(this.warmth);
        g.connect(this.delay);
        osc.start(now);
        osc.stop(now + p.d + 0.04);
      });
      return;
    }

    // Warm kalimba pluck
    const osc = this.ctx.createOscillator();
    const over = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const og = this.ctx.createGain();
    osc.type = 'sine';
    over.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq * 2, now);
    over.frequency.setValueAtTime(baseFreq * 4, now);
    og.gain.value = 0.14;

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.21 * vol, now + 0.007);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

    osc.connect(g);
    over.connect(og);
    og.connect(g);
    g.connect(this.warmth);
    g.connect(this.delay);

    osc.start(now);
    over.start(now);
    osc.stop(now + 0.5);
    over.stop(now + 0.5);
  }
}
