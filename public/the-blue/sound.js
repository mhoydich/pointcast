/**
 * The Blue — Pure Web Audio Coastal Soundscape
 *
 * Synthesizes gentle, organic coastal dune audio using only the Web Audio API:
 * - Distant Pacific surf wash (slowly modulated lowpassed Brownian noise + hushed foam)
 * - Coastal onshore breeze rushing across sand (bandpassed pink noise driven by wind)
 * - Soft coastal rain patter on sand and buckwheat leaves
 * - Tactile dry-sand brush / seed tuck on planting
 * - Delicate airy flutter and barely-there harmonic breath on butterfly arrival / wing opening
 *
 * Strictly silent until `unlock()` is invoked from a user interaction, exposes
 * `setMuted(bool)` / `isMuted()` / `isUnlocked()`, and suspends cleanly via
 * `setSuspended(bool)` when the tab is hidden.
 */

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/**
 * Crossfades the tail of a buffer into its head so looping is click-free.
 */
function makeSeamlessLoop(data, sampleRate, fadeSeconds = 0.4) {
  const fadeSamples = Math.min(Math.floor(sampleRate * fadeSeconds), Math.floor(data.length / 4));
  const startTail = data.length - fadeSamples;
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    const fadeIn = Math.sin(t * Math.PI * 0.5);
    const fadeOut = Math.cos(t * Math.PI * 0.5);
    data[i] = data[i] * fadeIn + data[startTail + i] * fadeOut;
  }
  return data.subarray(0, startTail);
}

function createBrownNoiseBuffer(ctx, durationSec = 6.4) {
  const sr = ctx.sampleRate;
  const rawLen = Math.floor(sr * (durationSec + 0.4));
  const raw = new Float32Array(rawLen);
  let last = 0;
  let peak = 0;

  for (let i = 0; i < rawLen; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.022 * white) / 1.022;
    raw[i] = last;
    const a = Math.abs(last);
    if (a > peak) peak = a;
  }

  const norm = peak > 1e-4 ? 0.85 / peak : 1;
  for (let i = 0; i < rawLen; i++) raw[i] *= norm;

  const looped = makeSeamlessLoop(raw, sr, 0.4);
  const buffer = ctx.createBuffer(1, looped.length, sr);
  buffer.getChannelData(0).set(looped);
  return buffer;
}

function createPinkNoiseBuffer(ctx, durationSec = 6.4) {
  const sr = ctx.sampleRate;
  const rawLen = Math.floor(sr * (durationSec + 0.4));
  const raw = new Float32Array(rawLen);

  // Paul Kellet's refined pink-noise filter
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  let peak = 0;

  for (let i = 0; i < rawLen; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    const sample = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
    b6 = white * 0.115926;
    raw[i] = sample;
    const a = Math.abs(sample);
    if (a > peak) peak = a;
  }

  const norm = peak > 1e-4 ? 0.82 / peak : 1;
  for (let i = 0; i < rawLen; i++) raw[i] *= norm;

  const looped = makeSeamlessLoop(raw, sr, 0.4);
  const buffer = ctx.createBuffer(1, looped.length, sr);
  buffer.getChannelData(0).set(looped);
  return buffer;
}

/**
 * Textured droplet noise: soft continuous mist layered with sparse, gentle
 * organic micro-impulses so coastal rain on sand & buckwheat leaves feels tactile.
 */
