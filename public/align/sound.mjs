// Pure WebAudio sanctuary acoustic engine for Align.
// Unlocks strictly on a user click/tap. Synthesizes a warm bronze/stone bell,
// harmonic alignment fifth, and a gentle breathing elemental drone with zero downloads.

export function createAlignSound() {
  let ctx = null;
  let master = null;
  let droneOsc1 = null;
  let droneOsc2 = null;
  let droneGain = null;
  let airGain = null;
  let airFilter = null;
  let enabled = false;

  const ELEMENT_TONES = {
    earth: { f1: 146.83, f2: 220.0, airFreq: 260 }, // D3 + A3 grounded fifth
    water: { f1: 164.81, f2: 246.94, airFreq: 420 }, // E3 + B3 flowing fifth
    fire: { f1: 196.0, f2: 293.66, airFreq: 560 }, // G3 + D4 warm open fifth
    air: { f1: 220.0, f2: 329.63, airFreq: 780 }, // A3 + E4 luminous high fifth
  };

  function makeSoftNoise(audioCtx) {
    const len = audioCtx.sampleRate * 3;
    const buf = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2) * 0.12;
      }
    }
    return buf;
  }

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    // Warm resonant fifth drone
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 520;
    droneGain = ctx.createGain();
    droneGain.gain.value = 0.08;

    droneOsc1 = ctx.createOscillator();
    droneOsc1.type = 'sine';
    droneOsc1.frequency.value = 146.83;

    droneOsc2 = ctx.createOscillator();
    droneOsc2.type = 'triangle';
    droneOsc2.frequency.value = 220.0;
    const o2Gain = ctx.createGain();
    o2Gain.gain.value = 0.32;

    droneOsc1.connect(lp);
    droneOsc2.connect(o2Gain);
    o2Gain.connect(lp);
    lp.connect(droneGain);
    droneGain.connect(master);
    droneOsc1.start();
    droneOsc2.start();

    // Soft breath / breeze air bed
    const noise = ctx.createBufferSource();
    noise.buffer = makeSoftNoise(ctx);
    noise.loop = true;
    airFilter = ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.value = 340;
    airFilter.Q.value = 1.4;
    airGain = ctx.createGain();
    airGain.gain.value = 0.06;
    noise.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(master);
    noise.start();
  }

  function toggle(on) {
    enabled = typeof on === 'boolean' ? on : !enabled;
    if (enabled) {
      ensure();
      if (ctx?.state === 'suspended') ctx.resume();
      if (master && ctx) master.gain.setTargetAtTime(0.62, ctx.currentTime, 0.35);
      ringBell(293.66, 0.14);
    } else if (master && ctx) {
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    }
    return enabled;
  }

  function setElement(elementId) {
    if (!ctx || !enabled) return;
    const t = ELEMENT_TONES[elementId] || ELEMENT_TONES.earth;
    const now = ctx.currentTime;
    droneOsc1.frequency.setTargetAtTime(t.f1, now, 0.6);
    droneOsc2.frequency.setTargetAtTime(t.f2, now, 0.6);
    airFilter.frequency.setTargetAtTime(t.airFreq, now, 0.6);
  }

  // Swell 0..1 smoothly modulates the breathing drone during Pray mode
  function setBreath(swell) {
    if (!ctx || !enabled || !droneGain || !airGain) return;
    const now = ctx.currentTime;
    const k = Math.max(0, Math.min(1, swell));
    droneGain.gain.setTargetAtTime(0.055 + k * 0.075, now, 0.18);
    airGain.gain.setTargetAtTime(0.04 + k * 0.07, now, 0.18);
  }

  function ringBell(fundamental = 293.66, volume = 0.18) {
    if (!ctx || !enabled || !master) return;
    const now = ctx.currentTime;
    const partials = [
      [1.0, 1.0, 4.2],
      [2.015, 0.42, 2.7],
      [2.985, 0.22, 1.8],
      [4.16, 0.1, 1.2],
    ];
    for (const [ratio, amp, decay] of partials) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(fundamental * ratio, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(volume * amp, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    }
  }

  function ringLock() {
    if (!ctx || !enabled) return;
    ringBell(293.66, 0.11);
    setTimeout(() => ringBell(440.0, 0.08), 110);
  }

  function ringSolarBell(kind = 'sunrise') {
    if (!ctx || !enabled) return;
    const patterns = {
      dawn: [[293.66, 0, 0.12], [440.0, 320, 0.1], [587.33, 680, 0.08]],
      sunrise: [[293.66, 0, 0.13], [369.99, 280, 0.11], [440.0, 560, 0.1]],
      noon: [[440.0, 0, 0.12], [659.25, 240, 0.09]],
      sunset: [[440.0, 0, 0.12], [369.99, 320, 0.1], [293.66, 660, 0.11]],
      dusk: [[293.66, 0, 0.12], [220.0, 380, 0.11]],
      light: [[587.33, 0, 0.07]],
    };
    const notes = patterns[kind] || patterns.sunrise;
    for (const [freq, delayMs, vol] of notes) {
      if (delayMs === 0) ringBell(freq, vol);
      else setTimeout(() => ringBell(freq, vol), delayMs);
    }
  }

  return { toggle, setElement, setBreath, ringBell, ringLock, ringSolarBell, get enabled() { return enabled; } };
}
