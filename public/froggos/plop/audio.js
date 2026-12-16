// Tactile Web Audio synthesizer & 8-note plop.toys-style musical garden sequencer

const PENTATONIC = [
  { name: 'C4', freq: 261.63, color: '#98C9A3' },
  { name: 'D4', freq: 293.66, color: '#F6BD60' },
  { name: 'E4', freq: 329.63, color: '#F28482' },
  { name: 'G4', freq: 392.00, color: '#84B6F4' },
  { name: 'A4', freq: 440.00, color: '#C8B6FF' },
  { name: 'C5', freq: 523.25, color: '#76C7C0' },
  { name: 'D5', freq: 587.33, color: '#F7A072' },
  { name: 'E5', freq: 659.25, color: '#B5DE84' },
];

export class PlopAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.delay = null;
    this.delayFeedback = null;
    this.sandGain = null;
    this.sandFilter = null;
    this.muted = false;

    // 8-note plop.toys garden loop
    this.slots = new Array(8).fill(null); // { noteIdx, timbre, color, froggoId }
    this.writeCursor = 0;
    this.playhead = 0;
    this.loopRunning = true;
    this.bpm = 104;
    this.timer = null;
    this.onStep = null;
    this.onSlotsChange = null;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.72;

      // Warm tape-like gentle stereo-ish echo
      this.delay = this.ctx.createDelay(0.6);
      this.delay.delayTime.value = 0.28;
      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.24;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 2400;

      this.delay.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delay);
      delayFilter.connect(this.master);

      this.master.connect(this.ctx.destination);
      this._initSandNoise();
      this._startLoop();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _initSandNoise() {
    const sr = this.ctx.sampleRate;
    const len = sr * 2;
    const buf = this.ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      // Soft pink-ish grain
      last = (last + 0.08 * w) / 1.08;
      data[i] = last * 2.2 + w * 0.22;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    this.sandFilter = this.ctx.createBiquadFilter();
    this.sandFilter.type = 'bandpass';
    this.sandFilter.frequency.value = 1800;
    this.sandFilter.Q.value = 0.9;

    this.sandGain = this.ctx.createGain();
    this.sandGain.gain.value = 0;

    src.connect(this.sandFilter);
    this.sandFilter.connect(this.sandGain);
    this.sandGain.connect(this.master);
    src.start();
  }

  setSandVelocity(speed) {
    if (!this.ctx || !this.sandGain) return;
    const now = this.ctx.currentTime;
    const clamped = Math.min(1, Math.max(0, speed / 34));
    const targetGain = clamped * 0.16;
    const targetFreq = 1100 + clamped * 2200;
    this.sandGain.gain.setTargetAtTime(targetGain, now, 0.03);
    this.sandFilter.frequency.setTargetAtTime(targetFreq, now, 0.04);
  }

  setMuted(flag) {
    this.muted = flag;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(flag ? 0 : 0.72, this.ctx.currentTime, 0.02);
    }
  }

  toggleLoop() {
    this.loopRunning = !this.loopRunning;
    return this.loopRunning;
  }

  clearLoop() {
    this.slots.fill(null);
    this.writeCursor = 0;
    if (this.onSlotsChange) this.onSlotsChange(this.slots);
  }

  randomizeLoop() {
    this.ensure();
    const timbres = ['squish', 'petal', 'jelly', 'chime'];
    for (let i = 0; i < 8; i++) {
      if (Math.random() < 0.78) {
        const noteIdx = Math.floor(Math.random() * PENTATONIC.length);
        this.slots[i] = {
          noteIdx,
          timbre: timbres[i % timbres.length],
          color: PENTATONIC[noteIdx].color,
        };
      } else {
        this.slots[i] = null;
      }
    }
    if (this.onSlotsChange) this.onSlotsChange(this.slots);
  }

  plantNote(noteIdx, timbre = 'squish', froggoId = null) {
    this.ensure();
    const idx = ((noteIdx % PENTATONIC.length) + PENTATONIC.length) % PENTATONIC.length;
    this.slots[this.writeCursor] = {
      noteIdx: idx,
      timbre,
      color: PENTATONIC[idx].color,
      froggoId,
    };
    const plantedAt = this.writeCursor;
    this.writeCursor = (this.writeCursor + 1) % 8;
    if (this.onSlotsChange) this.onSlotsChange(this.slots, plantedAt);
    return PENTATONIC[idx];
  }

  _startLoop() {
    if (this.timer) clearInterval(this.timer);
    const stepMs = (60 / this.bpm / 2) * 1000; // gentle eighth-note pulse
    this.timer = setInterval(() => {
      if (!this.loopRunning || !this.ctx || this.ctx.state !== 'running') return;
      const slot = this.slots[this.playhead];
      if (slot) {
        this._playVoice(slot.noteIdx, slot.timbre, 0.42);
      }
      if (this.onStep) this.onStep(this.playhead, slot);
      this.playhead = (this.playhead + 1) % 8;
    }, stepMs);
  }

  playSquish(noteIdx = 0, intensity = 0.8, plant = true) {
    this.ensure();
    const idx = ((noteIdx % PENTATONIC.length) + PENTATONIC.length) % PENTATONIC.length;
    this._playVoice(idx, 'squish', Math.min(1, 0.55 + intensity * 0.45));
    if (plant) this.plantNote(idx, 'squish');
    return PENTATONIC[idx];
  }

  playPetalPop(noteIdx = 2, plant = true) {
    this.ensure();
    const idx = ((noteIdx % PENTATONIC.length) + PENTATONIC.length) % PENTATONIC.length;
    this._playVoice(idx, 'petal', 0.82);
    if (plant) this.plantNote(idx, 'petal');
    return PENTATONIC[idx];
  }

  playBloomChord() {
    this.ensure();
    [0, 2, 4, 5].forEach((n, i) => {
      setTimeout(() => this._playVoice(n, 'chime', 0.45), i * 55);
    });
  }

  playJellyWobble(noteIdx = 1, energy = 0.8, plant = true) {
    this.ensure();
    const idx = ((noteIdx % PENTATONIC.length) + PENTATONIC.length) % PENTATONIC.length;
    this._playVoice(idx, 'jelly', Math.min(1, 0.5 + energy * 0.5));
    if (plant) this.plantNote(idx, 'jelly');
    return PENTATONIC[idx];
  }

  playChime(noteIdx = 4, plant = true) {
    this.ensure();
    const idx = ((noteIdx % PENTATONIC.length) + PENTATONIC.length) % PENTATONIC.length;
    this._playVoice(idx, 'chime', 0.78);
    if (plant) this.plantNote(idx, 'chime');
    return PENTATONIC[idx];
  }

  playPebble(noteIdx = 3, plant = true) {
    this.ensure();
    const idx = ((noteIdx % PENTATONIC.length) + PENTATONIC.length) % PENTATONIC.length;
    this._playVoice(idx, 'pebble', 0.75);
    if (plant) this.plantNote(idx, 'pebble');
    return PENTATONIC[idx];
  }

  // Cute frog-ribbit chime for offline buddy reactions
  playBuddyChirp() {
    this.ensure();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(510, now + 0.06);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.19);
  }

  _playVoice(noteIdx, timbre, vol = 0.7) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const note = PENTATONIC[noteIdx] || PENTATONIC[0];
    const freq = note.freq;

    if (timbre === 'squish') {
      // Mochi marimba-plop: quick upward pitch bend + woody sine body
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      overtone.type = 'triangle';
      osc.frequency.setValueAtTime(freq * 0.72, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.06, now + 0.045);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.14);
      overtone.frequency.setValueAtTime(freq * 2.0, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.26 * vol, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      const og = this.ctx.createGain();
      og.gain.value = 0.14;
      osc.connect(g);
      overtone.connect(og);
      og.connect(g);
      g.connect(this.master);
      g.connect(this.delay);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 0.45);
      overtone.stop(now + 0.45);
      return;
    }

    if (timbre === 'petal') {
      // Bubble pop + bright kalimba pluck
      const pop = this.ctx.createOscillator();
      const pg = this.ctx.createGain();
      pop.type = 'sine';
      pop.frequency.setValueAtTime(freq * 1.4, now);
      pop.frequency.exponentialRampToValueAtTime(freq * 2.8, now + 0.032);
      pg.gain.setValueAtTime(0.0001, now);
      pg.gain.linearRampToValueAtTime(0.2 * vol, now + 0.005);
      pg.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      pop.connect(pg);
      pg.connect(this.master);
      pop.start(now);
      pop.stop(now + 0.07);

      const kal = this.ctx.createOscillator();
      const kg = this.ctx.createGain();
      kal.type = 'triangle';
      kal.frequency.setValueAtTime(freq * 2, now);
      kg.gain.setValueAtTime(0.0001, now);
      kg.gain.linearRampToValueAtTime(0.18 * vol, now + 0.008);
      kg.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      kal.connect(kg);
      kg.connect(this.master);
      kg.connect(this.delay);
      kal.start(now);
      kal.stop(now + 0.58);
      return;
    }

    if (timbre === 'jelly') {
      // Wobble-vibrato rubbery sine
      const osc = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const g = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 0.85, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.08);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(11.5, now);
      lfoGain.gain.setValueAtTime(freq * 0.09, now);
      lfoGain.gain.exponentialRampToValueAtTime(0.5, now + 0.55);

      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.28 * vol, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

      osc.connect(g);
      g.connect(this.master);
      g.connect(this.delay);

      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.65);
      lfo.stop(now + 0.65);
      return;
    }

    if (timbre === 'chime') {
      // Shimmering glass bell with subtle inharmonic partial (PointCast Bell Choir nod!)
      const partials = [
        { mult: 1.0, amp: 0.22, dec: 1.15 },
        { mult: 2.02, amp: 0.11, dec: 0.85 },
        { mult: 3.04, amp: 0.05, dec: 0.55 },
      ];
      partials.forEach((p) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 2 * p.mult, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(p.amp * vol, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + p.dec);
        osc.connect(g);
        g.connect(this.master);
        g.connect(this.delay);
        osc.start(now);
        osc.stop(now + p.dec + 0.04);
      });
      return;
    }

    // Pebble / warm wooden knock
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.5, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.04);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.22 * vol, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
    osc.connect(g);
    g.connect(this.master);
    g.connect(this.delay);
    osc.start(now);
    osc.stop(now + 0.28);
  }
}

export { PENTATONIC };
