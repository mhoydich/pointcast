// The sound of Float: one beach, one breath. What lasts follows the same numbers as the picture, every frame. What happens once is a cue.
const { min, max, abs, exp, sin, cos, sqrt, random, PI } = Math, BP = 'bandpass', LP = 'lowpass', HP = 'highpass';
const clamp = (v, a = 0, b = 1) => min(b, max(a, v)), ease = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k, rnd = (a = 1, b = 0) => b + (a - b) * random(), some = (n, f) => Array.from({ length: n }, f);
const pitch = (V) => 311 * sqrt(300 / max(V, 60)); // it's a bottle: the more room inside, the lower
const size = (V) => Math.cbrt((V + 181.4) * .2387), proud = (V) => size(V) * (1 + 2 * sin(Math.asin(max(-.98, 1 - 885 / (V + 181.4))) / 3)); // centimeters: how big it is, and how much stands out of the water
// small sounds are lists of [when, pitch, how loud, how long it rings, how much it climbs in a second, where, how soft it starts]
const ring = (f, l, climb = 0, x = 0, soft) => l.map(([r, a, len]) => [0, f * r, a, len, climb, x, soft]);
const bubble = (at, mm, a, x = 0, climb = .1) => { const d = 130 / mm + 228 / mm ** 1.5; return [at, 3000 / mm, a, 1 / d, climb * d, x]; }; // air in water rings by its size: three millimeters, one kilohertz
const bubbles = (n, a, b, at, long, g, x = .5, climb) => some(n, () => { const mm = a + (b - a) * random() ** 1.5; return bubble(at + random() ** 1.4 * long, mm, g * (mm / 6) ** .6 * rnd(.3, 1), rnd(-x, x), climb); });
const grains = (n, a, b, at, long, g, early = 1.8) => some(n, () => [at + random() ** early * long, rnd(a, b), g * (.4 * random() ** 2.5 + .07), rnd(.0004, .0014), 0, rnd(-.7, .7), .00005]);

