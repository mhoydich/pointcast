// Two notes that lean in and out as the weight swings each way, and dry sand.
export default function voice(sound) {
  const { ctx, out, air, noise } = sound; sound.room({ seconds: 2.2, dark: .45, pre: .01, level: .62 });
  const loop = () => { const n = ctx.createBufferSource(); n.buffer = noise; n.loop = true; n.start(0, Math.random() * 3); return n; };
  const string = (pan) => {
    const g = ctx.createGain(), p = ctx.createStereoPanner(), w = ctx.createGain(); g.gain.value = 0; p.pan.value = pan; w.gain.value = .7; g.connect(p); p.connect(out); p.connect(w); w.connect(air);
    const os = [[1, 1], [2.001, .2], [3.002, .075]].map(([r, a]) => { const o = ctx.createOscillator(), v = ctx.createGain(); v.gain.value = a; o.connect(v); v.connect(g); o.start(); return [o, r]; });
    const b = ctx.createBiquadFilter(), bv = ctx.createGain(); b.type = 'bandpass'; b.Q.value = 22; bv.gain.value = 1.5; loop().connect(b); b.connect(bv); bv.connect(g);
    return { g, tune(f) { for (const [o, r] of os) o.frequency.value = f * r; b.frequency.value = f * 2; } };
  };
  const lo = string(-.16), hi = string(.16); lo.tune(110); hi.tune(165);
  const sand = ctx.createBiquadFilter(), sg = ctx.createGain(), sp = ctx.createStereoPanner(); sand.type = 'bandpass'; sand.frequency.value = 4300; sand.Q.value = .7; sg.gain.value = 0; loop().connect(sand); sand.connect(sg); sg.connect(sp); sp.connect(out);
  const wire = ctx.createBiquadFilter(), wg = ctx.createGain(); wire.type = 'bandpass'; wire.frequency.value = 410; wire.Q.value = 14; wg.gain.value = 0; loop().connect(wire); wire.connect(wg); wg.connect(out); wg.connect(air);
  const to = (p, v, k = .05) => p.setTargetAtTime(v, sound.t, k);
  return {
    held(strain, speed) { to(wg.gain, strain * Math.min(1, speed * 5) * .12, .06); to(wire.frequency, 380 + strain * 90, .1); },
    away(f) { lo.tune(110); hi.tune(110 * f); to(wg.gain, 0); },
    swing(u, v, speed, x) { to(lo.g.gain, .135 * Math.min(1, u) ** 1.3, .07); to(hi.g.gain, .108 * Math.min(1, v) ** 1.3, .07); to(sg.gain, .075 * Math.min(1, speed / 4) ** 1.4, .04); to(sand.frequency, 3300 + 500 * Math.min(5, speed), .05); to(sp.pan, Math.max(-.7, Math.min(.7, x * .7)), .05); },
    board(u) { const e = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0; to(sg.gain, .035 * e, .08); to(sand.frequency, 1900, .1); to(sp.pan, u * 1.4 - .7, .05); },
    ring(f) { for (const [k, p] of [[1, -.15], [f, .15]]) sound.strike(110 * k * 2, { gain: .1, attack: .01, air: .8, pan: p, modes: [[.5, .8, 4.2], [1, 1, 3.4], [2.01, .28, 1.8], [3.03, .1, .9]] }); },
  };
}
