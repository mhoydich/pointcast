// The inside of a stone passage: a little air, and a chord that arrives one partial at a time with the light.
const PARTS = [[73.42, .30, .042], [110, .42, .031], [146.83, .53, .03], [185, .66, .019], [220, .78, .017], [329.63, .88, .009]]; // pitch, when it joins, how loud
export default function voice(sound) {
  const { ctx, out, air, noise } = sound; sound.room({ seconds: 2.8, dark: .75, pre: .014, level: .85 });
  const src = ctx.createBufferSource(), low = ctx.createBiquadFilter(), bed = ctx.createGain(); src.buffer = noise; src.loop = true; low.type = 'lowpass'; low.frequency.value = 88; low.Q.value = .4; bed.gain.value = 0;
  src.connect(low); low.connect(bed); bed.connect(out); src.start(); bed.gain.setTargetAtTime(.09, sound.t, 2);
  const parts = PARTS.map(([f, at, loud], i) => {
    const g = ctx.createGain(), s = ctx.createGain(); g.gain.value = 0; s.gain.value = .75; g.connect(out); g.connect(s); s.connect(air);
    for (const d of [-.17 - i * .05, .19 + i * .06]) { const o = ctx.createOscillator(); o.frequency.value = f + d; o.connect(g); o.start(); } // two that almost agree: slow beating
    return { g, at, loud, now: 0 };
  });
  return {
    // p: how far the sun is. calm 0..1: how long since anybody moved.
    set(p, calm) { for (const [i, x] of parts.entries()) { const k = Math.min(1, Math.max(0, (p - x.at) / .1)), v = x.loud * k * k * (3 - 2 * k) * (i > 2 ? .2 + .8 * calm : 1); if (Math.abs(v - x.now) > 1e-4) { x.now = v; x.g.gain.setTargetAtTime(v, sound.t, 2.4); } } },
    // one small bird, outside, a long way off
    bird() {
      const t0 = sound.t + .1, muffle = ctx.createBiquadFilter(), g = ctx.createGain(); muffle.type = 'lowpass'; muffle.frequency.value = 1900; g.gain.value = .05; muffle.connect(g); g.connect(air);
      for (const [d, f, n] of [[0, 3150, .1], [.21, 2900, .09], [.4, 3050, .13], [1.6, 3100, .09], [1.82, 2820, .12]]) { const o = ctx.createOscillator(), v = ctx.createGain(), t = t0 + d; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .7, t + n); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(1, t + .012); v.gain.setTargetAtTime(0, t + n * .6, .02); o.connect(v); v.connect(muffle); o.start(t); o.stop(t + n + .15); }
      setTimeout(() => { muffle.disconnect(); g.disconnect(); }, 7000);
    },
  };
}
