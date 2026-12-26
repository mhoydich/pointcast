/**
 * Procedural Web Audio API coastal soundscape for Glide.
 * Silent until `unlock()` is invoked from a user gesture.
 * All voices are synthesized organically with smooth parameter transitions.
 */

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Generates a seamless stereo pink-brown noise buffer with crossfaded wraparound.
 */
function createSeamlessNoiseBuffer(ctx, durationSec = 6, warmth = 0.65) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const fadeSamples = Math.floor(sampleRate * 0.25);
  const totalGen = length + fadeSamples;
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const raw = new Float32Array(totalGen);
    // Paul Kellet pink filter + leaky integrator for warm coastal spectrum
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let brown = 0;

    for (let i = 0; i < totalGen; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.085;
      b6 = white * 0.115926;

      brown = (brown + white * 0.045) * 0.985;
      raw[i] = pink * (1 - warmth) + brown * warmth * 1.9;
    }

    const out = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      if (i < fadeSamples) {
        const t = i / fadeSamples;
        // Equal-power crossfade between tail and head for zero loop click
        const a = Math.sin(t * Math.PI * 0.5);
        const b = Math.cos(t * Math.PI * 0.5);
        out[i] = raw[i] * a + raw[length + i] * b;
      } else {
        out[i] = raw[i];
      }
    }
  }

  return buffer;
}

/**
 * Generates a short mono pink/white burst buffer for wing flaps, splashes, and crackles.
 */
function createBurstNoiseBuffer(ctx, durationSec = 1.5) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < length; i++) {
    const w = Math.random() * 2 - 1;
    b0 = 0.997 * b0 + w * 0.055;
    b1 = 0.985 * b1 + w * 0.095;
    b2 = 0.950 * b2 + w * 0.195;
    data[i] = (b0 + b1 + b2 + w * 0.28) * 0.45;
  }
  return buffer;
}

export class GlideAudio {
  constructor() {
    this._ctx = null;
    this._unlocked = false;
    this._muted = false;
    this._suspendedByTab = false;
    this._masterGain = null;
    this._masterTarget = 0.82;

    this._pinkBuffer = null;
    this._burstBuffer = null;

    // Continuous voice nodes
    this._windLowFilter = null;
    this._windLowGain = null;
    this._windHighFilter = null;
    this._windHighGain = null;

    this._surfLowFilter = null;
    this._surfLowGain = null;
    this._surfFoamFilter = null;
    this._surfFoamGain = null;

    this._jetRumbleFilter = null;
    this._jetRumbleGain = null;
    this._jetHumGain = null;
    this._jetOsc1 = null;
    this._jetOsc2 = null;

    this._fireBedGain = null;

    // Organic timers & phase
    this._elapsed = 0;
    this._buoyTimer = 2.0;
    this._crackleTimer = 0.15;
  }

  /**
   * Unlocks and builds the Web Audio graph on the first user gesture.
   */
  unlock() {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this._ctx) {
      this._ctx = new AudioCtx();
      this._buildGraph();
    }

    if (this._ctx.state === 'suspended' && !this._suspendedByTab) {
      this._ctx.resume().catch(() => {});
    }

