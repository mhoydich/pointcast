// Give. Real stars, joined by somebody for somebody. The figure and its name live in the link and nowhere else.
import picture from './picture.js';
import voice from './sound.js';
import { ra, dec, mag, COUNT } from './stars.js';
import { place, turn, altaz, sun, moon, when, tell, pack, unpack, tidy, LIMIT } from './sky.js';
const TAU = Math.PI * 2, D = Math.PI / 180, near = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
export default function scene(S) {
  const W = S.words, L = W.lines, pic = picture(S), s = { t: 0, turn: 0, lat: 0, look: { az: 2, alt: .45 }, zoom: 1, picked: [], thread: 1, lit: [], dim: 0, ring: -1, through: 0, moon: { alt: -1, az: 0, lit: .5, waxing: true } };
  let here = place(), base = Date.now(), ahead = 0, stage = 'pick', clock = 0, left = 0, seen = {}, snd = null, drag = null, spin = { az: 0, alt: 0 }, aim = null, name = '', plan = null, order = [], given = false, run = null, field = null, want = { dim: 0, zoom: 1, through: 0 };
  const show = (t, secs = 0) => { S.say(t); left = secs; }, go = (n) => { stage = n; clock = 0; S.track('stage', n); }, once = (k) => (seen[k] ? false : (seen[k] = true));
  const now = () => base + s.t * 1000 + ahead, at = (i) => altaz(ra[i], dec[i], here.lat, s.turn), voiceOf = (i) => { const a = at(i); snd?.star(i, a, near(a.az, s.look.az)); };
  const sky = () => { const ms = now(), m = moon(ms); s.turn = turn(ms, here.lon); s.lat = here.lat * D; Object.assign(s.moon, altaz(m.ra, m.dec, here.lat, s.turn), { lit: m.lit, waxing: m.waxing }); };
  // Start facing the best of what's up: the direction with the most light in it, well clear of the hills.
  function best() { let top = -1, az = Math.PI; for (let k = 0; k < 24; k++) { const c = k / 24 * TAU; let sum = 0; for (let i = 0; i < 160; i++) { const a = at(i); if (a.alt > .22 && a.alt < 1.15) sum += 10 ** (-.28 * mag[i]) * Math.max(0, Math.cos(near(a.az, c)) - .55); } if (sum > top) { top = sum; az = c; } } return az; }
  const centre = (list) => { let x = 0, y = 0, z = 0; for (const i of list) { const a = at(i); x += Math.cos(a.alt) * Math.sin(a.az); y += Math.cos(a.alt) * Math.cos(a.az); z += Math.sin(a.alt); } return { az: (Math.atan2(x, y) + TAU) % TAU, alt: Math.atan2(z, Math.hypot(x, y)) }; };
  const wide = (list) => { const c = centre(list); let w = 0; for (const i of list) { const a = at(i); w = Math.max(w, Math.acos(S.clamp(Math.sin(a.alt) * Math.sin(c.alt) + Math.cos(a.alt) * Math.cos(c.alt) * Math.cos(a.az - c.az), -1, 1))); } return w; };
  const face = (list, secs = 2.6) => { const c = centre(list); aim = { from: { ...s.look }, to: { az: c.az, alt: S.clamp(c.alt - .06, .16, 1.35) }, u: 0, secs: S.calm ? .8 : secs }; spin.az = spin.alt = 0; want.zoom = S.clamp(.36 / Math.max(.12, wide(list)), 1, 1.7); };
  const tools = () => S.acts(s.picked.length >= 3 ? [{ label: W.done, run: finish }, { label: W.undo, run: undo }] : s.picked.length ? [{ label: W.undo, run: undo }] : []);
  function pick(i) {
    if (i < 0 || stage !== 'pick') return; const p = s.picked, last = p[p.length - 1]; if (i === last) return undo(); if (p.length >= LIMIT) return;
    p.push(i); s.thread = p.length > 1 ? 0 : 1; s.lit.push({ i, age: 0 }); voiceOf(i); snd?.thread(p.length > 1); S.buzz(8); if (p.length === 1) show(''); if (p.length === 3 && once('more')) show(L.more, 5); tools(); S.track('stars', p.join('.'));
  }
  function undo() { s.picked.pop(); s.thread = 1; if (!s.picked.length) show(W.start); tools(); S.track('stars', s.picked.join('.')); }
  function finish() {
    go('name'); face(s.picked); want.dim = 1; s.ring = -1; show(L.name); field = document.createElement('input'); Object.assign(field, { type: 'text', maxLength: 40, autocomplete: 'off', spellcheck: false, placeholder: W.placeholder }); field.setAttribute('aria-label', L.name); field.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); named(); } });
    S.acts([{ node: field }, { label: W.name, run: named }]); setTimeout(() => field?.focus?.({ preventScroll: true }), 700);
  }
  function named() { if (stage !== 'name') return; name = tidy(field?.value); field = null; S.acts([]); show(''); order = [...s.picked]; go('made'); play(1.1); }
  const play = (wait = .4) => { run = { k: 0, next: wait }; s.picked = []; s.thread = 1; };
  const link = () => location.origin + location.pathname + pack(order, name);
  async function send() { const r = await S.send({ title: name || 'Some stars for you', text: '', url: link() }); if (r === 'copied') { show(W.copied, 4); clock = Math.min(clock, 6); } }
  function where() { try { navigator.geolocation.getCurrentPosition((p) => { here = { lat: p.coords.latitude, lon: p.coords.longitude, exact: true }; sky(); plan = when(order, here, now()); show(tell(plan, now())); }, () => {}, { maximumAge: 6e5, timeout: 15000 }); } catch { /* carry on without */ } }
  function fresh() { S.finished = false; S.again(); }
  // Somebody opened a link: wait a moment, then turn the sky until their stars are up.
  function arrive(got) { given = true; order = got.stars; name = got.name; s.picked = []; go('given'); show(L.received); S.acts([]); }
  const read = () => { const got = unpack(location.hash); if (!got) return false; if (got.bad) { show(L.bad, 7); return false; } arrive(got); return true; };
  sky(); s.look.az = best(); s.look.alt = S.view.tall ? .5 : .42; if (typeof addEventListener === 'function') addEventListener('hashchange', () => { if (location.hash) read(); });
  const api = {
    resize: (v) => pic.resize?.(v),
    update(dt) {
      s.t += dt; clock += dt; if (left > 0 && (left -= dt) <= 0) S.say(''); sky(); for (const l of s.lit) l.age += dt; if (s.lit.length && s.lit[0].age > 2) s.lit.shift(); s.thread = Math.min(1, s.thread + dt / .5);
      s.dim += (want.dim - s.dim) * (1 - Math.exp(-dt * 1.6)); s.zoom += (want.zoom - s.zoom) * (1 - Math.exp(-dt * 1.3)); s.through += (want.through - s.through) * (1 - Math.exp(-dt * 1.2));
      if (aim) { aim.u = Math.min(1, aim.u + dt / aim.secs); const k = aim.u * aim.u * (3 - 2 * aim.u); s.look.az = aim.from.az + near(aim.to.az, aim.from.az) * k; s.look.alt = aim.from.alt + (aim.to.alt - aim.from.alt) * k; if (aim.u >= 1) aim = null; }
      else if (!drag) { s.look.az += spin.az * dt; s.look.alt = S.clamp(s.look.alt + spin.alt * dt, .12, 1.5); const f = Math.exp(-dt * 3.2); spin.az *= f; spin.alt *= f; }
      if (run) { run.next -= dt; if (run.next <= 0) { if (run.k < order.length) { const i = order[run.k++]; s.picked.push(i); s.thread = s.picked.length > 1 ? 0 : 1; s.lit.push({ i, age: 0 }); voiceOf(i); snd?.thread(s.picked.length > 1); run.next = .62; } else { run = null; go(stage === 'made' ? 'yours' : 'shown'); } } }
      if (stage === 'yours') { if (clock > .8 && once('made')) show(L.made(name)); if (clock > 5.5 && once('tell')) { plan = when(order, here, now()); show(tell(plan, now())); S.done([{ label: W.send, run: send }, navigator.geolocation && !here.exact && { label: W.where, run: where }]); go('done'); } if (once('sendbtn')) S.acts([{ label: W.send, run: send }]); }
      if (stage === 'given') { if (clock > 3 && once('turn')) { plan = when(order, here, now()); const hidden = plan.never || plan.low; const target = hidden ? culmination(order) : plan.at; run2 = { from: ahead, to: ahead + (target - now()), u: 0, secs: S.calm ? 1.2 : Math.min(8, 2.5 + Math.abs(target - now()) / 36e5 * .8) }; if (hidden) want.through = 1; want.dim = .8; } }
      if (run2) { run2.u = Math.min(1, run2.u + dt / run2.secs); const u = run2.u, k = u * u * u * (u * (u * 6 - 15) + 10); ahead = run2.from + (run2.to - run2.from) * k; if (u > .35 && !aim && once('face')) { const keep = ahead; ahead = run2.to; sky(); face(order, run2.secs * .62); ahead = keep; sky(); } if (u >= 1) { run2 = null; if (!seen.face) face(order); go('drawing'); show(''); play(.9); } }
      if (stage === 'shown') { if (clock > .9 && name && once('called')) show(L.called(name)); if (clock > (name ? 6 : 1.2) && once('tell')) { show(tell(plan, base + s.t * 1000)); S.done([{ label: W.mine, run: fresh }], false); } }
      snd?.night(s.dim);
    },
    draw: () => pic.draw(s),
    press(p) { drag = { x: p.x, y: p.y, from: pic.at(p.x, p.y), look: { ...s.look }, far: 0, t: s.t, last: { x: p.x, y: p.y, t: s.t } }; if (!run2) { aim = null; } spin.az = spin.alt = 0; },
    move(p) { if (!drag || !p.down) return; drag.far = Math.max(drag.far, Math.hypot(p.x - drag.x, p.y - drag.y)); if (drag.far < 9 || run2) return; const per = (S.view.tall ? 62 : 50) * D / S.view.h / s.zoom, dx = p.x - drag.last.x, dy = p.y - drag.last.y, c = Math.max(.25, Math.cos(s.look.alt)), da = -dx * per / c, de = dy * per, dt = Math.max(.008, s.t - drag.last.t); s.look.az = (s.look.az + da + TAU) % TAU; s.look.alt = S.clamp(s.look.alt + de, .12, 1.5); spin.az = spin.az * .5 + da / dt * .5; spin.alt = spin.alt * .5 + de / dt * .5; drag.last = { x: p.x, y: p.y, t: s.t }; },
    release(p, off) {
      const d = drag; drag = null; if (!d || off) return; if (d.far >= 9) { if (s.t - d.last.t > .12) spin.az = spin.alt = 0; spin.az = S.clamp(spin.az, -2, 2); spin.alt = S.clamp(spin.alt, -2, 2); return; } spin.az = spin.alt = 0;
      let top = -1, i0 = -1; for (let i = 0; i < Math.min(COUNT, 2200); i++) { const w = pic.where(i); if (!w || !w.seen) continue; const r = Math.hypot(w.x - p.x, w.y - p.y); if (r > 30) continue; const score = (1 - r / 34) * (1.15 + Math.max(0, 4.6 - mag[i]) * .42); if (score > top) { top = score; i0 = i; } } pick(i0);
    },
    key(k, on) {
      if (!on) return; if (k === 'hand') { if (s.ring < 0) this.key('right', true); else pick(s.ring); return; } if (stage !== 'pick') return; const v = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[k], o = s.ring < 0 ? { x: S.view.w / 2 - v[0] * 20, y: S.view.h * .42 - v[1] * 20 } : pic.where(s.ring); let top = 1e9, i0 = -1;
      for (let i = 0; i < 700; i++) { if (i === s.ring) continue; const w = pic.where(i); if (!w?.seen || w.x < 8 || w.y < 8 || w.x > S.view.w - 8 || w.y > S.view.h * .84) continue; const dx = w.x - o.x, dy = w.y - o.y, a = dx * v[0] + dy * v[1], b = Math.abs(dx * v[1] - dy * v[0]); if (a < 6) continue; const cost = a + b * 2.1 + Math.max(0, mag[i] - 1) * 26; if (cost < top) { top = cost; i0 = i; } }
      if (i0 >= 0) s.ring = i0; else { s.look.az += v[0] * .3; s.look.alt = S.clamp(s.look.alt - v[1] * .2, .12, 1.5); }
    },
    tap(on) { if (!on || stage !== 'pick') return; if (s.ring < 0 || s.picked.includes(s.ring)) this.key('right', true); if (s.ring >= 0 && !s.picked.includes(s.ring)) pick(s.ring); }, // a screen reader's press: the next star along
    hear(sound) { snd = voice(sound); },
    again() { if (location.hash) try { history.replaceState(null, '', location.pathname + location.search); } catch { /* fine */ } s.picked = []; order = []; s.lit = []; s.ring = -1; run = run2 = aim = field = null; ahead = 0; base = Date.now() - s.t * 1000; name = ''; given = false; plan = null; seen = {}; left = 0; Object.assign(want, { dim: 0, zoom: 1, through: 0 }); sky(); go('pick'); S.track('stars', ''); if (at(0).alt < 0 || Math.abs(near(s.look.az, best())) > 1.2) aim = { from: { ...s.look }, to: { az: best(), alt: S.view.tall ? .5 : .42 }, u: 0, secs: 2.4 }; },
  };
  let run2 = null; const culmination = (list) => { let top = -9, t0 = now(); for (let k = 0; k < 144; k++) { const ms = now() + k * 6e5, l = turn(ms, here.lon), c = list.reduce((a, i) => a + altaz(ra[i], dec[i], here.lat, l).alt, 0); if (c > top) { top = c; t0 = ms; } } return t0; };
  go('pick'); read(); return api;
}
export const rehearse = [[1, 'key', 'right', true], [1.2, 'key', 'hand', true], [2, 'key', 'up', true], [2.2, 'key', 'hand', true], [3, 'key', 'left', true], [3.2, 'key', 'hand', true], [4, 'key', 'down', true], [4.2, 'key', 'hand', true]];
