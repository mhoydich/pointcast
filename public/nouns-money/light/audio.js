/**
 * Paper-studio Web Audio synthesis for "Hold it up to the light".
 * Zero external audio assets. Silent until unlock() on first user gesture.
 */

const PENTATONIC_HZ = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66];
const RESOLVED_CHORD_HZ = [587.33, 739.99, 880.0];

function buildPaperNoiseBuffer(ctx) {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * 2.0);
  const buffer = ctx.createBuffer(2, length, sampleRate);

  for (let ch = 0; ch < 2; ch += 1) {
    const data = buffer.getChannelData(ch);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    let prevWhite = 0;
    let peak = 0;

    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      // Paul Kellet pink noise approximation
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;

      // Gentle single-pole differentiation on white component for crisp rag texture
      const crisp = (white - prevWhite * 0.55) * 0.38;
      prevWhite = white;

      const sample = pink * 0.62 + crisp * 0.52;
      data[i] = sample;
      const abs = Math.abs(sample);
      if (abs > peak) peak = abs;
    }

    if (peak > 0) {
      const scale = 0.78 / peak;
      for (let i = 0; i < length; i += 1) {
        data[i] *= scale;
      }
    }
  }

  return buffer;
}

export function createPaperAudio() {
  let ctx = null;
  let masterGain = null;
  let noiseBuffer = null;
  let unlocked = false;
  let muted = false;
  let suspended = false;
  let lastMoveMs = 0;
  let lastOffset = 0;

  function canPlay() {
    return Boolean(
      unlocked &&
      !muted &&
      !suspended &&
      ctx &&
      masterGain &&
      noiseBuffer &&
      ctx.state === 'running'
    );
  }

  function pickOffset(duration) {
    if (!noiseBuffer) return 0;
    const maxStart = Math.max(0.01, noiseBuffer.duration - duration - 0.03);
    let offset = Math.random() * maxStart;
    if (Math.abs(offset - lastOffset) < 0.18) {
      offset = (offset + 0.43) % maxStart;
    }
    lastOffset = offset;
    return offset;
  }

  function playStudioTone(freq, startTime, peakGain, duration) {
    if (!ctx || !masterGain) return;
    const partials = [
      { mult: 1, weight: 0.78, durScale: 1.0 },
      { mult: 2, weight: 0.17, durScale: 0.46 },
      { mult: 3, weight: 0.05, durScale: 0.22 },
    ];

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const dur = duration * p.durScale;
      const amp = peakGain * p.weight;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * p.mult, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(amp, startTime + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
    }
  }

  function playRagGrain(startTime, duration, bodyFreq, crinkleFreq, bodyAmp, crinkleAmp, attack = 0.011, rate = 1.0) {
    if (!ctx || !masterGain || !noiseBuffer) return;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.playbackRate.setValueAtTime(rate, startTime);

    const body = ctx.createBiquadFilter();
    body.type = 'bandpass';
    body.frequency.setValueAtTime(bodyFreq, startTime);
    body.Q.setValueAtTime(2.2, startTime);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(bodyAmp, startTime);

    const crinkle = ctx.createBiquadFilter();
    crinkle.type = 'bandpass';
    crinkle.frequency.setValueAtTime(crinkleFreq, startTime);
    crinkle.Q.setValueAtTime(3.0, startTime);

    const crinkleGain = ctx.createGain();
    crinkleGain.gain.setValueAtTime(crinkleAmp, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(1.0, startTime + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(body);
    body.connect(bodyGain);
    bodyGain.connect(env);

    src.connect(crinkle);
    crinkle.connect(crinkleGain);
    crinkleGain.connect(env);

    env.connect(masterGain);

    const offset = pickOffset(duration * rate);
    src.start(startTime, offset, duration * rate + 0.02);
    src.stop(startTime + duration + 0.02);
  }

  function unlock() {
    try {
      if (unlocked && ctx) {
        if (!muted && !suspended && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        return true;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;

      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(muted ? 0 : 1, ctx.currentTime);

      // Gentle studio low-pass ceiling to keep paper grains warm and dry
      const ceiling = ctx.createBiquadFilter();
      ceiling.type = 'lowpass';
      ceiling.frequency.setValueAtTime(9200, ctx.currentTime);
      ceiling.Q.setValueAtTime(0.65, ctx.currentTime);

      masterGain.connect(ceiling);
      ceiling.connect(ctx.destination);

      noiseBuffer = buildPaperNoiseBuffer(ctx);
      unlocked = true;

      if (!suspended && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  function setMuted(nextMuted) {
    muted = Boolean(nextMuted);
    try {
      if (ctx && masterGain) {
        const t = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(t);
        masterGain.gain.setTargetAtTime(muted ? 0 : 1, t, 0.015);
        if (!muted && unlocked && !suspended && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
      }
    } catch {
      // Fail silently
    }
  }

  function isMuted() {
    return muted;
  }

  function isUnlocked() {
    return unlocked;
  }

  function suspend() {
    suspended = true;
    try {
      if (ctx && ctx.state === 'running') {
        ctx.suspend().catch(() => {});
      }
    } catch {
      // Fail silently
    }
  }

  function resume() {
    suspended = false;
    try {
      if (ctx && unlocked && !muted && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    } catch {
      // Fail silently
    }
  }

  function onPaperMove(speed = 0, bend = 0) {
    if (!canPlay()) return;
    try {
      const spd = Number.isFinite(speed) ? Math.abs(speed) : 0;
      const bnd = Number.isFinite(bend) ? Math.min(1.5, Math.abs(bend)) : 0;
      if (spd < 0.035 && bnd < 0.08) return;

      const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      const minGap = Math.max(40, 74 - spd * 18);
      if (nowMs - lastMoveMs < minGap) return;
      lastMoveMs = nowMs;

      const intensity = Math.min(1, (1 - Math.exp(-spd * 1.15)) * 0.86 + bnd * 0.16);
      if (intensity < 0.03) return;

      const t = ctx.currentTime;
      const dur = 0.058 + intensity * 0.048;
      const bodyFreq = 1350 + (Math.random() - 0.5) * 190 + bnd * 115;
      const crinkleFreq = 3700 + (Math.random() - 0.5) * 380 + spd * 160 + bnd * 210;
      const rate = 0.94 + Math.random() * 0.12;

      playRagGrain(
        t,
        dur,
        bodyFreq,
        crinkleFreq,
        0.082 * intensity,
        0.052 * intensity,
        0.011,
        rate
      );
    } catch {
      // Fail silently
    }
  }

  function playFlip() {
    if (!canPlay()) return;
    try {
      const t = ctx.currentTime;

      // Stage 1: quick airy sheet turn whoosh
      const whooshSrc = ctx.createBufferSource();
      whooshSrc.buffer = noiseBuffer;

      const whooshFilter = ctx.createBiquadFilter();
      whooshFilter.type = 'bandpass';
      whooshFilter.Q.setValueAtTime(1.45, t);
      whooshFilter.frequency.setValueAtTime(720, t);
      whooshFilter.frequency.exponentialRampToValueAtTime(1640, t + 0.065);
      whooshFilter.frequency.exponentialRampToValueAtTime(920, t + 0.14);

      const whooshGain = ctx.createGain();
      whooshGain.gain.setValueAtTime(0.0001, t);
      whooshGain.gain.linearRampToValueAtTime(0.105, t + 0.032);
      whooshGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.145);

      whooshSrc.connect(whooshFilter);
      whooshFilter.connect(whooshGain);
      whooshGain.connect(masterGain);

      whooshSrc.start(t, pickOffset(0.16), 0.17);
      whooshSrc.stop(t + 0.16);

      // Stage 2: snappy crisp rag settle
      const settleTime = t + 0.108;
      playRagGrain(settleTime, 0.092, 1380, 3850, 0.105, 0.072, 0.006, 1.02);

      // Faint low air-cushion thump as the sheet flattens
      const thumpOsc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thumpOsc.type = 'sine';
      thumpOsc.frequency.setValueAtTime(185, settleTime);
      thumpOsc.frequency.exponentialRampToValueAtTime(86, settleTime + 0.048);

      thumpGain.gain.setValueAtTime(0.0001, settleTime);
      thumpGain.gain.linearRampToValueAtTime(0.032, settleTime + 0.006);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, settleTime + 0.052);

      thumpOsc.connect(thumpGain);
      thumpGain.connect(masterGain);
      thumpOsc.start(settleTime);
      thumpOsc.stop(settleTime + 0.06);
    } catch {
      // Fail silently
    }
  }

  function playWindow(isUp) {
    if (!canPlay()) return;
    try {
      const t = ctx.currentTime;

      if (isUp) {
        // Gentle airy paper lift toward window light
        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(1.25, t);
        filter.frequency.setValueAtTime(560, t);
        filter.frequency.exponentialRampToValueAtTime(1780, t + 0.175);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.082, t + 0.045);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        src.start(t, pickOffset(0.21), 0.22);
        src.stop(t + 0.20);

        playRagGrain(t + 0.045, 0.085, 1460, 3450, 0.038, 0.032, 0.012, 1.04);
      } else {
        // Soft set-down onto warm wood desk
        const src = ctx.createBufferSource();
        src.buffer = noiseBuffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.setValueAtTime(1.3, t);
        filter.frequency.setValueAtTime(1260, t);
        filter.frequency.exponentialRampToValueAtTime(480, t + 0.105);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.06, t + 0.022);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.115);

        src.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        src.start(t, pickOffset(0.13), 0.14);
        src.stop(t + 0.125);

        // Soft muted wood desk resonance
        const tapTime = t + 0.065;
        const woodOsc = ctx.createOscillator();
        const woodFilter = ctx.createBiquadFilter();
        const woodGain = ctx.createGain();

        woodOsc.type = 'triangle';
        woodOsc.frequency.setValueAtTime(158, tapTime);
        woodOsc.frequency.exponentialRampToValueAtTime(98, tapTime + 0.065);

        woodFilter.type = 'lowpass';
        woodFilter.frequency.setValueAtTime(460, tapTime);

        woodGain.gain.setValueAtTime(0.0001, tapTime);
        woodGain.gain.linearRampToValueAtTime(0.062, tapTime + 0.005);
        woodGain.gain.exponentialRampToValueAtTime(0.0001, tapTime + 0.075);

        woodOsc.connect(woodFilter);
        woodFilter.connect(woodGain);
        woodGain.connect(masterGain);

        woodOsc.start(tapTime);
        woodOsc.stop(tapTime + 0.085);

        playRagGrain(tapTime, 0.055, 1260, 3150, 0.032, 0.018, 0.007, 0.96);
      }
    } catch {
      // Fail silently
    }
  }

  function playTool(kind) {
    if (!canPlay()) return;
    try {
      const t = ctx.currentTime;

      if (kind === 'lens') {
        // Warm brass loupe mechanical detent
        const ring1 = ctx.createOscillator();
        const ring1Gain = ctx.createGain();
        ring1.type = 'sine';
        ring1.frequency.setValueAtTime(2320, t);
        ring1Gain.gain.setValueAtTime(0.0001, t);
        ring1Gain.gain.linearRampToValueAtTime(0.036, t + 0.002);
        ring1Gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        ring1.connect(ring1Gain);
        ring1Gain.connect(masterGain);
        ring1.start(t);
        ring1.stop(t + 0.052);

        const ring2 = ctx.createOscillator();
        const ring2Gain = ctx.createGain();
        ring2.type = 'sine';
        ring2.frequency.setValueAtTime(3780, t);
        ring2Gain.gain.setValueAtTime(0.0001, t);
        ring2Gain.gain.linearRampToValueAtTime(0.014, t + 0.002);
        ring2Gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
        ring2.connect(ring2Gain);
        ring2Gain.connect(masterGain);
        ring2.start(t);
        ring2.stop(t + 0.035);

        const clickSrc = ctx.createBufferSource();
        clickSrc.buffer = noiseBuffer;
        const clickFilter = ctx.createBiquadFilter();
        clickFilter.type = 'bandpass';
        clickFilter.frequency.setValueAtTime(2750, t);
        clickFilter.Q.setValueAtTime(4.0, t);
        const clickGain = ctx.createGain();
        clickGain.gain.setValueAtTime(0.0001, t);
        clickGain.gain.linearRampToValueAtTime(0.052, t + 0.002);
        clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);
        clickSrc.connect(clickFilter);
        clickFilter.connect(clickGain);
        clickGain.connect(masterGain);
        clickSrc.start(t, pickOffset(0.03), 0.03);
        clickSrc.stop(t + 0.022);
        return;
      }

      if (kind === 'lamp') {
        // Soft tactile desk-lamp toggle click
        const snapSrc = ctx.createBufferSource();
        snapSrc.buffer = noiseBuffer;
        const snapFilter = ctx.createBiquadFilter();
        snapFilter.type = 'bandpass';
        snapFilter.frequency.setValueAtTime(2150, t);
        snapFilter.Q.setValueAtTime(2.6, t);
        const snapGain = ctx.createGain();
        snapGain.gain.setValueAtTime(0.0001, t);
        snapGain.gain.linearRampToValueAtTime(0.064, t + 0.002);
        snapGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.015);
        snapSrc.connect(snapFilter);
        snapFilter.connect(snapGain);
        snapGain.connect(masterGain);
        snapSrc.start(t, pickOffset(0.03), 0.03);
        snapSrc.stop(t + 0.022);

        const bodyOsc = ctx.createOscillator();
        const bodyGain = ctx.createGain();
        bodyOsc.type = 'sine';
        bodyOsc.frequency.setValueAtTime(325, t);
        bodyOsc.frequency.exponentialRampToValueAtTime(132, t + 0.024);
        bodyGain.gain.setValueAtTime(0.0001, t);
        bodyGain.gain.linearRampToValueAtTime(0.052, t + 0.002);
        bodyGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
        bodyOsc.connect(bodyGain);
        bodyGain.connect(masterGain);
        bodyOsc.start(t);
        bodyOsc.stop(t + 0.034);
        return;
      }

      // Subtle neutral detent fallback
      playRagGrain(t, 0.028, 1600, 3200, 0.03, 0.02, 0.003, 1.0);
    } catch {
      // Fail silently
    }
  }

  function playDiscover(count = 1) {
    if (!canPlay()) return;
    try {
      const idx = Math.max(0, Math.min(PENTATONIC_HZ.length - 1, Math.round(count) - 1));
      const freq = PENTATONIC_HZ[idx];
      playStudioTone(freq, ctx.currentTime, 0.08, 1.05);
    } catch {
      // Fail silently
    }
  }

  function playAllFound() {
    if (!canPlay()) return;
    try {
      const t = ctx.currentTime;
      // Soft crisp paper settle cue
      playRagGrain(t + 0.015, 0.105, 1340, 3620, 0.058, 0.038, 0.01, 0.98);

      // Warm 3-note resolved paper-studio chord
      RESOLVED_CHORD_HZ.forEach((freq, index) => {
        playStudioTone(freq, t + index * 0.085, 0.056, 1.55);
      });
    } catch {
      // Fail silently
    }
  }

  return {
    unlock,
    setMuted,
    isMuted,
    isUnlocked,
    suspend,
    resume,
    onPaperMove,
    playFlip,
    playWindow,
    playTool,
    playDiscover,
    playAllFound,
  };
}