    this._unlocked = true;
    this._applyMasterGain(0.25);
    return true;
  }

  setMuted(muted) {
    this._muted = Boolean(muted);
    this._applyMasterGain(0.12);
  }

  toggleMute() {
    this.setMuted(!this._muted);
    return this._muted;
  }

  isMuted() {
    return this._muted;
  }

  isUnlocked() {
    return this._unlocked;
  }

  /**
   * Pause audio cleanly when tab loses visibility.
   */
  suspend() {
    this._suspendedByTab = true;
    if (!this._ctx) return;
    const now = this._ctx.currentTime;
    if (this._masterGain) {
      this._masterGain.gain.setTargetAtTime(0, now, 0.05);
    }
    if (this._ctx.state === 'running') {
      this._ctx.suspend().catch(() => {});
    }
  }

  /**
   * Resume audio cleanly when tab regains visibility (preserves mute state).
   */
  resume() {
    this._suspendedByTab = false;
    if (!this._ctx || !this._unlocked) return;
    if (this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }
    this._applyMasterGain(0.18);
  }

  _applyMasterGain(tau = 0.12) {
    if (!this._ctx || !this._masterGain) return;
    const now = this._ctx.currentTime;
    const target = this._unlocked && !this._muted && !this._suspendedByTab ? this._masterTarget : 0;
    this._masterGain.gain.setTargetAtTime(target, now, tau);
  }

  _buildGraph() {
    const ctx = this._ctx;
    const now = ctx.currentTime;

    // Gentle soft-knee compressor into master gain
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, now);
    compressor.knee.setValueAtTime(18, now);
    compressor.ratio.setValueAtTime(3.2, now);
    compressor.attack.setValueAtTime(0.015, now);
    compressor.release.setValueAtTime(0.22, now);

    this._masterGain = ctx.createGain();
    this._masterGain.gain.setValueAtTime(0, now);

    compressor.connect(this._masterGain);
    this._masterGain.connect(ctx.destination);
    this._bus = compressor;

    // Shared procedural noise buffers
    this._pinkBuffer = createSeamlessNoiseBuffer(ctx, 6.0, 0.52);
    this._warmBuffer = createSeamlessNoiseBuffer(ctx, 6.0, 0.82);
    this._burstBuffer = createBurstNoiseBuffer(ctx, 1.5);

    this._buildWindVoice(ctx, now);
    this._buildSurfVoice(ctx, now);
    this._buildJetVoice(ctx, now);
    this._buildFireBedVoice(ctx, now);
  }

  _createLoopingNoise(ctx, buffer, playbackRate = 1.0) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.playbackRate.setValueAtTime(playbackRate, ctx.currentTime);
    src.start(0, Math.random() * Math.max(0.1, buffer.duration - 0.1));
    return src;
  }

  _buildWindVoice(ctx, now) {
    const src = this._createLoopingNoise(ctx, this._pinkBuffer, 1.0);

    // Warm lower wind body (airspeed + bluff updraft)
    this._windLowFilter = ctx.createBiquadFilter();
    this._windLowFilter.type = 'bandpass';
    this._windLowFilter.frequency.setValueAtTime(240, now);
    this._windLowFilter.Q.setValueAtTime(0.85, now);

    this._windLowGain = ctx.createGain();
    this._windLowGain.gain.setValueAtTime(0, now);

    // Airy wingtip whisper (high airspeed + lift shear)
    this._windHighFilter = ctx.createBiquadFilter();
    this._windHighFilter.type = 'bandpass';
    this._windHighFilter.frequency.setValueAtTime(780, now);
    this._windHighFilter.Q.setValueAtTime(1.6, now);

    this._windHighGain = ctx.createGain();
    this._windHighGain.gain.setValueAtTime(0, now);

    src.connect(this._windLowFilter);
    this._windLowFilter.connect(this._windLowGain);
    this._windLowGain.connect(this._bus);

    src.connect(this._windHighFilter);
    this._windHighFilter.connect(this._windHighGain);
    this._windHighGain.connect(this._bus);
  }

  _buildSurfVoice(ctx, now) {
    const surfSrc = this._createLoopingNoise(ctx, this._warmBuffer, 0.92);
    const foamSrc = this._createLoopingNoise(ctx, this._pinkBuffer, 1.15);

    // Deep ocean swell bed
    this._surfLowFilter = ctx.createBiquadFilter();
    this._surfLowFilter.type = 'lowpass';
    this._surfLowFilter.frequency.setValueAtTime(290, now);
    this._surfLowFilter.Q.setValueAtTime(0.7, now);

    const swellModGain = ctx.createGain();
    swellModGain.gain.setValueAtTime(0.62, now);

    this._surfLowGain = ctx.createGain();
    this._surfLowGain.gain.setValueAtTime(0, now);

    // Two overlapping slow ocean-swell LFOs (7.8s and 11.3s periods)
    const lfo1 = ctx.createOscillator();
    lfo1.type = 'sine';
    lfo1.frequency.setValueAtTime(1 / 7.8, now);
    const lfo1Depth = ctx.createGain();
    lfo1Depth.gain.setValueAtTime(0.22, now);
    const lfo1FreqDepth = ctx.createGain();
    lfo1FreqDepth.gain.setValueAtTime(85, now);

    const lfo2 = ctx.createOscillator();
    lfo2.type = 'sine';
    lfo2.frequency.setValueAtTime(1 / 11.3, now);
    const lfo2Depth = ctx.createGain();
    lfo2Depth.gain.setValueAtTime(0.16, now);
    const lfo2FreqDepth = ctx.createGain();
    lfo2FreqDepth.gain.setValueAtTime(60, now);

    lfo1.connect(lfo1Depth);
    lfo1Depth.connect(swellModGain.gain);
    lfo1.connect(lfo1FreqDepth);
    lfo1FreqDepth.connect(this._surfLowFilter.frequency);

    lfo2.connect(lfo2Depth);
    lfo2Depth.connect(swellModGain.gain);
    lfo2.connect(lfo2FreqDepth);
    lfo2FreqDepth.connect(this._surfLowFilter.frequency);

    // High-frequency shorebreak foam hiss
    this._surfFoamFilter = ctx.createBiquadFilter();
    this._surfFoamFilter.type = 'bandpass';
    this._surfFoamFilter.frequency.setValueAtTime(1750, now);
    this._surfFoamFilter.Q.setValueAtTime(0.75, now);

    const foamModGain = ctx.createGain();
    foamModGain.gain.setValueAtTime(0.55, now);
    const foamLfoDepth = ctx.createGain();
    foamLfoDepth.gain.setValueAtTime(0.32, now);
    lfo1.connect(foamLfoDepth);
    foamLfoDepth.connect(foamModGain.gain);

    this._surfFoamGain = ctx.createGain();
    this._surfFoamGain.gain.setValueAtTime(0, now);

    surfSrc.connect(this._surfLowFilter);
    this._surfLowFilter.connect(swellModGain);
    swellModGain.connect(this._surfLowGain);
    this._surfLowGain.connect(this._bus);

    foamSrc.connect(this._surfFoamFilter);
    this._surfFoamFilter.connect(foamModGain);
    foamModGain.connect(this._surfFoamGain);
    this._surfFoamGain.connect(this._bus);

    lfo1.start(now);
    lfo2.start(now);
  }

  _buildJetVoice(ctx, now) {
    // Distant LAX departure rumble
    const rumbleSrc = this._createLoopingNoise(ctx, this._warmBuffer, 0.72);
    this._jetRumbleFilter = ctx.createBiquadFilter();
    this._jetRumbleFilter.type = 'lowpass';
    this._jetRumbleFilter.frequency.setValueAtTime(145, now);
    this._jetRumbleFilter.Q.setValueAtTime(0.85, now);

    this._jetRumbleGain = ctx.createGain();
    this._jetRumbleGain.gain.setValueAtTime(0, now);

    rumbleSrc.connect(this._jetRumbleFilter);
    this._jetRumbleFilter.connect(this._jetRumbleGain);
    this._jetRumbleGain.connect(this._bus);

    // Subtle warm distant turbine hum
    this._jetOsc1 = ctx.createOscillator();
    this._jetOsc1.type = 'sine';
    this._jetOsc1.frequency.setValueAtTime(118, now);

    this._jetOsc2 = ctx.createOscillator();
    this._jetOsc2.type = 'triangle';
    this._jetOsc2.frequency.setValueAtTime(179, now);

    const humFilter = ctx.createBiquadFilter();
    humFilter.type = 'lowpass';
    humFilter.frequency.setValueAtTime(260, now);

    this._jetHumGain = ctx.createGain();
    this._jetHumGain.gain.setValueAtTime(0, now);

    this._jetOsc1.connect(humFilter);
    this._jetOsc2.connect(humFilter);
    humFilter.connect(this._jetHumGain);
    this._jetHumGain.connect(this._bus);

    this._jetOsc1.start(now);
    this._jetOsc2.start(now);
  }

  _buildFireBedVoice(ctx, now) {
    const fireSrc = this._createLoopingNoise(ctx, this._warmBuffer, 0.85);
    const fireFilter = ctx.createBiquadFilter();
    fireFilter.type = 'bandpass';
    fireFilter.frequency.setValueAtTime(210, now);
    fireFilter.Q.setValueAtTime(1.1, now);

    this._fireBedGain = ctx.createGain();
    this._fireBedGain.gain.setValueAtTime(0, now);

    fireSrc.connect(fireFilter);
    fireFilter.connect(this._fireBedGain);
    this._fireBedGain.connect(this._bus);
  }

  /**
   * Smoothly updates all continuous voices & schedules organic one-shots (bell buoy, fire crackles).
   */
  update(dt, state = {}) {
    if (!this._ctx || !this._unlocked || this._suspendedByTab) return;
    const safeDt = clamp(Number.isFinite(dt) ? dt : 0.016, 0, 0.25);
    this._elapsed += safeDt;

    const now = this._ctx.currentTime;
    const airspeed = clamp(state.airspeed ?? 0.35, 0, 1);
    const lift = clamp(state.lift ?? 0, 0, 1);
    const altitudeM = Math.max(0, state.altitudeM ?? 40);
    const overWater = Boolean(state.overWater);
    const onWater = Boolean(state.onWater);
    const planeDist = state.planeDist ?? Infinity;
    const buoyDist = state.buoyDist ?? Infinity;
    const fireDist = state.fireDist ?? Infinity;

    // 1. Wind voice
    const windMotion = onWater ? 0.14 : airspeed;
    const windLowFreq = 165 + windMotion * 280 + lift * 135;
    const windLowAmp = (onWater ? 0.045 : 0.06 + windMotion * 0.26 + lift * 0.14);
    const windHighFreq = 640 + windMotion * 720 + lift * 360;
    const windHighAmp = onWater ? 0.008 : (0.01 + windMotion * windMotion * 0.085 + lift * 0.065);

    this._windLowFilter.frequency.setTargetAtTime(windLowFreq, now, 0.14);
    this._windLowGain.gain.setTargetAtTime(windLowAmp, now, 0.14);
    this._windHighFilter.frequency.setTargetAtTime(windHighFreq, now, 0.16);
    this._windHighGain.gain.setTargetAtTime(windHighAmp, now, 0.16);

    // 2. Surf voice (scales up smoothly below 120 m altitude)
    const surfAltFactor = 1 - smoothstep(6, 125, altitudeM);
    const waterBoost = onWater ? 1.25 : overWater ? 1.05 : 0.85;
    const surfLowAmp = surfAltFactor * waterBoost * 0.34;
    const surfFoamAmp = surfAltFactor * (onWater ? 1.15 : 0.9) * 0.065;
    const surfCutoff = 195 + surfAltFactor * 185 + (onWater ? 70 : 0);

    this._surfLowFilter.frequency.setTargetAtTime(surfCutoff, now, 0.25);
    this._surfLowGain.gain.setTargetAtTime(surfLowAmp, now, 0.25);
    this._surfFoamGain.gain.setTargetAtTime(surfFoamAmp, now, 0.25);

    // 3. Distant LAX departure jet
    const jetProx = Number.isFinite(planeDist)
      ? Math.pow(1 - smoothstep(250, 4200, planeDist), 1.65)
      : 0;
    const jetRumbleAmp = jetProx * 0.26;
    const jetHumAmp = jetProx * 0.022;
    const jetCutoff = 95 + jetProx * 145;

    this._jetRumbleFilter.frequency.setTargetAtTime(jetCutoff, now, 0.3);
    this._jetRumbleGain.gain.setTargetAtTime(jetRumbleAmp, now, 0.3);
    this._jetHumGain.gain.setTargetAtTime(jetHumAmp, now, 0.35);

    // 4. Offshore bell buoy (organic 4-7s tolling within ~2.5 km)
    if (Number.isFinite(buoyDist) && buoyDist < 2500) {
      this._buoyTimer -= safeDt;
      if (this._buoyTimer <= 0) {
        this._triggerBellBuoy(buoyDist);
        this._buoyTimer = 4.0 + Math.random() * 3.0;
      }
    } else {
      this._buoyTimer = Math.min(this._buoyTimer, 1.5);
    }

    // 5. Dockweiler beach fire pit (warm bed + faint organic crackle when close & low)
    const fireProx =
      Number.isFinite(fireDist) && altitudeM < 90
        ? (1 - smoothstep(20, 480, fireDist)) * (1 - smoothstep(10, 90, altitudeM))
        : 0;
    this._fireBedGain.gain.setTargetAtTime(fireProx * 0.09, now, 0.22);

    if (fireProx > 0.04) {
      this._crackleTimer -= safeDt;
      if (this._crackleTimer <= 0) {
        this._triggerFireCrackle(fireProx);
        this._crackleTimer = 0.08 + Math.random() * (0.38 - fireProx * 0.18);
      }
    }
  }

  _triggerBellBuoy(buoyDist) {
    if (!this._ctx || this._muted) return;
    const ctx = this._ctx;
    const now = ctx.currentTime + 0.01;

    const prox = Math.pow(1 - smoothstep(120, 2500, buoyDist), 1.55);
    if (prox <= 0.005) return;

    // Gentle sea-swell pitch sway
    const swellPitch = 1 + 0.011 * Math.sin(this._elapsed * 0.62) + (Math.random() - 0.5) * 0.008;

    // Distance-based atmospheric lowpass absorption
    const airFilter = ctx.createBiquadFilter();
    airFilter.type = 'lowpass';
    airFilter.frequency.setValueAtTime(900 + prox * 2100, now);

    const bellGain = ctx.createGain();
    bellGain.gain.setValueAtTime(prox * 0.14, now);
    bellGain.connect(airFilter);
    airFilter.connect(this._bus);

    // Warm metallic sea-bell partials: 348, 702, 1095, 1620 Hz
    const partials = [
      { freq: 348, amp: 0.52, decay: 4.4 },
      { freq: 702, amp: 0.28, decay: 3.1 },
      { freq: 1095, amp: 0.14, decay: 1.9 },
      { freq: 1620, amp: 0.07, decay: 1.05 },
    ];

    for (let i = 0; i < partials.length; i++) {
      const p = partials[i];
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq * swellPitch, now);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(p.amp, now + 0.014);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(g);
      g.connect(bellGain);

      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    }
  }

  _triggerFireCrackle(fireProx) {
    if (!this._ctx || !this._burstBuffer || this._muted) return;
    const ctx = this._ctx;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this._burstBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600 + Math.random() * 2400, now);
    filter.Q.setValueAtTime(2.4, now);

    const g = ctx.createGain();
    const peak = fireProx * (0.03 + Math.random() * 0.055);
    const dur = 0.018 + Math.random() * 0.03;

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(this._bus);

    const offset = Math.random() * Math.max(0.1, this._burstBuffer.duration - 0.15);
    src.start(now, offset, dur + 0.02);
  }

  /**
   * Soft two-beat feathered wing flap whoosh.
   */
  triggerFlap() {
    if (!this._ctx || !this._unlocked || !this._burstBuffer || this._muted || this._suspendedByTab) {
      return;
    }
    const ctx = this._ctx;
    const baseTime = ctx.currentTime + 0.005;

    const beats = [
      { delay: 0.0, peak: 0.22, fStart: 240, fPeak: 440, fEnd: 185, dur: 0.24 },
      { delay: 0.135, peak: 0.15, fStart: 270, fPeak: 490, fEnd: 210, dur: 0.21 },
    ];

    for (let i = 0; i < beats.length; i++) {
      const b = beats[i];
      const t0 = baseTime + b.delay;
      const src = ctx.createBufferSource();
      src.buffer = this._burstBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(1.15, t0);
      filter.frequency.setValueAtTime(b.fStart, t0);
      filter.frequency.linearRampToValueAtTime(b.fPeak, t0 + b.dur * 0.36);
      filter.frequency.exponentialRampToValueAtTime(b.fEnd, t0 + b.dur);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(b.peak, t0 + b.dur * 0.28);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + b.dur);

      src.connect(filter);
      filter.connect(g);
      g.connect(this._bus);

      const offset = Math.random() * Math.max(0.1, this._burstBuffer.duration - 0.4);
      src.start(t0, offset, b.dur + 0.04);
    }
  }

  /**
   * Gentle soft water splash and settle when touching down on the ocean surface.
   */
  triggerWaterTouch() {
    if (!this._ctx || !this._unlocked || !this._burstBuffer || this._muted || this._suspendedByTab) {
      return;
    }
    const ctx = this._ctx;
    const now = ctx.currentTime + 0.005;

    // 1. Soft water-surface foam sweep
    const splashSrc = ctx.createBufferSource();
    splashSrc.buffer = this._burstBuffer;

    const splashFilter = ctx.createBiquadFilter();
    splashFilter.type = 'bandpass';
    splashFilter.Q.setValueAtTime(0.85, now);
    splashFilter.frequency.setValueAtTime(920, now);
    splashFilter.frequency.exponentialRampToValueAtTime(340, now + 0.62);

    const splashGain = ctx.createGain();
    splashGain.gain.setValueAtTime(0.0001, now);
    splashGain.gain.linearRampToValueAtTime(0.24, now + 0.055);
    splashGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);

    splashSrc.connect(splashFilter);
    splashFilter.connect(splashGain);
    splashGain.connect(this._bus);
    splashSrc.start(now, Math.random() * 0.5, 0.72);

    // 2. Subtle warm buoyancy thump
    const thumpOsc = ctx.createOscillator();
    thumpOsc.type = 'sine';
    thumpOsc.frequency.setValueAtTime(145, now);
    thumpOsc.frequency.exponentialRampToValueAtTime(58, now + 0.22);

    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

    thumpOsc.connect(thumpGain);
    thumpGain.connect(this._bus);
    thumpOsc.start(now);
    thumpOsc.stop(now + 0.3);
  }

  dispose() {
    if (this._ctx) {
      this._ctx.close().catch(() => {});
      this._ctx = null;
    }
    this._unlocked = false;
  }
}

export default GlideAudio;