function createRainDropletBuffer(ctx, durationSec = 4.4) {
  const sr = ctx.sampleRate;
  const rawLen = Math.floor(sr * (durationSec + 0.35));
  const raw = new Float32Array(rawLen);

  // Base soft hiss
  for (let i = 0; i < rawLen; i++) {
    raw[i] = (Math.random() * 2 - 1) * 0.18;
  }

  // Sprinkle gentle micro-droplet taps (~55 droplets/sec)
  const dropletCount = Math.floor(durationSec * 58);
  for (let d = 0; d < dropletCount; d++) {
    const start = Math.floor(Math.random() * (rawLen - Math.floor(sr * 0.025)));
    const amp = 0.25 + Math.random() * 0.55;
    const decaySamples = Math.floor(sr * (0.004 + Math.random() * 0.012));
    const toneFreq = 1400 + Math.random() * 2200;

    for (let k = 0; k < decaySamples; k++) {
      const idx = start + k;
      if (idx >= rawLen) break;
      const env = Math.exp((-4.5 * k) / decaySamples);
      const grain = (Math.random() * 2 - 1) * 0.65 + Math.sin((2 * Math.PI * toneFreq * k) / sr) * 0.35;
      raw[idx] += grain * amp * env;
    }
  }

  let peak = 0;
  for (let i = 0; i < rawLen; i++) {
    const a = Math.abs(raw[i]);
    if (a > peak) peak = a;
  }
  const norm = peak > 1e-4 ? 0.85 / peak : 1;
  for (let i = 0; i < rawLen; i++) raw[i] *= norm;

  const looped = makeSeamlessLoop(raw, sr, 0.35);
  const buffer = ctx.createBuffer(1, looped.length, sr);
  buffer.getChannelData(0).set(looped);
  return buffer;
}

