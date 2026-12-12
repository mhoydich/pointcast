/* PointCast • Good Fortune
   A small score in D pentatonic. The room, wheels and instruments are
   synthesized locally. No samples, network requests or playback on load. */
(() => {
  'use strict';
  let ctx, dry, room, output, silk, wood, harp, voices, bellAir;
  let quiet = false, last = -1, phrase;
  const tau = Math.PI * 2;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const rand = () => Math.random() * 2 - 1;
  const cadence = [
    // resting chord, three strikes, melodic answer
    [[38, 45, 54, 59], [62, 69, 76], [81, 78, 74, 71, 74]],
    [[35, 42, 50, 57], [59, 66, 74], [78, 76, 74, 69, 71]],
    [[33, 40, 47, 54], [57, 64, 71], [76, 78, 81, 76, 69]],
    [[40, 47, 54, 57], [64, 71, 78], [83, 81, 78, 74, 76]]
  ];
  let score = cadence[0];

  function gain(to, amount = 1) {
    const node = ctx.createGain();
    node.gain.value = amount;
    node.connect(to);
    return node;
  }

  function pan(to, position) {
    if (!ctx.createStereoPanner || !position) return to;
    const node = ctx.createStereoPanner();
    node.pan.value = position;
    node.connect(to);
    return node;
  }

  function wave(partials) {
    return ctx.createPeriodicWave(new Float32Array(partials.length), new Float32Array(partials));
  }

  function buffer(seconds, channels, fill) {
    const b = ctx.createBuffer(channels, Math.floor(seconds * ctx.sampleRate), ctx.sampleRate);
    for (let i = 0; i < channels; ++i) fill(b.getChannelData(i), ctx.sampleRate, i);
    return b;
  }

  function build() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    ctx = new Audio();
    const limit = ctx.createDynamicsCompressor();
    limit.threshold.value = -11;
    limit.knee.value = 10;
    limit.ratio.value = 4;
    limit.attack.value = .004;
    limit.release.value = .25;
    output = gain(ctx.destination, quiet ? 0 : .87);
    limit.connect(output);
    dry = gain(limit, 1.35);

    // Diffuse stereo tail with small early reflections and duller late ones.
    room = ctx.createConvolver();
    room.buffer = buffer(3.2, 2, (data, sr, side) => {
      let air = 0;
      for (let i = Math.floor(.023 * sr); i < data.length; i++) {
        const u = i / data.length;
        air += (.58 - .49 * u) * (rand() - air);
        const tail = (1 - u) * (1 - u);
        data[i] = air * Math.min(1, u * 55) * tail * tail;
      }
      for (const t of [.017, .027, .049, .071, .096]) {
        data[Math.floor(sr * (t + side * .004))] += rand() * 3;
      }
    });
    room.connect(gain(dry, .68));

    harp = wave([0, 1, .36, .19, .06, .048, .015, 0, .009]);
    voices = [
      wave([0, .80, .28, .42, .66, .47, .14, .12, .18, .09, .03, .018, .01]),
      wave([0, .92, .74, .24, .36, .14, .03, .015, .01, .025, .016]),
      wave([0, 1, .33, .18, .035, .02, .04, .012])
    ];
    wood = buffer(.105, 1, (data, sr) => {
      for (let i = 0; i < data.length; i++) {
        const t = i / sr;
        data[i] = (.63 * Math.sin(tau * 362 * t) + .28 * Math.sin(tau * 862 * t)) *
          Math.exp(-65 * t) + rand() * .32 * Math.exp(-310 * t);
      }
    });
    bellAir = buffer(1, 1, data => {
      for (let i = 0; i < data.length; i++) data[i] = rand();
    });

    // A brushed wooden ratchet. One buffer per instrument, three independent
    // transports. The changing tick spacing is sample-accurate even on mobile.
    silk = buffer(4.32, 1, (data, sr) => {
      const decay = Math.exp(-128 / sr);
      let grain = 0, phase = 0, peak = 0;
      let sin = 0, cos = 1, ds = 0, dc = 1;
      for (let i = 0; i < data.length; i++) {
        const t = i / sr;
        const speed = 6 + Math.min(1, t * 1.65) * 13 - Math.max(0, t - 1.45) * 5.4;
        phase += speed / sr;
        if (phase >= 1) {
          phase -= 1;
          peak = .73 + .18 * rand();
          const step = tau * 695 * (.98 + .08 * rand()) / sr;
          sin = 0; cos = 1;
          ds = Math.sin(step); dc = Math.cos(step);
        }
        grain += .19 * (rand() - grain);
        data[i] = grain * (.49 + .27 * phase) + peak * (grain + .38 * sin + .3 * sin * cos);
        // Advance the resonator without evaluating trig functions per sample.
        const next = sin * dc + cos * ds;
        cos = cos * dc - sin * ds;
        sin = next;
        peak *= decay;
      }
    });
  }

  async function start() {
    if (quiet) return false;
    try {
      if (!ctx || ctx.state === 'closed') build();
      if (!ctx || !silk) return false;
      if (ctx.state !== 'running') {
        // Resume AND start a one-frame buffer inside the initiating gesture.
        const ready = ctx.resume();
        const silent = ctx.createBufferSource();
        silent.buffer = ctx.createBuffer(1, 1, ctx.sampleRate);
        silent.connect(ctx.destination);
        silent.start();
        await ready;
      }
      return ctx.state === 'running';
    } catch { return false; }
  }

  function fade(node, t, seconds) {
    if (!node) return;
    node.gain.setTargetAtTime(0, t, seconds / 6);
  }

  function finish() {
    if (!ctx || !phrase) return;
    const t = ctx.currentTime;
    fade(phrase.bus, t, .24);
    for (const source of phrase.sources) {
      try { source.stop(t + .26); } catch {}
    }
    phrase = null;
  }

  function mute(value) {
    quiet = !!value;
    if (quiet) finish();
    if (output) output.gain.setTargetAtTime(quiet ? 0 : .87, ctx.currentTime, .012);
  }

  function prepare() {
    if (quiet || !ctx || !silk || ctx.state === 'closed') return false;
    if (!phrase) {
      const bus = gain(dry);
      bus.connect(room);
      phrase = {bus, sources: new Set(), wheels: [], struck: [], resolved: false};
    }
    return true;
  }

  function play(source, t, seconds) {
    const sources = phrase.sources;
    sources.add(source);
    source.onended = () => sources.delete(source);
    source.start(t);
    source.stop(t + seconds);
  }

  function envelope(to, t, level, attack, decay) {
    const amp = gain(to, 0), v = amp.gain;
    v.setValueAtTime(0, t);
    v.linearRampToValueAtTime(level, t + attack);
    v.exponentialRampToValueAtTime(.00002, t + attack + decay);
    v.linearRampToValueAtTime(0, t + attack + decay + .02);
    return amp;
  }

  function sample(data, rate, to, t, seconds) {
    const s = ctx.createBufferSource();
    s.buffer = data;
    s.playbackRate.value = rate;
    s.connect(to);
    play(s, t, seconds);
  }

  function tone(f, shape, to, t, seconds, cents = 0) {
    const osc = ctx.createOscillator();
    if (shape) osc.setPeriodicWave(shape);
    osc.frequency.value = f;
    osc.detune.setValueAtTime(cents, t);
    osc.detune.linearRampToValueAtTime(cents * .37, t + seconds * .45);
    osc.detune.linearRampToValueAtTime(cents * 1.1, t + seconds);
    osc.connect(to);
    play(osc, t, seconds);
  }

  function knock(t, pos, level, rate) {
    sample(wood, rate, gain(pan(phrase.bus, pos), level), t, .17);
  }

  function pluck(n, t, pos, level, length) {
    const node = pan(phrase.bus, pos);
    const damp = ctx.createBiquadFilter();
    damp.type = 'lowpass';
    damp.frequency.setValueAtTime(4600, t);
    damp.frequency.exponentialRampToValueAtTime(hz(n) * 1.36, t + length * .45);
    damp.connect(node);
    tone(hz(n), harp, envelope(damp, t, level, .008, length), t, length + .04, 2);
  }

  function choir(notes, t, level, rise, decay) {
    notes.forEach((n, i) => {
      const at = t + i * .076;
      const f = hz(n);
      const shape = voices[f < 135 ? 0 : f < 240 ? 1 : 2];
      for (const side of [-1, 1]) {
        const amp = envelope(pan(phrase.bus, .38 * side), at, level * (1 - .12 * i), rise, decay);
        tone(f, shape, amp, at, rise + decay + .05, side * (4.2 + rand()));
      }
    });
  }

  function breath(t, length, pos, level, from, to) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(from, t);
    filter.frequency.exponentialRampToValueAtTime(to, t + length);
    filter.Q.value = 1.3;
    filter.connect(envelope(pan(phrase.bus, pos), t, level, length * .46, length * .54));
    sample(bellAir, .85, filter, t, length);
  }

  function spin() {
    finish();
    const advance = 1 + Math.floor(Math.random() * (cadence.length - (last < 0 ? 0 : 1)));
    last = (last + advance) % cadence.length;
    score = cadence[last];
    if (!prepare()) return;
    const t = ctx.currentTime + .008;
    knock(t, 0, .33, .72);
    breath(t, .84, -.15, .085, 460, 2180);
    choir([45, 52, 59], t, .049, 1.34, 5.4);
    [.9, .973, 1.035].forEach((rate, i) => {
      const at = t + .043 * i;
      const bus = gain(pan(phrase.bus, (i - 1) * .6));
      phrase.wheels.push(bus);
      const amp = gain(bus, 0);
      amp.gain.setValueAtTime(0, at);
      amp.gain.linearRampToValueAtTime(.135, at + .18);
      amp.gain.linearRampToValueAtTime(.108, at + 1.4);
      amp.gain.linearRampToValueAtTime(0, at + 4.05);
      sample(silk, rate, amp, at, 4.1);
    });
    [57, 64, 69, 71, 76, 81].forEach((n, i) =>
      pluck(n, t + [.09, .43, .72, 1.08, 1.53, 2.03][i], .45 * Math.sin(i * 2), .085 - i * .009, 2.5));
  }

  function land(i) {
    if (!prepare() || ![0, 1, 2].includes(i) || phrase.struck[i]) return;
    phrase.struck[i] = true;
    const t = ctx.currentTime + .004, pos = (i - 1) * .42;
    fade(phrase.wheels[i], t, .065);
    if (i === 2) phrase.wheels.forEach(w => fade(w, t, .09));
    knock(t, pos, .27, 1.04 + i * .16);
    knock(t + .036, pos, .08, .88 + i * .1);
    const node = pan(phrase.bus, pos);
    const f = hz(score[1][i]);
    // Hand-struck bronze, with a slower beating pair near its fundamental.
    [[1,.129,4.8],[1.003,.061,3.6],[2.008,.052,2.3],[2.73,.018,.79],[4.07,.013,.43]]
      .forEach(([ratio, level, seconds]) =>
        tone(f * ratio, null, envelope(node, t, level, .009, seconds), t, seconds + .04));
  }

  function bloom() {
    if (!prepare() || phrase.resolved) return;
    phrase.resolved = true;
    const t = ctx.currentTime + .012;
    phrase.wheels.forEach(w => fade(w, t, .11));
    breath(t, 1.1, .2, .069, 1920, 480);
    choir(score[0], t, .074, .53, 8.7);
    score[0].forEach((n, i) => pluck(n, t + i * .066, (i - 1.5) * .21, .14, 4.6));
    score[2].forEach((n, i) => {
      const at = t + [.39, .91, 1.19, 1.75, 2.62][i];
      pluck(n, at, .3 * Math.cos(i * 2), i === 4 ? .083 : .071, i === 4 ? 4.4 : 3.1);
      pluck(n - 12, at + .47, -.4 * Math.cos(i * 2), .032, 3.6);
    });
  }

  function tap() {
    if (!prepare()) return;
    const t = ctx.currentTime + .004;
    knock(t, 0, .105, 1.6);
    pluck(81, t, 0, .036, .73);
  }

  window.FortuneSound = Object.freeze({start, mute, spin, land, bloom, tap, finish});
})();
