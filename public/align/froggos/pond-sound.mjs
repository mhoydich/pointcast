// Root, air cutoff and probability of hearing a droplet instead of a frog.
const VOICES = {
  earth: [146.83, 480, 0.25],
  water: [164.81, 920, 0.80],
  fire:  [196.00, 710, 0.40],
  air:   [220.00, 1480, 0.55],
};

export function createPondSound() {
  let ctx, noise, reed, room, timer, suspendTimer, turn = 0;
  let voice = VOICES.air;

  // Each channel has its own wind. Taper the seam to keep the loop click-free.
  function makeWind() {
    const buf = ctx.createBuffer(2, 9 * ctx.sampleRate, ctx.sampleRate);
    for (let channel = 0; channel < 2; channel++) {
      const data = buf.getChannelData(channel);
      let brown = 0;
      for (let i = 0; i < data.length; i++) {
        brown = brown * 0.967 + (Math.random() - 0.5) * 0.14;
        data[i] = brown * Math.min(1, i / 600, (data.length - i) / 600);
      }
    }
    return buf;
  }

  function track(source) {
    const { sources } = room;
    sources.add(source);
    source.onended = () => sources.delete(source);
    return source;
  }

  function buildRoom() {
    const bus = ctx.createGain(), wind = ctx.createBiquadFilter();
    const now = ctx.currentTime;
    room = { bus, wind, sources: new Set(), hum: [], last: -1 };
    bus.gain.setValueAtTime(0, now);
    bus.gain.setTargetAtTime(0.58, now, 0.12);
    bus.connect(ctx.destination);
    const breeze = track(ctx.createBufferSource()), level = ctx.createGain();
    breeze.buffer = noise;
    breeze.loop = true;
    wind.frequency.value = voice[1];
    wind.Q.value = 0.25;
    level.gain.value = 0.115;
    breeze.connect(wind).connect(level).connect(bus);
    breeze.start(now, Math.random() * 8);
    const swell = track(ctx.createOscillator()), depth = ctx.createGain();
    swell.frequency.value = 0.072;
    depth.gain.value = 0.032;
    swell.connect(depth).connect(level.gain);
    swell.start();
    for (const ratio of [1, 1.5]) {
      const tone = track(ctx.createOscillator()), pad = ctx.createGain();
      tone.frequency.value = voice[0] * ratio;
      pad.gain.value = 0.012 / ratio;
      tone.connect(pad).connect(bus);
      tone.start();
      room.hum.push({ tone, ratio });
    }
    ambient();
  }

  function setElement(element) {
    voice = Object.hasOwn(VOICES, element) ? VOICES[element] : VOICES.air;
    if (!room) return;
    const now = ctx.currentTime;
    room.wind.frequency.setTargetAtTime(voice[1], now, 0.45);
    for (const { tone, ratio } of room.hum) {
      tone.frequency.setTargetAtTime(voice[0] * ratio, now, 0.18);
    }
  }

  function sound(at, freq, level, length, pan, shape = 'bell') {
    const osc = track(ctx.createOscillator()), amp = ctx.createGain(), side = ctx.createStereoPanner();
    const frog = shape === 'frog', drop = shape === 'drop';
    if (frog) osc.setPeriodicWave(reed);
    osc.frequency.setValueAtTime(freq * (drop ? 0.55 : frog ? 0.84 : 1), at);
    osc.frequency.exponentialRampToValueAtTime(freq, at + 0.045);
    if (frog) osc.frequency.exponentialRampToValueAtTime(freq * 0.72, at + length);
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(level, at + (drop ? 0.009 : 0.045));
    if (frog) amp.gain.linearRampToValueAtTime(level * 0.70, at + length * 0.62);
    amp.gain.exponentialRampToValueAtTime(0.00001, at + length);
    side.pan.value = pan;
    osc.connect(amp).connect(side).connect(room.bus);
    osc.start(at);
    osc.stop(at + length);
  }

  function ambient() {
    timer = setTimeout(() => {
      if (!room) return;
      const at = ctx.currentTime, pan = Math.random() * 1.5 - 0.75;
      if (Math.random() < voice[2]) {
        sound(at, voice[0] * (Math.random() < 0.5 ? 4 : 6), 0.032, 0.45, pan, 'drop');
      } else {
        const freq = voice[0] * (Math.random() < 0.5 ? 1.5 : 2);
        sound(at, freq, 0.028, 0.23, pan, 'frog');
        sound(at + 0.28, freq * 1.04, 0.021, 0.16, pan, 'frog');
      }
      ambient();
    }, 3700 + Math.random() * 6800);
  }

  function note(kind) {
    if (!room || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now - room.last < 0.14) return;
    room.last = now;
    const root = voice[0];
    if (kind === 'drop') return sound(now, root * 4, 0.065, 0.45, 0, 'drop');
    const chord = { in: [2, 3], out: [2, 1.5], align: [2, 3, 4], bloom: [3, 4, 6], finish: [4, 3, 2, 1] };
    const tones = Object.hasOwn(chord, kind) ? chord[kind] : [];
    tones.forEach((ratio, i) => {
      const at = now + i * (kind === 'finish' ? 0.36 : 0.15);
      const volume = (kind === 'in' || kind === 'out' ? 0.038 : 0.066) / (1 + i * 0.3);
      sound(at, root * ratio, volume, 2.9, i % 2 ? 0.17 : -0.17);
      sound(at, root * ratio * 2.006, volume * 0.21, 1.1, 0);
    });
  }

  function mute() {
    ++turn;
    clearTimeout(timer);
    if (!ctx || ctx.state === 'closed') return;
    if (room) {
      const now = ctx.currentTime;
      room.bus.gain.setTargetAtTime(0, now, 0.005);
      for (const source of room.sources) source.stop(now + 0.04);
      room = null;
    }
    clearTimeout(suspendTimer);
    suspendTimer = setTimeout(() => ctx.suspend().catch(() => {}), 85);
  }

  async function enable(element) {
    const request = ++turn;
    clearTimeout(suspendTimer);
    try {
      ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      await ctx.resume();
      if (request !== turn) return false;
      if (ctx.state !== 'running' || document.hidden) { mute(); return false; }
      setElement(element);
      noise ??= makeWind();
      reed ??= ctx.createPeriodicWave(new Float32Array(6), Float32Array.of(0, 0.76, 1, 0.56, 0.3, 0.12));
      if (!room) buildRoom();
      return true;
    } catch {
      if (request === turn) destroy();
      return false;
    }
  }

  function destroy() {
    mute();
    clearTimeout(suspendTimer);
    ctx?.close().catch(() => {});
    ctx = noise = reed = null;
  }

  return { enable, mute, setElement, note, destroy };
}
