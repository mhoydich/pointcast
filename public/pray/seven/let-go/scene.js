// Let go. You pull it back once. After that it isn't yours.
import picture from './picture.js';
import voice from './sound.js';
const RATIOS = [[3, 2], [4, 3], [5, 4], [2, 1], [5, 3]], TAU = Math.PI * 2, SLOW = 2.25, FADE = 36, DRAG = .05, REACH = .88;
export default function scene(S) {
  const W = S.words, L = W.lines, pic = picture(S), bob = { x: 0, y: 0, up: 0 }, s = { t: 0, bob, u: -1 };
  let stage = 'rest', clock = 0, n = 0, want = null, vx = 0, vy = 0, swing = null, left = 0, seen = {}, snd = null, keys = null, tight = false;
  const show = (t, secs = 0) => { S.say(t); left = secs; }, go = (name) => { stage = name; clock = 0; S.track('stage', name); }, once = (k) => (seen[k] ? false : (seen[k] = true));
  // The wire pulls harder the further out you go, and it never quite lets you past.
  const reach = (p) => { const r = Math.hypot(p.x, p.y); if (r < 1e-6) return { x: 0, y: 0 }; const k = Math.min(REACH, 1.02 * Math.tanh(r / .8)) / r; return { x: p.x * k, y: p.y * k }; };
  // Two swings at right angles, a musical distance apart. The axes sit so that wherever you pulled from, both get a share.
  function let_go() {
    const [a, b] = RATIOS[n % RATIOS.length], th = Math.atan2(bob.y, bob.x) - Math.PI / 4 + (Math.random() - .5) * .3, c = Math.cos(th), q = Math.sin(th), r = Math.hypot(bob.x, bob.y), cap = Math.min(1, .8 / (Math.hypot(vx, vy) || 1));
    const u0 = bob.x * c + bob.y * q, v0 = -bob.x * q + bob.y * c, du = (vx * c + vy * q) * cap, dv = (-vx * q + vy * c) * cap, wu = TAU / SLOW, off = (.0022 + Math.random() * .0018) * (Math.random() < .5 ? -1 : 1), wv = wu * a / b * (1 + off), nudge = .3 * (Math.random() < .5 ? -1 : 1);
    swing = { c, q, wu, wv, u: [u0, du / wu], v: [v0, dv / wv + nudge * Math.abs(v0)], k: DRAG / Math.max(.1, r), ratio: a + ':' + b, f: a / b, end: FADE * Math.log((1 + DRAG / Math.max(.1, r)) / (DRAG / Math.max(.1, r))) };
    const big = Math.hypot(...swing.u) ** 2 + Math.hypot(...swing.v) ** 2; if (big > REACH * REACH) { const k = REACH / Math.sqrt(big); swing.u = swing.u.map((x) => x * k); swing.v = swing.v.map((x) => x * k); }
  }
  // Exact, not stepped: the drawing is the same on a fast phone and a slow one.
  function where(t) {
    const w = swing, e = Math.max(0, (1 + w.k) * Math.exp(-t / FADE) - w.k), u = e * (w.u[0] * Math.cos(w.wu * t) + w.u[1] * Math.sin(w.wu * t)), v = e * (w.v[0] * Math.cos(w.wv * t) + w.v[1] * Math.sin(w.wv * t));
    return { x: u * w.c - v * w.q, y: u * w.q + v * w.c, su: e * w.wu * (-w.u[0] * Math.sin(w.wu * t) + w.u[1] * Math.cos(w.wu * t)), sv: e * w.wv * (-w.v[0] * Math.sin(w.wv * t) + w.v[1] * Math.cos(w.wv * t)) };
  }
  const drop = () => {
    const r = Math.hypot(bob.x, bob.y); want = null; keys = null;
    if (r < .12 || clock < .25) { go('back'); show(W.start); return; } // a tap isn't a pull
    let_go(); go('swing'); show(''); S.awake(true); snd?.away(swing.f);
  };
  return {
    resize: (v) => pic.resize?.(v),
    update(dt) {
      s.t += dt; if (left > 0 && (left -= dt) <= 0) S.say('');
      if (stage === 'held') {
        clock += dt; const to = reach(want), k = 1 - Math.exp(-dt * 5.2), px = bob.x, py = bob.y; bob.x += (to.x - bob.x) * k; bob.y += (to.y - bob.y) * k; vx += ((bob.x - px) / Math.max(dt, .001) - vx) * .35; vy += ((bob.y - py) / Math.max(dt, .001) - vy) * .35;
        const r = Math.hypot(bob.x, bob.y); bob.up += (.03 + r * r * .11 - bob.up) * Math.min(1, dt * 9);
        if (r > .32 && once('further')) show(L.further); if (r > .62 && once('now')) show(L.now); if (r > .855 !== tight) { tight = r > .855; if (tight) S.buzz(8); }
        snd?.held(Math.min(1, Math.max(0, (r - .7) / .16)), Math.hypot(vx, vy));
      } else if (stage === 'back') {
        clock += dt; const k = 1 - Math.exp(-dt * 3); bob.x -= bob.x * k; bob.y -= bob.y * k; bob.up -= bob.up * Math.min(1, dt * 4); if (clock > 2.4) { bob.x = bob.y = bob.up = 0; seen = {}; go('rest'); }
      } else if (stage === 'swing') {
        const from = clock; clock += dt; const a = where(clock), steps = Math.max(1, Math.min(24, Math.ceil(Math.hypot(a.su, a.sv) * dt / .018))); bob.up = Math.max(0, bob.up - dt * 1.4);
        for (let i = 1; i <= steps; i++) { const p = where(from + dt * i / steps), far = Math.hypot(p.x - bob.x, p.y - bob.y); if (bob.up <= .002 && far > 1e-5) pic.cut(bob.x, bob.y, p.x, p.y, .8 + .2 * Math.exp(-far * steps / Math.max(dt, .001) * .4)); bob.x = p.x; bob.y = p.y; }
        snd?.swing(Math.abs(a.su) / 3, Math.abs(a.sv) / 4, Math.hypot(a.su, a.sv), bob.x);
        if (clock > 6 && once('gone')) show(L.gone, 6);
        if (clock > swing.end) { go('still'); snd?.swing(0, 0, 0, 0); }
      } else if (stage === 'still') {
        clock += dt; const k = 1 - Math.exp(-dt * 2); bob.x -= bob.x * k; bob.y -= bob.y * k;
        if (clock > 2 && once('ring')) snd?.ring(swing.f); if (clock > 3.4 && once('rest')) show(L.rest); if (clock > 9 && once('name')) show(L.interval[swing.ratio] || '');
        if (clock > 12.5) { go('done'); S.done([{ label: W.keep, run: () => S.keep('let-go') }]); }
      } else if (stage === 'sweep') { clock += dt; s.u = Math.min(1, clock / 3.2); pic.sweep(s.u); snd?.board(s.u); if (clock > 3.5) { s.u = -1; n++; seen = {}; go('rest'); } }
    },
    each: () => pic.work(), draw: () => pic.draw(s),
    press(p) { if (stage !== 'rest' && stage !== 'back') return; const q = pic.at(p.x, p.y); if (!q || Math.hypot(q.x, q.y) > 1.3) return; want = q; keys = null; vx = vy = 0; seen = {}; go('held'); S.say(''); },
    move(p) { if (stage === 'held' && p.down && !keys) want = pic.at(p.x, p.y) || want; },
    release(p, off) { if (stage === 'held' && !keys) { if (off) { want = null; go('back'); show(W.start); } else drop(); } },
    key(name, down) {
      if (!down) return; const d = { left: [-1, 0], right: [1, 0], up: [0, 1], down: [0, -1] }[name];
      if (stage === 'held' && name === 'hand') return drop();
      if (stage !== 'rest' && stage !== 'back' && !(stage === 'held' && keys)) return;
      if (stage !== 'held') { keys = true; want = { x: 0, y: 0 }; vx = vy = 0; seen = {}; go('held'); S.say(''); }
      if (d) { want = { x: want.x + d[0] * .13, y: want.y + d[1] * .13 }; const r = Math.hypot(want.x, want.y); if (r > 1.5) { want.x *= 1.5 / r; want.y *= 1.5 / r; } } else want = { x: -.72, y: .62 };
    },
    hear(sound) { snd = voice(sound); },
    again() { left = 0; bob.x = bob.y = bob.up = 0; go('sweep'); },
  };
}
export const rehearse = [[1, 'press', .5, .42], [1.6, 'move', .3, .3], [2, 'move', .16, .22], [4, 'release', .16, .22]];
