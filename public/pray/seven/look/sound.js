// Outdoors under a tree: leaves, a few birds a long way apart, and what happens to them when the light goes.
export default function voice(sound) {
  const { ctx, out, air, noise } = sound; sound.room({ seconds: 1.3, dark: .5, pre: .03, level: .28 });
  const band = (f, q, pan, off) => { const n = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain(), p = ctx.createStereoPanner(); n.buffer = noise; n.loop = true; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; v.gain.value = 0; p.pan.value = pan; n.connect(b); b.connect(v); v.connect(p); p.connect(out); n.start(0, off); return v; };
  const leaves = [band(1500, .45, -.45, .3), band(2300, .5, .4, 1.4), band(4700, .7, .05, 2.6)], to = (p, v, k) => p.setTargetAtTime(v, sound.t, k);
  const deep = ctx.createGain(); deep.gain.value = 0; deep.connect(out); deep.connect(air); for (const [f, a] of [[55, 1], [55.31, 1], [82.5, .4], [110.2, .16]]) { const o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.value = f; v.gain.value = a; o.connect(v); v.connect(deep); o.start(); }
  // each bird: where it sits, how high it sings, what its phrase is like: [when, from, to, length] in seconds and hertz
  const BIRDS = [{ pan: -.6, far: .5, every: [6, 13], quiet: 84, say: () => { const b = 2700 + Math.random() * 300; return [0, .16, .3, .55].slice(0, 2 + Math.floor(Math.random() * 3)).map((d, i) => [d, b * (1 + i * .08), b * (.82 + i * .08), .1]); } },
    { pan: .55, far: .75, every: [9, 19], quiet: 90, say: () => Array.from({ length: 5 + Math.floor(Math.random() * 5) }, (_, i) => [i * .085, 4300, 3700 + (i % 2) * 260, .05]) },
    { pan: .1, far: .9, every: [13, 26], quiet: 96, say: () => [[0, 1850, 2240, .32], [.46, 2240, 1700, .42]] },
    { pan: -.2, far: .85, every: [17, 34], quiet: 99, say: () => [[0, 3300, 3350, .5], [.7, 2950, 2980, .5], [1.4, 2620, 2600, .7]] }].map((b) => ({ ...b, next: 1.5 + Math.random() * 7 }));
  const sing = (b) => { const t0 = sound.t + .04, p = ctx.createStereoPanner(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), w = ctx.createGain(); p.pan.value = b.pan; lp.type = 'lowpass'; lp.frequency.value = 7600 - b.far * 3600; g.gain.value = .038 * (1.15 - b.far * .8); w.gain.value = b.far; lp.connect(g); g.connect(p); p.connect(out); p.connect(w); w.connect(air); let end = 0; for (const [d, f, h, n] of b.say()) { const o = ctx.createOscillator(), v = ctx.createGain(), t = t0 + d; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(h, t + n); v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(1, t + Math.min(.02, n * .3)); v.gain.setTargetAtTime(0, t + n * .62, n * .16); o.connect(v); v.connect(lp); o.start(t); o.stop(t + n * 2 + .05); end = Math.max(end, d + n * 2); } setTimeout(() => { p.disconnect(); w.disconnect(); }, end * 1000 + 1500); };
  const cricket = (pan, f) => { const t0 = sound.t + .02, p = ctx.createStereoPanner(), g = ctx.createGain(); p.pan.value = pan; g.gain.value = .011; g.connect(p); p.connect(out); for (let i = 0; i < 3; i++) { const o = ctx.createOscillator(), v = ctx.createGain(), t = t0 + i * .052; o.frequency.value = f; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(1, t + .012); v.gain.linearRampToValueAtTime(0, t + .036); o.connect(v); v.connect(g); o.start(t); o.stop(t + .05); } setTimeout(() => p.disconnect(), 700); };
  let last = 0, chirps = [0, 0], breath = false;
  return {
    set({ clock, wind, dark, hand, bead }) {
      const t = sound.t; if (t - last < .1) return; last = t; const gust = .45 + .55 * Math.sin(clock * .37) * Math.sin(clock * .23 + 1.3) + .2 * Math.sin(clock * 1.1), a = Math.max(0, wind * (.35 + .65 * Math.max(0, gust)) + hand * .5) * (1 - dark);
      to(leaves[0].gain, .046 * a, .5); to(leaves[1].gain, .035 * a, .4); to(leaves[2].gain, .017 * a * a, .3); to(deep.gain, .026 * dark * dark, 1.6);
      for (const b of BIRDS) if (clock > b.next) { const awake = clock < b.quiet || clock > 128 + b.quiet * .16 - 12; if (awake) sing(b); b.next = clock + (awake ? b.every[0] + Math.random() * (b.every[1] - b.every[0]) : 1.5); }
      if (clock < 1) for (const b of BIRDS) b.next = Math.min(b.next, clock + 1 + Math.random() * 7);
      if (dark > .92) { if (t > chirps[0]) { cricket(-.5, 4620); chirps[0] = t + .62 + Math.random() * .05; } if (clock > 111 && t > chirps[1]) { cricket(.6, 4390); chirps[1] = t + .71 + Math.random() * .05; } }
      if (bead && !breath) { breath = true; to(leaves[0].gain, .05, .9); to(leaves[1].gain, .04, .9); } if (!bead && clock < 100) breath = false;
    },
  };
}