export default function voice(sound) {
  const { ctx } = sound, R = ctx.sampleRate, run = (...n) => n.reduce((a, b) => (a.connect(b), b));
  const gain = (gain = 0) => new GainNode(ctx, { gain }), side = (x = 0) => new StereoPannerNode(ctx, { pan: clamp(x, -1) }), filt = (type, frequency, Q = .5) => new BiquadFilterNode(ctx, { type, frequency, Q });
  // what hasn't changed isn't said again, so a quiet sea costs a phone next to nothing
  const sent = new WeakMap(), to = (p, v, k = .05) => { const o = sent.get(p) ?? 1e9; if (!(abs(v - o) > .001 * abs(o) + 1e-6)) return; sent.set(p, v); p.setTargetAtTime(v, sound.t, k); };

  /* ---------- where it goes ---------- */
  // two shelves are your ears: level in the air, a little dull with the sea up the glass, shut above 500 Hz when you go under with it
  const main = gain(1), air = gain(1), ears = [0, 1].map(() => filt('highshelf', 1150)), near = gain(), echo = gain(), door = filt(LP, 900);
  run(air, ...ears, main, sound.out); near.connect(main); door.connect(air); echo.connect(sound.air); sound.room({ seconds: 1.7, dark: .45, pre: .05, level: .5 }); // open water answers late and softly

  /* ---------- once ---------- */
  const d = sound.noise.getChannelData(0), wide = ctx.createBuffer(2, d.length, R); wide.copyToChannel(d, 0); wide.copyToChannel(d.slice().reverse(), 1); // the noise we're given: forwards in one ear, backwards in the other
  function cast(parts, level = 1, secs = 0, b) { // a list worked out as numbers. With secs it goes round, and more can be added
    const round = secs > 0; if (!round) for (const p of parts) secs = max(secs, p[0] + p[3] * 5.5); const n = Math.ceil(secs * R); b = b ?? ctx.createBuffer(2, n, R); const [l, r] = [0, 1].map((c) => b.getChannelData(c));
    for (const [at, f, a, len, up = 0, x = 0, soft = .0004] of parts) {
      const m = len * 5.5 * R, k = exp(-1 / (len * R)), q = 1 - exp(-1 / (soft * R)), z = (clamp(x, -1) + 1) * PI / 4, gl = level * a * cos(z), gr = level * a * sin(z); let i = at * R | 0, s = 0, c = 1, e = 1, g = 0, cw = 1, sw = 0;
      for (let j = 0; j < m; j++, i++) { if (i >= n) { if (!round) break; i = 0; } if (!(j & 31)) { const w = 2 * PI * f * (1 + up * j / R) / R; cw = cos(w); sw = sin(w); } const t = s * cw + c * sw; c = c * cw - s * sw; s = t; e *= k; g += (1 - g) * q; const v = s * e * g; l[i] += v * gl; r[i] += v * gr; }
    }
    return b;
  }
  const reach = (n, last, wet) => { let w; if (wet) run(n, w = gain(wet), echo); last.onended = () => { n.disconnect(); w?.disconnect(); }; };
  function hit(parts, g, wet = .12, dest = air, at = sound.t) { const n = new AudioBufferSourceNode(ctx, { buffer: cast(parts, g) }); n.connect(dest); reach(n, n, wet); n.start(at + .004); }
  function rush(type, f, q, g, up, down, { after = 0, f2 = f, x = 0, x2 = x, wet = .15, dest = air } = {}) {
    const n = loop(), b = filt(type, f, q), v = gain(), at = sound.t + .004 + after, k = (up + down) * .8; v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(g, at + up); v.gain.setTargetAtTime(0, at + up, down); b.frequency.setTargetAtTime(f2, at, k);
    let o = run(n, b, v); if (x !== x2) { o = side(x); o.pan.setTargetAtTime(x2, at, k); v.connect(o); } o.connect(dest); reach(o, n, wet); n.stop(at + up + down * 7);
  }
  function tone(f, g, up, down, x, wet, from = f) {
    const o = new OscillatorNode(ctx, { frequency: from }), v = gain(), p = side(x), at = sound.t + .004; o.frequency.setTargetAtTime(f, at, .028); v.gain.setTargetAtTime(g, at, up / 2); v.gain.setTargetAtTime(0, at + up * 1.5, down); run(o, v, p, air); reach(p, o, wet); o.start(at); o.stop(at + up * 1.5 + down * 6);
  }

  /* ---------- as long as it lasts ---------- */
  const loop = (buffer = wide) => { const n = new AudioBufferSourceNode(ctx, { buffer, loop: true }); n.start(0, rnd(buffer.duration)); return n; };
  // made when it first speaks, taken away when it has been quiet for a while
  const part = (make) => { let p = null, off = 0; return (on) => { const t = sound.t; if (on) { off = t + 3; p = p ?? make(); } else if (p && t > off) { for (const n of p.ends) { n.stop?.(); n.disconnect(); } p = null; } return p; }; };
  // noise through a filter: how much of it, and how bright
  const stream = (type, f, q, dest = air, made) => { const P = part(() => { const n = loop(made?.()), b = filt(type, f, q), g = gain(); run(n, b, g, dest); return { n, b, g, ends: [n, g] }; }); return (v, hz, k = .1) => { const p = P(v > 1e-4); if (p) { to(p.g.gain, v, k); if (hz) to(p.b.frequency, hz, k * 1.5); } return p; }; };
  const grit = cast(grains(420, 1900, 7200, 0, 3, 1, 1), 1, 3); let suds, pops = 0, waves; const froth = (n = 6) => { for (; n && pops < 6; n--, pops++) suds = cast(some(150, () => bubble(rnd(1.7), .27 * 10 ** (random() ** 1.25), rnd(.04, .17), rnd(-.8, .8), 0)), 1, 1.7, suds); return suds; };
  const swell = [0, .5].map((at) => { const p = side(); p.connect(air); return { go: stream(LP, 400, .5, p), p, at, rate: .1, big: .8 }; }), thin = stream(BP, 3000, .5), foam = stream(HP, 700, .5, air, () => froth()), deep = stream(LP, 170, .6, near), stir = stream(BP, 500, .8, near), roar = stream(LP, 380, .8, door), crackle = stream(BP, 2400, .5, air, () => grit);
  const lungs = part(() => { const n = loop(), top = filt('highshelf', 3300), g = gain(), tube = new DelayNode(ctx, { delayTime: .0082 }), back = gain(.4); top.gain.value = -9; run(n, filt(BP, 430, 1.1), top, g, air); run(n, filt(BP, 1050, 1.6), gain(.45), top); run(g, tube, back, tube); back.connect(air); return { g, ends: [n, g, tube, back] }; });
  // the ball's own note: two voices that nearly agree, the air moving in them, and two that wander up and down the overtones
  const hollow = part(() => {
    const n = loop(), lid = filt(LP, 900), wet = gain(), hush = gain(), sigh = gain(); n.connect(hush); run(n, filt(BP, 560, 1), sigh, lid, main); run(lid, wet, echo);
    waves = waves ?? [[1, .2, .1], [.2, .8, .64, .36, .13, .04]].map((a) => ({ periodicWave: new PeriodicWave(ctx, { imag: [0, ...a], disableNormalization: true }) }));
    const os = [...waves, {}, {}].map((w) => { const o = new OscillatorNode(ctx, w), g = gain(); run(o, g, lid); o.start(); return { o, g, until: 0 }; });
    const bands = [1, .5].map((a) => { const b = filt(BP, 200, 9); run(hush, b, gain(a), lid); return b; }); return { os, bands, hush, sigh, lid, wet, ends: [n, ...os.map((x) => x.o), lid, wet] };
  });

  /* ---------- things that happen ---------- */
  let last = -1, gap = 0, was = null, now = null, f0 = 200, vy = 0, vL = 0, vS = 0, vV = 0, blowing = false, blown = 0, flutter = 0, sunk = 0, fall = 0, landing = 0, leapt = 0, late = null, lit = 0, slow = 0, song = 0; const next = {};
  const due = (what, secs) => { const at = next[what]; if (at > sound.t) return false; next[what] = sound.t + secs; return at > 0; }; // every now and then
  const knock = (g, after = 0) => hit(ring(f0, [[2.02, 1, .05], [3.1, .5, .032], [5.4, .2, .014], [1.01, .6, .07]], -.3, rnd(-.3, .3), .002), g, .2, air, sound.t + after);
  // a little wave comes up against something: a breath of noise, a few big bubbles, and then a trickle of small ones
  const lap = (g, x = rnd(-.7, .7)) => { const x2 = clamp(x + rnd(-.6, .6), -.9, .9), up = rnd(.09, .24), l = [...bubbles(rnd(1, 5), 2.6, 9, up / 2, .4, .62), ...bubbles(rnd(16, 60), .7, 3.1, up / 2, rnd(.7, 1.1), .55, .3, .06)]; for (const b of l) b[5] += mix(x, x2, b[0]); rush(BP, rnd(420, 760), .6, g * .5, up, rnd(.12, .28), { f2: rnd(900, 1700), x, x2 }); hit(l, g); };
  const gurgle = (g, n = 4) => hit(bubbles(n, 3.5, 13, 0, .5, .42, .4, .14), g, 0, near);
  const creak = () => { let t = 0; hit(some(rnd(9, 18), (_, i) => { t += rnd(.055, .085) - .002 * i; return ring(rnd(.985, 1.015), [[430, 1, .012], [985, .6, .007], [1750, .25, .004]], 0, .1, .0006).map((p) => [t, ...p.slice(1)]); }).flat(), rnd(.018, .035)); };
  const CUES = {
    tap() { rush(BP, 1500, .7, .07, .006, .02); hit(grains(26, 2300, 6800, .01, .9, 1), .23); },
    gather() { hit(ring(1, [[143, .5, .05], [281, .8, .05], [465, 1, .042], [694, .7, .034], [969, .5, .026], [1290, .34, .018]], 0, 0, .001), .12); rush(LP, 420, .7, .12, .006, .035); },
    puff(on) { blowing = on; if (on) blown = sound.t; },
    seal() { hit([...ring(3150, [[1, 1, .016], [1.5, .7, .011], [2.24, .4, .007]]), [.052, 5200, .35, .008]], .05, .06); },
    set() { hit(ring(1, [[62, .5, .06], [96, .8, .055], [153, .9, .045], [238, .7, .032], [342, .3, .02]], -1.2, 0, .003), .2, .06); rush(LP, 1500, .6, .09, .014, .05, { f2: 500 }); hit(grains(34, 1500, 4600, .01, .4, 1), .14); },
    hot() { rush(HP, 4300, .7, .035, .008, .06); hit(grains(9, 3500, 8000, 0, .16, 1), .2); },
    lift() { rush(BP, 240, 1.8, .2, .2, .025, { f2: 800 }); hit([[.2, 190, .6, .04, 3, 0, .004], [.215, 410, .4, .022, 3, .1, .002]], .15); gurgle(.14, 6); for (const i of [1, 2, 3]) knock(.07 / i, .06 + i * .38 + rnd(.06)); }, // the sand lets go
    finger(on) { if (on) { hit(ring(1, [[f0 * 2, .8, .03], [1150, .25, .006]], -.8, 0, .002), .05); lap(.12, 0); } },
    under(speed = 10) { const k = .35 + .65 * clamp(speed / 22); hit([bubble(.015, rnd(12, 16), .8, 0, .12), ...bubbles(3, 5, 11, .05, .2, .5, .2, .12), ...bubbles(9, 2.6, 9, .15, 1.2, .32, .5, .15)], .22 * k, 0, near); rush(LP, 900, .8, .22 * k, .03, .09, { f2: 240, wet: 0, dest: near }); },
    out(k = 1) {
      const a = .26 + .49 * k; hit(ring(f0, [[1.9, 1, .032], [4.1, .5, .017], [9.3, .22, .006]], 11, 0, .001), .4 * a, .25); // the pop
      rush(LP, 2600, .6, .48 * a, .008, .08, { f2: 700 }); rush(BP, 2300, .5, .32 * a, .035, .16, { after: .015, f2: 4600, x: -.45, x2: .1 }); rush(HP, 4300, .6, .085 * a, .08, .3, { after: .05, x: .45, x2: -.2 });
      hit([...bubbles(36 * a, 2.2, 13, .01, .32, .34, .6), ...grains(170 * a, 1600, 7500, .06, .9, .36, 1.6), ...bubbles(28 * a, .8, 3, .22, 1.5, .62, .9, .04)], .5 * a, .2);
      // what it was singing down there gets out
      const over = [2, 3, 4, 5, 6].filter((r) => f0 * r > 330 && f0 * r < 900), r = over.includes(song) ? song : over[rnd(over.length) | 0] || 2; song = 0; leapt = k; for (const [m, g, x] of [[r, 1, .12], [r * 1.0024, .42, -.2], [max(1, r - 1), .5, -.1]]) tone(f0 * m, .095 * g * a, .03, .5 + .35 * k, x, 1, f0 * m * .56);
    },
    back() { landing = sound.t + .3; }, // it's only at the top now. The slap comes when it meets the water
  };

  document.addEventListener('visibilitychange', () => { const g = main.gain, t = sound.t; g.cancelScheduledValues(t); if (document.hidden) g.setTargetAtTime(0, t, .002); else { g.setValueAtTime(0, t); g.setTargetAtTime(1, t + .05, .25); } });
  const say = (name, v) => { if (now) f0 = pitch(now.V); CUES[name]?.(v); };

  return {
    frame(s, dt) {
      const t = sound.t, el = min(.1, t - last); gap += dt; now = s; if (el <= 0 || ctx.state !== 'running') return; last = t; if (late) { const [n, v, at] = late; late = null; if (performance.now() - at < 600) say(n, v); }
      // how fast things move, from one frame to the next
      const o = was || s, g = max(gap, .004), soon = (x, y, secs) => x + (y - x) * (1 - exp(-g / secs)), per = abs(s.y - o.y) > 8 || abs(s.L - o.L) > 3 ? 0 : 1 / g, dawn = s.day > o.day && o.day < .84; gap = 0;
      vy = soon(vy, (s.y - o.y) * per, .04); vL = soon(vL, (s.L - o.L) * per, .2); vS = soon(vS, vL, 2); vV = soon(vV, (s.V - o.V) / g, .04); flutter = soon(flutter, rnd(-1, 1), .05); was = { ...s }; const sway = (.6 * sin(t * .71) + .4 * sin(t * 1.27 + 2)) * 130 / f0;

      // where your ears are. When the picture goes dark for a moment, so does this
      f0 = pitch(s.V); const Ro = size(s.V), rest = proud(s.V), top = s.y + Ro - s.L, wet = s.L > s.bed + 1 && s.made > .5, u = ease(-12.8, 0, s.L), down = wet ? ease(.1 * Ro + .3, -.45, top) : 0, light = 1 - .95 * ease(0, 1, s.dim || 0);
      for (const e of ears) to(e.gain, -5 * u * (1 - down) - 27 * down, .03); to(air.gain, 1 - .45 * down, .03); to(echo.gain, (1 - down) * (1 - .25 * u) * light, .03); to(near.gain, max(.6 * u, down), .04); to(main.gain, light, .04); if (down < .5) sunk = 0; else sunk = sunk || t;

      // the ball's note: while you blow; faintly for as long as it's open; and again when it's held under, breathing out for as long as you did
      const open = s.neck > .02 && s.gather > .8 ? s.neck : 0, flow = blowing && (t - blown < .25 || vV > 20) ? (1 - .3 * ease(3, 8, t - blown)) * (1 + .12 * flutter) : 0, night = s.wheel / .55, T = sunk ? t - sunk : 0, squeeze = wet && !sunk ? clamp(1 - top / rest) ** 2 : 0;
      const H = hollow(flow > 0 || squeeze > .12 || down > .3 || night > .02 || (open && s.V > 100)), I = lungs(flow > 0); if (I) to(I.g.gain, .12 * flow, flow && t - blown < .3 ? .07 : .04);
      if (H) {
        const secs = max(1, s.V / 300), x = max(0, T - .3) % (secs + 1.6), breath = ease(0, .7, x) * (1 - .4 * x / secs) * (1 - ease(secs - .4, secs + .3, x));
        const blow = flow * ease(110, 420, s.V), hold = down * ease(.04, 1, T) * (.65 + .35 * s.press), full = ease(.3, 4.6, -top), bloom = 1 - exp(-T / 2), low = clamp((240 - f0) / 130), sung = hold * (.3 + .9 * breath), k = blow ? .07 : down ? .16 : open ? .28 : .05;
        const f = f0 * (open && open < .98 ? mix(.4, 1, sqrt(open)) : 1), [a, b, ...more] = H.os, bend = blow ? flutter * 8 : 14 * full * down; to(a.o.frequency, f, .015); to(b.o.frequency, f + .19, .015); to(a.o.detune, bend + 4 * sway); for (const o of [b, ...more]) to(o.o.detune, bend - 5 * sway);
        to(a.g.gain, .027 * blow + .04 * sung + .014 * squeeze + .003 * open * ease(100, 400, s.V) + .0035 * night, k); to(b.g.gain, .02 * blow * (.35 + low) + .5 * sung * (.032 + .035 * low + .035 * full + .01 * bloom) + .0018 * night, k);
        to(H.hush.gain, 1.3 * blow * sqrt(180 / f) + hold * (.3 + .9 * breath) + .08 * open, k); to(H.sigh.gain, hold * (.02 + .15 * breath), k); H.bands.forEach((b, i) => to(b.frequency, f * (i + 1), .015)); to(H.lid.frequency, blow ? 1300 : 480 + 420 * bloom + 700 * full, .15); to(H.wet.gain, down ? 0 : .25);
        more.forEach((o, i) => { if (t > o.until && T > .4 + 1.6 * i) { song = [3, 4, 5, 6, 8][rnd(clamp(1200 / f - 2, 2, 5)) | 0]; o.o.frequency.setValueAtTime(f * song, t); o.top = t + rnd(.9, 1.8); o.until = o.top + rnd(2.2, 3.6); o.peak = rnd(.5, 1) * (song > 4 ? .039 : .028); } to(o.g.gain, t < o.top ? o.peak * hold * (.5 + .4 * full + .3 * bloom) : 0, down ? .5 : .08); });
      }

      // fire, the sand going into it, the pipe turning in somebody's hands. Then it ticks as it cools: often at first, then hardly ever
      const glow = ease(520, 1420, s.hot), m = s.melt; roar(.16 * glow * (1 - .5 * ease(0, .5, s.gather)) * (1 - s.made) * (1 + .2 * flutter), 250 + 170 * glow, .07); const C = crackle(.3 * ease(0, .1, m) * (1 - ease(.72, 1, m)) * (1 - .45 * m), 1900 + 5200 * m, .08); if (C) to(C.n.playbackRate, .42 + 2.1 * m ** 1.4, .1);
      if (s.gather > .4 && s.neck === 1 && s.y > 0 && due('creak', rnd(1.5, 3.6))) creak();
      if (s.neck < .05 && s.hot > 330 && s.gather > .9 && random() < 7 * clamp((s.hot - 330) / 860) ** 1.7 * el) { const g = .008 + .045 * random() ** 2.4, x = rnd(-.4, .4); random() < .68 ? hit(ring(rnd(2900, 5200), [[1, 1, rnd(.01, .045)], [1.47, .6, .016], [2.09, .35, .009], [.52, .3, .008]], 0, x), g, .04) : hit(ring(rnd(1100, 2300), [[1, 1, .0022], [2.1, .5, .0012]], 0, x, .0002), g * 1.6, 0); }

      // the sea: far away at night, nearer in the morning, then all round you
      const shore = ease(-19, -12, s.L), wave = s.wave, rate = wet ? clamp(abs(vy) / 60) : 0; stir(.7 * rate ** 1.3, 420 + 900 * rate, .03);
      if (t > slow) {
        slow = t + .07; const day = ease(.25, 1, s.day), level = (.035 + .015 * day + .006 * shore) * (.7 + .3 * min(1, s.eyes)) * (1 - .22 * ease(-9, 0, s.L)), bright = 430 + 180 * day + 160 * shore; if (s.made && s.hot < 800 && s.L < -12) froth(1); // worked out bit by bit, while nothing moves
        for (const w of swell) { const v = w.big * (w.at < .36 ? ease(0, .36, w.at) : (1 - ease(.36, 1, w.at)) ** 1.3), p = w.go(level * (.36 + .95 * v), bright * (.7 + .9 * v), .3); if ((w.at += .07 * w.rate * (1 + 2.6 * night)) > 1) { w.at = 0; w.rate = 1 / rnd(6, 13); w.big = rnd(.4, 1); to(w.p.pan, rnd(-.6, .6), .8); to(p.n.playbackRate, rnd(.7, 1.2), 2); } }
        // air over dry sand at night. In the morning thin sheets of water: they rush in, and the sand drinks them
        const gust = .5 + .5 * sin(t * .31) * sin(t * .17 + 1), sheet = ease(-18, -13.4, s.L) * (1 - ease(-11, -6.5, s.L)), turn = .5 + (vL - vS) * .55, inn = ease(.5, 1.05, turn);
        thin(.0055 * gust * (1 - shore) * (1 - .8 * glow) + sheet * (.007 + .05 * inn), sheet > .02 ? 1100 + 1700 * inn : 2700 + 900 * gust, .14); foam(sheet * (.01 + .17 * ease(.45, -.05, turn)), 0, .2); deep(.09 * u * (.6 + wave) + .1 * down, 160 + 150 * down);
      }
      if (s.L > s.bed + .6) {
        if (due('lap', rnd(.4, 2.6) / (.45 + 1.5 * wave))) lap((.085 + .25 * wave) * rnd(.35, 1.1) * (.6 + .4 * shore)); if (u > .1 && due('gurgle', rnd(1.1, 4) / (.6 + wave + abs(vL)))) gurgle((.06 + .12 * wave) * rnd(.5, 1), rnd(1, 5));
        // the ball bobs, and the water knocks on it
        if (wet && s.L - s.bed > 2 * Ro - rest) { fall = min(fall, vy); if (vy >= 0) { if (fall < -3 && !down) { const k = clamp(-fall / 42); knock(.03 + .13 * k); if (k > .15) lap(.12 + .2 * k, rnd(-.3, .3)); } fall = 0; } if (due('knock', rnd(2.4, 7.5)) && !down) knock(rnd(.015, .045) * (.5 + wave)); }
      }
      if (landing && ((top - rest < .5 && vy < -3) || t > landing)) { const k = .3 + .55 * leapt; landing = 0; rush(BP, 760, .6, .34 * k, .006, .045, { f2: 420 }); hit([...ring(1, [[128, .8, .05], [f0 * 2, .5, .05]], -.8, 0, .003), ...bubbles(12, 2.4, 10, .02, .3, .32)], .24 * k, .2); }
      // first light walks down it, and its note comes back once, from the top
      if (s.day < .55) lit = 0; else if (dawn && s.day > .6 + .042 * lit && lit < 5 && s.gather > .9 && s.L < -11) { const [r, g, x] = [[8, .005, .3], [6, .007, -.25], [5, .008, .15], [4, .011, -.1], [3, .012, 0]][lit++]; tone(f0 * r, g * 1.1, .5, .85, x, 1.6); tone(f0 * r * 1.0028, g * .45, .7, .8, .2 - x, 1.6); }
    },
    cue(name, v) { if (name !== 'puff' && ctx.state !== 'running') late = [name, v, performance.now()]; else say(name, v); },
    fresh() { blowing = false; was = late = null; sunk = landing = lit = 0; },
  };
}
