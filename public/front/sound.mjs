// Procedural WebAudio weather soundscape for Front.
// Unlocks only on a user click/tap. Synthesizes wind, rain patter, snow hush,
// distant thunder, and a gentle regime-shift harmonic chime with zero audio downloads.
export function createWeatherSound() {
  let ctx = null;
  let master = null;
  let windGain = null;
  let windFilter = null;
  let windPanner = null;
  let rainGain = null;
  let rainFilter = null;
  let snowGain = null;
  let enabled = false;
  let lastRegime = null;

  function makeNoiseBuffer(audioCtx, seconds = 3) {
    const len = audioCtx.sampleRate * seconds;
    const buf = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.045;
        b6 = w * 0.115926;
      }
    }
    return buf;
  }

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    const pink = makeNoiseBuffer(ctx, 4);

    // Wind bed
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = pink;
    windSrc.loop = true;
    windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 320;
    windFilter.Q.value = 1.6;
    windGain = ctx.createGain();
    windGain.gain.value = 0.18;
    windPanner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    if (windPanner) {
      windGain.connect(windPanner);
      windPanner.connect(master);
    } else {
      windGain.connect(master);
    }
    windSrc.start();

    // Rain bed
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = pink;
    rainSrc.loop = true;
    rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'highpass';
    rainFilter.frequency.value = 1600;
    rainGain = ctx.createGain();
    rainGain.gain.value = 0.0001;
    rainSrc.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(master);
    rainSrc.start();

    // Snow airy hush
    const snowSrc = ctx.createBufferSource();
    snowSrc.buffer = pink;
    snowSrc.loop = true;
    const snowFilter = ctx.createBiquadFilter();
    snowFilter.type = 'bandpass';
    snowFilter.frequency.value = 3200;
    snowFilter.Q.value = 3.2;
    snowGain = ctx.createGain();
    snowGain.gain.value = 0.0001;
    snowSrc.connect(snowFilter);
    snowFilter.connect(snowGain);
    snowGain.connect(master);
    snowSrc.start();
  }

  function chime(freq = 528) {
    if (!ctx || !enabled || !master) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.06, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    osc.connect(g);
    g.connect(master);
    osc.start(now);
    osc.stop(now + 1.9);
  }

  function toggle(on) {
    enabled = typeof on === 'boolean' ? on : !enabled;
    if (enabled) {
      init();
      if (ctx?.state === 'suspended') ctx.resume();
      if (master && ctx) master.gain.setTargetAtTime(0.55, ctx.currentTime, 0.3);
    } else if (master && ctx) {
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    }
    return enabled;
  }

  function update(obs) {
    if (!ctx || !enabled || !obs) return;
    const now = ctx.currentTime;
    const speed = Math.max(0, obs.windKmh || 0);
    const windLevel = Math.min(0.65, 0.08 + speed / 65);
    const windFreq = Math.min(1250, 170 + speed * 14);
    windGain.gain.setTargetAtTime(windLevel, now, 0.5);
    windFilter.frequency.setTargetAtTime(windFreq, now, 0.5);
    if (windPanner) {
      const pan = Math.sin(((obs.windDirDeg || 0) + 180) * Math.PI / 180) * 0.38;
      windPanner.pan.setTargetAtTime(pan, now, 0.8);
    }

    const isRain = obs.regime === 'rain' || obs.regime === 'storm' || (obs.rainMm || 0) > 0.05;
    const rainLevel = isRain ? Math.min(0.55, 0.14 + (obs.rainMm || 0.5) * 0.09) : 0.0001;
    rainGain.gain.setTargetAtTime(rainLevel, now, 0.6);

    const isSnow = obs.regime === 'snow' || (obs.snowfallCm || 0) > 0.01;
    snowGain.gain.setTargetAtTime(isSnow ? 0.16 : 0.0001, now, 0.7);

    if (lastRegime && obs.regime !== lastRegime) {
      const note = obs.regime === 'rain' ? 440 : obs.regime === 'snow' ? 659.25 : obs.regime === 'storm' ? 293.66 : 523.25;
      chime(note);
    }
    lastRegime = obs.regime;
  }

  return { toggle, update, chime, get enabled() { return enabled; } };
}