export function createSoundscape() {
  let ctx = null;
  let unlocked = false;
  let muted = false;
  let suspended = false;
  let suspendTimer = null;

  // Shared audio buffers (built lazily on unlock)
  let brownBuffer = null;
  let pinkBuffer = null;
  let dropletBuffer = null;

  // Persistent ambient graph nodes
  let masterGain = null;
  let surfFilter = null;
  let surfBaseGain = null;
  let foamGain = null;
  let windBandpass = null;
  let windGain = null;
  let rainWashGain = null;
  let rainDropsGain = null;
  let rainDropsBP = null;

  // Cached targets for smooth updates
  let lastRainIntensity = 0;
  let lastPlantTime = -10;
  let lastArrivalTime = -10;
  let lastWingOpenTime = -10;

  function canPlayOneShot() {
    return unlocked && !muted && !suspended && ctx !== null && ctx.state === 'running';
  }

  function applyMasterGain(timeConstant = 0.25) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const target = muted || suspended ? 0 : 1;
    masterGain.gain.setTargetAtTime(target, now, Math.max(0.015, timeConstant));
  }

  function buildGraph() {
    brownBuffer = createBrownNoiseBuffer(ctx);
    pinkBuffer = createPinkNoiseBuffer(ctx);
    dropletBuffer = createRainDropletBuffer(ctx);

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);

    // --- 1. Distant Pacific Surf Wash ---
    const surfSource = ctx.createBufferSource();
    surfSource.buffer = brownBuffer;
    surfSource.loop = true;

    surfFilter = ctx.createBiquadFilter();
    surfFilter.type = 'lowpass';
    surfFilter.frequency.setValueAtTime(220, ctx.currentTime);
    surfFilter.Q.setValueAtTime(0.65, ctx.currentTime);

    const surfSwellGain = ctx.createGain();
    surfSwellGain.gain.setValueAtTime(0.24, ctx.currentTime);

    surfBaseGain = ctx.createGain();
    surfBaseGain.gain.setValueAtTime(0.55, ctx.currentTime);

    // Dual slow LFOs create an irregular ~11–14s Pacific swell rhythm
    const swellLfoA = ctx.createOscillator();
    swellLfoA.type = 'sine';
    swellLfoA.frequency.setValueAtTime(0.083, ctx.currentTime);

    const swellLfoB = ctx.createOscillator();
    swellLfoB.type = 'sine';
    swellLfoB.frequency.setValueAtTime(0.051, ctx.currentTime);

    const swellFilterDepthA = ctx.createGain();
    swellFilterDepthA.gain.setValueAtTime(75, ctx.currentTime);
    const swellFilterDepthB = ctx.createGain();
    swellFilterDepthB.gain.setValueAtTime(42, ctx.currentTime);

    const swellAmpDepthA = ctx.createGain();
    swellAmpDepthA.gain.setValueAtTime(0.065, ctx.currentTime);
    const swellAmpDepthB = ctx.createGain();
    swellAmpDepthB.gain.setValueAtTime(0.035, ctx.currentTime);

    swellLfoA.connect(swellFilterDepthA);
    swellLfoB.connect(swellFilterDepthB);
    swellFilterDepthA.connect(surfFilter.frequency);
    swellFilterDepthB.connect(surfFilter.frequency);

    swellLfoA.connect(swellAmpDepthA);
    swellLfoB.connect(swellAmpDepthB);
    swellAmpDepthA.connect(surfSwellGain.gain);
    swellAmpDepthB.connect(surfSwellGain.gain);

    surfSource.connect(surfFilter);
    surfFilter.connect(surfSwellGain);
    surfSwellGain.connect(surfBaseGain);
    surfBaseGain.connect(masterGain);

    // Subtle receding wave foam whisper
    const foamSource = ctx.createBufferSource();
    foamSource.buffer = pinkBuffer;
    foamSource.loop = true;

    const foamFilter = ctx.createBiquadFilter();
    foamFilter.type = 'bandpass';
    foamFilter.frequency.setValueAtTime(760, ctx.currentTime);
    foamFilter.Q.setValueAtTime(0.85, ctx.currentTime);

    foamGain = ctx.createGain();
    foamGain.gain.setValueAtTime(0.014, ctx.currentTime);

    const foamLfoDepth = ctx.createGain();
    foamLfoDepth.gain.setValueAtTime(0.006, ctx.currentTime);
    swellLfoA.connect(foamLfoDepth);
    foamLfoDepth.connect(foamGain.gain);

    foamSource.connect(foamFilter);
    foamFilter.connect(foamGain);
    foamGain.connect(masterGain);

    // --- 2. Gentle Coastal Wind Over Dune Sand ---
    const windSource = ctx.createBufferSource();
    windSource.buffer = pinkBuffer;
    windSource.loop = true;

    windBandpass = ctx.createBiquadFilter();
    windBandpass.type = 'bandpass';
    windBandpass.frequency.setValueAtTime(420, ctx.currentTime);
    windBandpass.Q.setValueAtTime(1.35, ctx.currentTime);

    const windSoftLP = ctx.createBiquadFilter();
    windSoftLP.type = 'lowpass';
    windSoftLP.frequency.setValueAtTime(1350, ctx.currentTime);
    windSoftLP.Q.setValueAtTime(0.5, ctx.currentTime);

    windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.04, ctx.currentTime);

    windSource.connect(windBandpass);
    windBandpass.connect(windSoftLP);
    windSoftLP.connect(windGain);
    windGain.connect(masterGain);

    // --- 3. Coastal Rain Patter on Sand & Leaves ---
    const rainWashSource = ctx.createBufferSource();
    rainWashSource.buffer = pinkBuffer;
    rainWashSource.loop = true;

    const rainWashBP = ctx.createBiquadFilter();
    rainWashBP.type = 'bandpass';
    rainWashBP.frequency.setValueAtTime(1350, ctx.currentTime);
    rainWashBP.Q.setValueAtTime(0.7, ctx.currentTime);

    rainWashGain = ctx.createGain();
    rainWashGain.gain.setValueAtTime(0, ctx.currentTime);

    rainWashSource.connect(rainWashBP);
    rainWashBP.connect(rainWashGain);
    rainWashGain.connect(masterGain);

    const rainDropsSource = ctx.createBufferSource();
    rainDropsSource.buffer = dropletBuffer;
    rainDropsSource.loop = true;

    rainDropsBP = ctx.createBiquadFilter();
    rainDropsBP.type = 'bandpass';
    rainDropsBP.frequency.setValueAtTime(2700, ctx.currentTime);
    rainDropsBP.Q.setValueAtTime(1.1, ctx.currentTime);

    const rainDropsLP = ctx.createBiquadFilter();
    rainDropsLP.type = 'lowpass';
    rainDropsLP.frequency.setValueAtTime(4600, ctx.currentTime);

    rainDropsGain = ctx.createGain();
    rainDropsGain.gain.setValueAtTime(0, ctx.currentTime);

    rainDropsSource.connect(rainDropsBP);
    rainDropsBP.connect(rainDropsLP);
    rainDropsLP.connect(rainDropsGain);
    rainDropsGain.connect(masterGain);

    // Start all continuous loops cleanly together
    const startAt = ctx.currentTime + 0.02;
    surfSource.start(startAt);
    foamSource.start(startAt, 1.3);
    windSource.start(startAt, 2.7);
    rainWashSource.start(startAt, 0.8);
    rainDropsSource.start(startAt, 0.2);
    swellLfoA.start(startAt);
    swellLfoB.start(startAt);
  }

  function unlock() {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    if (!ctx) {
      try {
        ctx = new AudioCtx();
        buildGraph();
      } catch {
        ctx = null;
        return false;
      }
    }

    unlocked = true;

    if (!suspended && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    // Gentle fade-in on first unlock
    applyMasterGain(0.55);

    if (lastRainIntensity > 0) {
      updateRainSound(lastRainIntensity);
    }

    return true;
  }

  function setMuted(nextMuted) {
    muted = Boolean(nextMuted);
    applyMasterGain(muted ? 0.08 : 0.22);
  }

  function isMuted() {
    return muted;
  }

  function isUnlocked() {
    return unlocked;
  }

  function toggleMute() {
    setMuted(!muted);
    return muted;
  }

  function setSuspended(nextSuspended) {
    const shouldSuspend = Boolean(nextSuspended);
    if (suspended === shouldSuspend) return;
    suspended = shouldSuspend;

    if (suspendTimer !== null) {
      clearTimeout(suspendTimer);
      suspendTimer = null;
    }

    if (!ctx) return;

    if (suspended) {
      applyMasterGain(0.025);
      suspendTimer = setTimeout(() => {
        suspendTimer = null;
        if (suspended && ctx && ctx.state === 'running') {
          ctx.suspend().catch(() => {});
        }
      }, 95);
    } else if (unlocked) {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      applyMasterGain(0.28);
    }
  }

  /**
   * Soft tactile dry-sand brush + seed tuck.
   */
  function playPlantSound() {
    if (!canPlayOneShot() || !pinkBuffer || !brownBuffer) return;
    const now = ctx.currentTime;
    if (now - lastPlantTime < 0.06) return;
    lastPlantTime = now;

    const jitter = 0.9 + Math.random() * 0.2;

    // 1. Dry sand brush: short bandpass-swept pink noise
    const brushSrc = ctx.createBufferSource();
    brushSrc.buffer = pinkBuffer;
    const brushOffset = Math.random() * Math.max(0.1, pinkBuffer.duration - 0.3);

    const brushFilter = ctx.createBiquadFilter();
    brushFilter.type = 'bandpass';
    brushFilter.Q.setValueAtTime(1.5, now);
    brushFilter.frequency.setValueAtTime(2200 * jitter, now);
    brushFilter.frequency.exponentialRampToValueAtTime(880 * jitter, now + 0.16);

    const brushGain = ctx.createGain();
    brushGain.gain.setValueAtTime(0.0001, now);
    brushGain.gain.linearRampToValueAtTime(0.068, now + 0.018);
    brushGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);

    brushSrc.connect(brushFilter);
    brushFilter.connect(brushGain);
    brushGain.connect(masterGain);

    brushSrc.start(now, brushOffset, 0.2);
    brushSrc.onended = () => {
      brushSrc.disconnect();
      brushFilter.disconnect();
      brushGain.disconnect();
    };

    // 2. Soft low seed-settle tuck in dune sand
    const tuckStart = now + 0.032;
    const tuckSrc = ctx.createBufferSource();
    tuckSrc.buffer = brownBuffer;
    const tuckOffset = Math.random() * Math.max(0.1, brownBuffer.duration - 0.2);

    const tuckFilter = ctx.createBiquadFilter();
    tuckFilter.type = 'lowpass';
    tuckFilter.frequency.setValueAtTime(270 * jitter, tuckStart);
    tuckFilter.Q.setValueAtTime(0.7, tuckStart);

    const tuckGain = ctx.createGain();
    tuckGain.gain.setValueAtTime(0.0001, tuckStart);
    tuckGain.gain.linearRampToValueAtTime(0.095, tuckStart + 0.016);
    tuckGain.gain.exponentialRampToValueAtTime(0.0001, tuckStart + 0.11);

    tuckSrc.connect(tuckFilter);
    tuckFilter.connect(tuckGain);
    tuckGain.connect(masterGain);

    tuckSrc.start(tuckStart, tuckOffset, 0.14);
    tuckSrc.onended = () => {
      tuckSrc.disconnect();
      tuckFilter.disconnect();
      tuckGain.disconnect();
    };
  }

  /**
   * Smoothly shapes coastal rain wash and droplet patter on sand & leaves.
   */
  function updateRainSound(intensity = 0) {
    const level = clamp01(Number.isFinite(intensity) ? intensity : 0);
    lastRainIntensity = level;

    if (!ctx || !rainWashGain || !rainDropsGain || !rainDropsBP) return;
    const now = ctx.currentTime;

    const washTarget = level * 0.055;
    const dropsTarget = Math.pow(level, 0.85) * 0.085;
    const dropFreq = 2350 + level * 750;

    rainWashGain.gain.setTargetAtTime(washTarget, now, 0.35);
    rainDropsGain.gain.setTargetAtTime(dropsTarget, now, 0.28);
    rainDropsBP.frequency.setTargetAtTime(dropFreq, now, 0.4);
  }

  /**
   * Helper for ultra-delicate natural harmonic breath (morning light catching wings).
   */
  function playWarmBreath(rootHz, fifthHz, peakGain, attackSec, releaseSec) {
    const now = ctx.currentTime;
    const total = attackSec + releaseSec + 0.1;

    const oscRoot = ctx.createOscillator();
    oscRoot.type = 'sine';
    oscRoot.frequency.setValueAtTime(rootHz, now);

    const oscFifth = ctx.createOscillator();
    oscFifth.type = 'triangle';
    oscFifth.frequency.setValueAtTime(fifthHz, now);

    const fifthTrim = ctx.createGain();
    fifthTrim.gain.setValueAtTime(0.32, now);

    const warmLP = ctx.createBiquadFilter();
    warmLP.type = 'lowpass';
    warmLP.frequency.setValueAtTime(980, now);
    warmLP.Q.setValueAtTime(0.5, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + attackSec);
    env.gain.exponentialRampToValueAtTime(0.0001, now + attackSec + releaseSec);

    oscRoot.connect(warmLP);
    oscFifth.connect(fifthTrim);
    fifthTrim.connect(warmLP);
    warmLP.connect(env);
    env.connect(masterGain);

    oscRoot.start(now);
    oscFifth.start(now);
    oscRoot.stop(now + total);
    oscFifth.stop(now + total);

    oscRoot.onended = () => {
      oscRoot.disconnect();
      oscFifth.disconnect();
      fifthTrim.disconnect();
      warmLP.disconnect();
      env.disconnect();
    };
  }

  /**
   * Ultra-delicate airy wing flutter + warm barely-there harmonic breath on arrival.
   */
  function playArrivalWhisper() {
    if (!canPlayOneShot() || !pinkBuffer) return;
    const now = ctx.currentTime;
    if (now - lastArrivalTime < 1.1) return;
    lastArrivalTime = now;

    // 3 soft airy wing-beat puffs
    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.095;
      const src = ctx.createBufferSource();
      src.buffer = pinkBuffer;
      const offset = Math.random() * Math.max(0.1, pinkBuffer.duration - 0.15);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1650 + i * 180, t);
      bp.Q.setValueAtTime(2.0, t);

      const g = ctx.createGain();
      const puffPeak = 0.013 * (1 - i * 0.18);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(puffPeak, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);

      src.connect(bp);
      bp.connect(g);
      g.connect(masterGain);

      src.start(t, offset, 0.09);
      src.onended = () => {
        src.disconnect();
        bp.disconnect();
        g.disconnect();
      };
    }

    // Barely-there warm harmonic breath (D5 + A5 softened through lowpass)
    playWarmBreath(587.33, 880.0, 0.014, 0.45, 1.85);
  }

  /**
   * Slow, sunlit airy sigh + warm harmonic breath when a perched butterfly opens its wings.
   */
  function playWingOpen() {
    if (!canPlayOneShot() || !pinkBuffer) return;
    const now = ctx.currentTime;
    if (now - lastWingOpenTime < 1.4) return;
    lastWingOpenTime = now;

    // Delicate rising air shimmer as wings unfold
    const src = ctx.createBufferSource();
    src.buffer = pinkBuffer;
    const offset = Math.random() * Math.max(0.1, pinkBuffer.duration - 1.4);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(2.2, now);
    bp.frequency.setValueAtTime(1400, now);
    bp.frequency.exponentialRampToValueAtTime(2150, now + 1.1);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.009, now + 0.38);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);

    src.connect(bp);
    bp.connect(g);
    g.connect(masterGain);

    src.start(now, offset, 1.3);
    src.onended = () => {
      src.disconnect();
      bp.disconnect();
      g.disconnect();
    };

    // Warm sunlit harmonic breath (C5 + G5, very quiet & calm)
    playWarmBreath(523.25, 783.99, 0.015, 0.62, 2.1);
  }

  // Distant LAX jet climbing out west over the dunes toward Santa Monica Bay
  let nextPlaneAt = -1;
  let planeCount = 0;

  function playDistantPlane() {
    if (!canPlayOneShot() || !brownBuffer || !pinkBuffer) return;
    const now = ctx.currentTime;
    const dur = 10.5;

    // Warm low turbine rumble (brown noise through gently descending Doppler bandpass)
    const rumbleSrc = ctx.createBufferSource();
    rumbleSrc.buffer = brownBuffer;
    rumbleSrc.loop = true;

    const rumbleLP = ctx.createBiquadFilter();
    rumbleLP.type = 'lowpass';
    rumbleLP.frequency.setValueAtTime(210, now);
    rumbleLP.frequency.exponentialRampToValueAtTime(155, now + 4.8);
    rumbleLP.frequency.exponentialRampToValueAtTime(86, now + dur);
    rumbleLP.Q.setValueAtTime(0.85, now);

    // Subtle upper jet-air rush
    const airSrc = ctx.createBufferSource();
    airSrc.buffer = pinkBuffer;
    airSrc.loop = true;

    const airBP = ctx.createBiquadFilter();
    airBP.type = 'bandpass';
    airBP.frequency.setValueAtTime(520, now);
    airBP.frequency.exponentialRampToValueAtTime(290, now + dur);
    airBP.Q.setValueAtTime(1.1, now);

    const airTrim = ctx.createGain();
    airTrim.gain.setValueAtTime(0.16, now);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.048, now + 3.6);
    env.gain.linearRampToValueAtTime(0.056, now + 5.2);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    // Gentle east-to-west pan out over the Pacific
    let outNode = env;
    let panner = null;
    if (typeof ctx.createStereoPanner === 'function') {
      panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(0.55, now);
      panner.pan.linearRampToValueAtTime(-0.62, now + dur);
      env.connect(panner);
      outNode = panner;
    }

    rumbleSrc.connect(rumbleLP);
    rumbleLP.connect(env);
    airSrc.connect(airBP);
    airBP.connect(airTrim);
    airTrim.connect(env);
    outNode.connect(masterGain);

    rumbleSrc.start(now, (planeCount * 1.7) % Math.max(1, brownBuffer.duration - 1), dur + 0.1);
    airSrc.start(now, (planeCount * 2.3) % Math.max(1, pinkBuffer.duration - 1), dur + 0.1);
    planeCount += 1;

    rumbleSrc.onended = () => {
      rumbleSrc.disconnect();
      rumbleLP.disconnect();
      airSrc.disconnect();
      airBP.disconnect();
      airTrim.disconnect();
      env.disconnect();
      if (panner) panner.disconnect();
    };
  }

  /**
   * Continuously shapes surf, wind, rain, and occasional distant LAX jet overflights smoothly.
   */
  function update(wind, rainIntensity = 0, butterflyCount = 0, isBasking = false) {
    if (!ctx || !unlocked) {
      lastRainIntensity = clamp01(Number.isFinite(rainIntensity) ? rainIntensity : 0);
      return;
    }

    const now = ctx.currentTime;
    const windStrength = clamp(wind && Number.isFinite(wind.strength) ? wind.strength : 0.3, 0, 1.2);
    const windGust = clamp01(wind && Number.isFinite(wind.gust) ? wind.gust : 0);
    const rain = clamp01(Number.isFinite(rainIntensity) ? rainIntensity : 0);

    // Subtle hush when closely observing a basking butterfly
    const intimacyTrim = isBasking ? 0.78 : 1.0;

    // Schedule gentle distant LAX jet passing overhead (first ~4.5s after audio unlocks, then every ~32-40s)
    if (nextPlaneAt < 0) {
      nextPlaneAt = now + 4.5;
    } else if (now >= nextPlaneAt && !isBasking && !muted && !suspended) {
      playDistantPlane();
      nextPlaneAt = now + 32 + (planeCount % 3) * 4.5;
    }

    // Surf responds gently to coastal breeze & rain squalls
    const surfGainTarget = (0.48 + windStrength * 0.24 + rain * 0.1) * intimacyTrim;
    const surfCutoffTarget = 195 + windStrength * 115 + rain * 55;
    if (surfBaseGain && surfFilter) {
      surfBaseGain.gain.setTargetAtTime(surfGainTarget, now, 0.65);
      surfFilter.frequency.setTargetAtTime(surfCutoffTarget, now, 0.7);
    }

    // Coastal wind across dune sand
    const windGainTarget = (0.018 + windStrength * 0.068 + windGust * 0.022) * intimacyTrim;
    const windFreqTarget = 320 + windStrength * 260 + windGust * 120 - (isBasking ? 45 : 0);
    if (windGain && windBandpass) {
      windGain.gain.setTargetAtTime(windGainTarget, now, 0.4);
      windBandpass.frequency.setTargetAtTime(clamp(windFreqTarget, 220, 850), now, 0.45);
    }

    // Slight warm presence lift in surf foam when summer dune is alive
    if (foamGain) {
      const aliveCalm = butterflyCount > 0 ? 0.002 : 0;
      foamGain.gain.setTargetAtTime((0.012 + windStrength * 0.01 + aliveCalm) * intimacyTrim, now, 0.8);
    }

    updateRainSound(rain);
  }

  function dispose() {
    if (suspendTimer !== null) {
      clearTimeout(suspendTimer);
      suspendTimer = null;
    }
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
    }
    unlocked = false;
  }

  return {
    unlock,
    setMuted,
    isMuted,
    isUnlocked,
    toggleMute,
    setSuspended,
    playPlantSound,
    updateRainSound,
    playArrivalWhisper,
    playWingOpen,
    playDistantPlane,
    update,
    dispose,
  };
}
