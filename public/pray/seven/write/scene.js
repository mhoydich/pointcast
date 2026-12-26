// Write. The ember follows your hand, at your pace, twenty-four times slower. The name never leaves this file's memory.
import picture from './picture.js';
import voice from './sound.js';
const STEP = .008, SLOWER = 24, LEAST = 70, MOST = 240, HOP = .8;
export default function scene(S) {
  const W = S.words, L = W.lines, pic = picture(S), s = { t: 0, ember: { x: 0, y: 0, heat: 0, turn: 0 }, start: { x: 0, y: 0, show: 0 }, spark: { x: 0, y: 0, up: 0, on: 0 }, feather: -1 };
  let stage = 'blank', clock = 0, strokes = [], pen = null, idle = 0, left = 0, path = [], at = 0, total = 0, seen = {}, snd = null, wrote = 0, auto = null, keyPen = null, bend = 0, last = null;
  const show = (t, secs = 0) => { S.say(t); left = secs; }, go = (name) => { stage = name; clock = 0; S.track('stage', name); }, once = (k) => (seen[k] ? false : (seen[k] = true));
  const inside = (q) => q && Math.abs(q.x) < .92 && Math.abs(q.y) < .92, open = () => stage === 'blank' || stage === 'writing' || stage === 'ready';
  // The hand: points come in rough, and go down as a smooth line of dabs, each remembering when it was made and how fast.
  function down(q) { if (!inside(q)) return false; if (stage !== 'writing') { go('writing'); show(''); } pen = { raw: [{ ...q, t: s.t }], end: { ...q }, w: 1.15, line: [] }; strokes.push(pen.line); dab(q.x, q.y, s.t, 1.15); return true; }
  function dab(x, y, t, w) { pen.line.push({ x, y, t, w }); pic.lay(x, y, w); }
  function along(q) {
    if (!pen) return; q = { x: S.clamp(q.x, -.93, .93), y: S.clamp(q.y, -.93, .93), t: s.t }; const r = pen.raw, p1 = r[r.length - 1]; if (Math.hypot(q.x - p1.x, q.y - p1.y) < .004) { p1.t = s.t; return; }
    r.push(q); const a = pen.end, b = { x: (p1.x + q.x) / 2, y: (p1.y + q.y) / 2 }, far = Math.hypot(q.x - p1.x, q.y - p1.y), speed = far / Math.max(.008, q.t - p1.t); wrote = Math.max(wrote, speed);
    curve(a, p1, b, pen.line[pen.line.length - 1].t, s.t, S.clamp(1.36 - speed * .16, .62, 1.32)); pen.end = b; snd?.brush(speed);
  }
  function curve(a, c, b, t0, t1, w) { // quadratic, walked in even steps
    const len = Math.hypot(c.x - a.x, c.y - a.y) + Math.hypot(b.x - c.x, b.y - c.y), n = Math.max(1, Math.ceil(len / STEP)), w0 = pen.w; let px = pen.line[pen.line.length - 1];
    for (let i = 1; i <= n; i++) { const u = i / n, v = 1 - u, x = v * v * a.x + 2 * v * u * c.x + u * u * b.x, y = v * v * a.y + 2 * v * u * c.y + u * u * b.y; if (Math.hypot(x - px.x, y - px.y) < STEP * .6) continue; pen.w += (w - w0) / n; dab(x, y, t0 + (t1 - t0) * u, pen.w); px = { x, y }; }
  }
  function up() { if (!pen) return; const q = pen.raw[pen.raw.length - 1]; curve(pen.end, { x: (pen.end.x + q.x) / 2, y: (pen.end.y + q.y) / 2 }, q, pen.line[pen.line.length - 1].t, s.t, pen.w * .85); pen = null; idle = 0; snd?.brush(0); }
  // Turn the handwriting into a fuse: same order, same quick and slow places, one speed for the whole thing.
  function fuse() {
    path = []; let T = 0; const lines = strokes.filter((l) => l.length); const secs = lines.reduce((a, l) => a + Math.max(.25, l[l.length - 1].t - l[0].t), 0);
    for (const [k, l] of lines.entries()) {
      const d = l.map((p, i) => (i ? Math.hypot(p.x - l[i - 1].x, p.y - l[i - 1].y) : 0)), v = l.map((p, i) => (i ? d[i] / Math.max(.004, p.t - l[i - 1].t) : 0)), mid = [...v].sort((a, b) => a - b)[v.length >> 1] || .5; let soft = v[1] || mid;
      for (let i = 0; i < l.length; i++) { soft += (S.clamp(v[i] || mid, mid * .3, mid * 2.6) - soft) * .12; T += d[i] / Math.max(.02, soft); const a = l[Math.max(0, i - 4)], b = l[Math.min(l.length - 1, i + 4)]; path.push({ ...l[i], b: T, k, turn: Math.atan2(b.y - a.y, b.x - a.x) }); }
    }
    const want = S.clamp(secs * SLOWER, LEAST, MOST), scale = (want - (lines.length - 1) * HOP) / Math.max(.001, T); let gap = 0, was = 0; for (const p of path) { if (p.k !== was) { gap += HOP; was = p.k; } p.b = p.b * scale + gap; } total = path[path.length - 1].b; at = 0;
  }
  function light() { fuse(); go('burning'); s.start.show = 0; Object.assign(s.ember, { x: path[0].x, y: path[0].y, turn: path[0].turn, heat: .05 }); show(L.burning, 6.5); S.awake(true); S.buzz(10); snd?.light(); S.track('seconds', total.toFixed(0)); }
  const near = (q) => q && strokes[0]?.[0] && Math.hypot(q.x - strokes[0][0].x, q.y - strokes[0][0].y) < .2;
  return {
    resize: (v) => pic.resize?.(v),
    update(dt) {
      s.t += dt; clock += dt; if (left > 0 && (left -= dt) <= 0) S.say('');
      if (auto) { const u = Math.min(1, (auto.u += dt / 5.2)), a = u * Math.PI * 6, q = { x: -.74 + 1.4 * u + .12 * Math.sin(a), y: .03 - .17 * Math.cos(a) * Math.sin(Math.PI * Math.min(1, u * 1.15)) }; if (!pen) down(q); else along(q); if (u >= 1) { up(); auto = null; } }
      if (stage === 'writing' && !pen) { idle += dt; const p = strokes[0]?.[0], n = strokes.reduce((a, l) => a + l.length, 0); if (idle > 2.4 && p && n > 24) { s.start.x = p.x; s.start.y = p.y; go('ready'); show(L.light); } }
      s.start.show += ((stage === 'ready' ? 1 : 0) - s.start.show) * Math.min(1, dt * 2.2);
      if (stage === 'burning') {
        const e = s.ember; while (at < path.length && path[at].b <= clock) { const p = path[at++]; pic.burn(p.x, p.y, p.w); e.x = p.x; e.y = p.y; const d = Math.atan2(Math.sin(p.turn - e.turn), Math.cos(p.turn - e.turn)); bend += (Math.abs(d) * 14 - bend) * .1; e.turn += d * .5; }
        const p = path[Math.max(0, at - 1)], q = path[at]; let heat = Math.min(1, clock / .6);
        if (q && q.k !== p.k) { const u = S.clamp(1 - (q.b - clock) / HOP, 0, 1); heat = 1 - .75 * Math.sin(Math.PI * u); s.spark.on = u > .06 && u < .94 ? 1 : 0; s.spark.x = p.x + (q.x - p.x) * u; s.spark.y = p.y + (q.y - p.y) * u; s.spark.up = Math.sin(Math.PI * u) * .14; }
        else { s.spark.on = 0; if (q) { const u = S.clamp((clock - p.b) / Math.max(.001, q.b - p.b), 0, 1); e.x = p.x + (q.x - p.x) * u; e.y = p.y + (q.y - p.y) * u; } }
        e.heat = heat; snd?.burn(Math.min(1, bend), Math.min(1, clock / 10)); if (at >= path.length) { go('over'); snd?.burn(0, 0); }
      } else if (stage === 'over') { s.ember.heat = Math.max(0, 1 - clock / 4); if (clock > 9.5 && once('bell')) snd?.end(); if (clock > 13 && once('end')) show(L.end(total)); if (clock > 19) { go('done'); S.done(); } }
      else if (stage === 'wipe') { s.feather = Math.min(1, clock / 2.6); pic.wipe(s.feather); snd?.brush(s.feather < 1 ? 1.2 : 0); if (clock > 2.8) { s.feather = -1; go('blank'); } }
      pic.tick(dt, s);
    },
    each: () => pic.work(), draw: () => pic.draw(s),
    press(p) { if (!open() || auto) { last = p; return; } const q = pic.at(p.x, p.y); if (stage === 'ready' && near(q)) return light(); down(q); last = p; },
    move(p) { if (pen && p.down && !keyPen) along(pic.at(p.x, p.y)); else if (stage === 'burning' || stage === 'over' || stage === 'done') { if (last) pic.push(p.x, p.y, p.x - last.x, p.y - last.y); } last = p; },
    release() { if (!keyPen) up(); },
    key(name, on) {
      if (!on || auto) return; const d = { left: [-1, 0], right: [1, 0], up: [0, 1], down: [0, -1] }[name];
      if (d && open()) { if (!keyPen) { keyPen = { x: -.5, y: 0 }; down(keyPen); } keyPen = { x: S.clamp(keyPen.x + d[0] * .06, -.9, .9), y: S.clamp(keyPen.y + d[1] * .06, -.9, .9) }; along(keyPen); }
      else if (name === 'hand') { if (keyPen) { up(); keyPen = null; } else if (stage === 'ready') light(); else if (stage === 'blank') auto = { u: 0 }; }
    },
    hear(sound) { snd = voice(sound); },
    again() { strokes = []; path = []; pen = keyPen = auto = null; at = left = bend = 0; seen = {}; s.ember.heat = 0; s.start.show = 0; s.spark.on = 0; go('wipe'); },
  };
}
export const rehearse = [[1, 'press', .25, .55], [1.3, 'move', .35, .45], [1.7, 'move', .45, .62], [2.1, 'move', .6, .5], [2.6, 'move', .75, .58], [2.8, 'release', .75, .58], [3.2, 'press', .4, .7], [3.6, 'move', .6, .7], [3.7, 'release', .6, .7], [8, 'key', 'hand', true]];
