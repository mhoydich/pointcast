// A dark field, and one small glass note for every star.
import { mag, bv } from './stars.js';
const LYDIAN = [293.66, 329.63, 369.99, 415.3, 440, 493.88, 554.37, 587.33, 659.26, 739.99, 830.61, 880, 987.77, 1108.73, 1174.66]; // D lydian, two octaves
export default function voice(sound) {
  const { ctx, out, air, noise } = sound; sound.room({ seconds: 5, dark: .35, pre: .02, level: .6 });
  const n = ctx.createBufferSource(), b = ctx.createBiquadFilter(), v = ctx.createGain(); n.buffer = noise; n.loop = true; b.type = 'lowpass'; b.frequency.value = 340; v.gain.value = 0; n.connect(b); b.connect(v); v.connect(out); n.start(); v.gain.setTargetAtTime(.022, sound.t, 3);
  const bow = ctx.createGain(), os = [1, 1.003, 2].map((r, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); g.gain.value = [1, .8, .1][i]; o.frequency.value = 220 * r; o.connect(g); g.connect(bow); o.start(); return [o, r]; }); bow.gain.value = 0; bow.connect(out); bow.connect(air);
  let cricket = sound.t + 7, note = 293.66;
  return {
    // blue and high: higher. bright: louder. where it is: left or right.
    star(i, a, side) { const k = Math.min(1, Math.max(0, .5 - bv[i] * .22 + a.alt / 1.5 * .55)), f = LYDIAN[Math.round(k * (LYDIAN.length - 1))]; note = f; sound.strike(f, { gain: .045 + .05 * Math.min(1, Math.max(0, (4 - mag[i]) / 5)), attack: .003, air: .85, pan: Math.max(-.7, Math.min(.7, side * 1.2)), modes: [[1, 1, 4.2], [2.76, .28, 2], [5.4, .1, .9]] }); },
    thread(on) { if (!on) return; const t = sound.t; for (const [o, r] of os) o.frequency.setTargetAtTime(note / 2 * r, t, .16); bow.gain.setTargetAtTime(.014, t, .12); bow.gain.setTargetAtTime(0, t + .55, .5); },
    night() { const t = sound.t; if (t < cricket) return; cricket = t + 6 + Math.random() * 11; const p = ctx.createStereoPanner(), g = ctx.createGain(); p.pan.value = -.55; g.gain.value = .006; g.connect(p); p.connect(out); for (let j = 0; j < 2 + Math.floor(Math.random() * 3); j++) for (let i = 0; i < 3; i++) { const o = ctx.createOscillator(), e = ctx.createGain(), at = t + j * .5 + i * .055; o.frequency.value = 3050; e.gain.setValueAtTime(0, at); e.gain.linearRampToValueAtTime(1, at + .014); e.gain.linearRampToValueAtTime(0, at + .042); o.connect(e); e.connect(g); o.start(at); o.stop(at + .06); } setTimeout(() => p.disconnect(), 3500); },
  };
}
