// One bowl, worked out as the handful of ways it can ring. A crack makes the sides rub, so nothing lasts; each seam gives some of it back.
const MODES = [[1, 1, 4.6], [1.0042, .85, 4.6], [2.71, .42, 2.6], [5.05, .2, 1.1], [8.02, .09, .5]], NOTE = 742;
export default function voice(sound) {
  const { ctx, out, air, noise } = sound; sound.room({ seconds: 1.6, dark: .55, pre: .008, level: .5 });
  const to = (p, v, k) => p.setTargetAtTime(v, sound.t, k), rub = ctx.createGain(), rf = ctx.createBiquadFilter(); rub.gain.value = 0; rf.type = 'bandpass'; rf.frequency.value = 1480; rf.Q.value = 26; const n = ctx.createBufferSource(); n.buffer = noise; n.loop = true; n.connect(rf); rf.connect(rub); rub.connect(out); rub.connect(air); n.start();
  const glow = [1, 1.0035, 2.004].map((r, i) => { const o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.value = NOTE * r; v.gain.value = [.5, .5, .16][i]; o.connect(v); v.connect(rub); o.start(); return [o, r]; });
  const click = (f, q, gain, len, wet = .4, at = sound.t) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain(), w = ctx.createGain(); s.buffer = noise; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; v.gain.setValueAtTime(gain, at); v.gain.setTargetAtTime(0, at + .001, len / 4); w.gain.value = wet; s.connect(b); b.connect(v); v.connect(out); v.connect(w); w.connect(air); s.start(at, Math.random() * 3); s.stop(at + len * 2 + .05); };
  return {
    tap(k) {
      const last = k ** 3.2, pitch = NOTE * (.96 + .015 * k); // it never gets all the way back up: gold is heavy
      const modes = MODES.map(([r, a, d]) => [r, a * (.55 + .45 * k), .07 + (d - .07) * last]); if (k > .9) modes.push([2.08, .3, 2.9]);
      sound.strike(pitch, { gain: .085 + .02 * k, attack: .0015, air: .35 + .4 * k, modes }); click(2600, .8, .1 * (1.25 - k * .8), .03); click(620, 1.4, .09 * (1 - k * .75), .06);
    },
    lift() { click(1900, 1.2, .025, .04); }, seat() { sound.strike(1710, { gain: .05, attack: .001, air: .4, modes: [[1, 1, .09], [2.3, .5, .06]] }); click(3400, 1, .05, .02); }, knock() { click(310, 2.2, .12, .07); click(1500, 1.5, .02, .03); },
    gold(k) { to(rub.gain, k ? .012 + .02 * k : 0, k ? .25 : .12); if (k) { to(rf.frequency, 1300 + 420 * k, .2); for (const [o, r] of glow) to(o.frequency, NOTE * (.94 + .035 * k) * r, .2); } },
    set(k) { sound.strike(NOTE * (.96 + .015 * k) * 2, { gain: .018, attack: .02, air: .9, modes: [[1, 1, 1.6], [1.5, .3, 1]] }); },
    crack() { const t = sound.t; click(3000, .5, .22, .05, .7, t); click(1250, .8, .2, .11, .7, t + .006); for (let i = 0; i < 7; i++) { const at = t + .12 + i * .13 + Math.random() * .12; click(900 + Math.random() * 1700, 5, .05 * (1 - i / 9), .05, .5, at); click(260, 2, .05 * (1 - i / 9), .06, .4, at); } },
  };
}
