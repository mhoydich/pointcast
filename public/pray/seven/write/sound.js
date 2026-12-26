// A finger in ash, a small bowl, and something burning too slowly to hear properly.
export default function voice(sound) {
  const { ctx, out, air, noise } = sound; sound.room({ seconds: 3.4, dark: .7, pre: .012, level: .7 });
  const n = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), hp = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noise; n.loop = true; lp.type = 'lowpass'; lp.frequency.value = 900; hp.type = 'highpass'; hp.frequency.value = 160; g.gain.value = 0; n.connect(lp); lp.connect(hp); hp.connect(g); g.connect(out); n.start();
  const hum = (f, pan) => { const v = ctx.createGain(), p = ctx.createStereoPanner(), w = ctx.createGain(); v.gain.value = 0; p.pan.value = pan; w.gain.value = .6; for (const [r, a] of [[1, 1], [1.0021, .8], [2, .12]]) { const o = ctx.createOscillator(), q = ctx.createGain(); o.frequency.value = f * r; q.gain.value = a; o.connect(q); q.connect(v); o.start(); } v.connect(p); p.connect(out); p.connect(w); w.connect(air); return v; };
  const low = hum(92.5, -.1), fifth = hum(138.8, .14), to = (p, v, k) => p.setTargetAtTime(v, sound.t, k); let next = 0;
  const bowl = (gain) => sound.strike(185, { gain, air: .9, attack: .005, modes: [[1, 1, 7], [1.0062, .8, 7], [2.71, .3, 3.2], [5.12, .09, 1.2]] });
  return {
    brush(speed) { to(g.gain, Math.min(.05, speed * .02), .05); to(lp.frequency, 620 + Math.min(900, speed * 260), .06); },
    light() { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain(), t = sound.t; s.buffer = noise; b.type = 'bandpass'; b.frequency.value = 2400; b.Q.value = .6; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.05, t + .05); v.gain.setTargetAtTime(0, t + .12, .14); s.connect(b); b.connect(v); v.connect(out); v.connect(air); s.start(t); s.stop(t + 1); bowl(.075); next = t + 2; },
    burn(bend, on) { to(low.gain, .03 * on, .8); to(fifth.gain, .02 * on * bend, .7); const t = sound.t; if (on && t > next) { next = t + .25 + Math.random() ** 2 * 2.6; const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain(), p = ctx.createStereoPanner(); s.buffer = noise; b.type = 'bandpass'; b.frequency.value = 2600 + Math.random() * 3800; b.Q.value = 3; p.pan.value = Math.random() * .5 - .25; v.gain.setValueAtTime(.012 + Math.random() * .022, t); v.gain.setTargetAtTime(0, t + .001, .004); s.connect(b); b.connect(v); v.connect(p); p.connect(out); s.start(t, Math.random() * 3); s.stop(t + .05); } },
    end() { bowl(.045); },
  };
}
