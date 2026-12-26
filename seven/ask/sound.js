// A stone pipe, open at the top, with water at the bottom.
const NOTES = [440, 523.25, 587.33, 659.26, 783.99, 880];
export default function voice(sound) {
  const { ctx, out, air, noise } = sound; sound.room({ seconds: 6.5, dark: .82, pre: .045, level: .95 });
  const breath = ctx.createGain(); breath.gain.value = 0; breath.connect(out);
  const src = ctx.createBufferSource(); src.buffer = noise; src.loop = true; for (const [f, a] of [[41, 1.6], [68, 1]]) { const b = ctx.createBiquadFilter(), v = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 9; v.gain.value = a; src.connect(b); b.connect(v); v.connect(breath); } src.start(); breath.gain.setTargetAtTime(.34, sound.t, 2);
  // the slap of the walls: two late echoes, a round trip of the shaft apart
  const slap = ctx.createGain(), dull = ctx.createBiquadFilter(), d1 = ctx.createDelay(1.2), d2 = ctx.createDelay(1.2), g1 = ctx.createGain(), g2 = ctx.createGain(); dull.type = 'lowpass'; dull.frequency.value = 900; g1.gain.value = .4; g2.gain.value = .18; slap.connect(d1); d1.connect(g1); g1.connect(dull); d1.connect(d2); d2.connect(g2); g2.connect(dull); dull.connect(out); dull.connect(air);
  let wait = 5, tune = [];
  const shaft = (node, dry, wet, echo = 0) => { const a = ctx.createGain(), b = ctx.createGain(), c = ctx.createGain(); a.gain.value = dry; b.gain.value = wet; c.gain.value = echo; node.connect(a); node.connect(b); node.connect(c); a.connect(out); b.connect(air); c.connect(slap); };
  function burst(at, len, f, q, gain, type = 'bandpass') { const n = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain(); n.buffer = noise; b.type = type; b.frequency.value = f; b.Q.value = q; v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(gain, at + .004); v.gain.setTargetAtTime(0, at + .008, len / 4); n.connect(b); b.connect(v); n.start(at, Math.random() * 3); n.stop(at + len * 1.6 + .05); return v; }
  // a drop: the bubble it makes sings a short note that slides up
  function plink(f, gain, at = sound.t + .02) { const o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.setValueAtTime(f * .82, at); o.frequency.exponentialRampToValueAtTime(f, at + .03); v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(gain, at + .003); v.gain.setTargetAtTime(0, at + .012, .045); o.connect(v); shaft(v, .12, 1, .3); o.start(at); o.stop(at + .5); }
  return {
    depth(h) { const t = Math.min(1.1, 2 * h / 343); d1.delayTime.value = t; d2.delayTime.value = t; },
    lift() { shaft(burst(sound.t, .09, 700, .8, .03), .8, .3); },
    leave() { shaft(burst(sound.t, .16, 1500, .6, .012), .8, .3); },
    knock(z, h) { const at = sound.t + z / 343, k = 1 / (1 + z / 14); shaft(burst(at, .05, 1250, 3, .3 * k), .3, 1, .5); shaft(burst(at + .013, .2, 2600, 1, .05 * k), .2, .8); },
    splash(late, power, h) {
      const at = sound.t + late, k = .8 + .2 * power, o = ctx.createOscillator(), v = ctx.createGain(); o.frequency.setValueAtTime(146, at); o.frequency.exponentialRampToValueAtTime(92, at + .3); v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(.42 * k, at + .006); v.gain.setTargetAtTime(0, at + .03, .11); o.connect(v); shaft(v, .35, 1, .8); o.start(at); o.stop(at + 1.2);
      shaft(burst(at, .5, 1500, .5, .13 * k), .22, 1, .6); shaft(burst(at + .05, .9, 3300, .7, .035 * k), .15, .9, .3);
      for (const [f, a, d] of [[82.4, .05, 5], [110, .045, 5.5], [164.8, .026, 4.4], [220, .016, 3.6]]) sound.strike(f, { at: at + .06, gain: a, attack: .5, air: 1, modes: [[1, 1, d], [1.004, .7, d]] });
      for (let i = 0; i < 9; i++) plink(700 + Math.random() * 1500, .012 * Math.random(), at + .25 + Math.random() * 1.3);
      tune = Array.from({ length: 5 }, () => NOTES[Math.floor(Math.random() * NOTES.length)]); wait = late + 3.4;
    },
    tick(dt) { if ((wait -= dt) > 0) return; if (tune.length) { plink(tune.shift(), .05); wait = 1.7 + Math.random() * 1.5; } else { plink(620 + Math.random() * 700, .022); wait = 8 + Math.random() * 6; } },
  };
}
