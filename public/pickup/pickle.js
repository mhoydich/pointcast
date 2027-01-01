// Pickup: how the pickle would do it. He plans a way round, then has to walk it through the same rules you do.

import { TOOLS } from './places.js';
import { rng, dist } from './world.js';
import { Round, DT, SPEED, STEP, THEIRS, LOST, HOME } from './sim.js';

const segment = (p, a, b) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = dx * dx + dy * dy;
  const t = l ? Math.max(0, Math.min(1, ((p.x - a[0]) * dx + (p.y - a[1]) * dy) / l)) : 0;
  return Math.hypot(p.x - a[0] - dx * t, p.y - a[1] - dy * t);
};

class Planner {
  constructor(world, seed = 1, easy = false) {
    this.easy = easy; // doesn't cut every corner
    this.world = world;
    this.random = rng(seed);
    this.legs = new Map();
  }

  leg(a, b, body) {
    const key = `${a[0].toFixed(2)},${a[1].toFixed(2)},${b[0].toFixed(2)},${b[1].toFixed(2)},${body}`;
    let l = this.legs.get(key);
    if (!l) {
      const pts = this.world.route(a, b, body);
      if (!pts) l = { pts: [b], len: 1e6 };
      else { let len = 0; let p = a; for (const q of pts) { len += dist(p, q); p = q; } l = { pts, len }; }
      this.legs.set(key, l);
    }
    return l;
  }

  /** As few places to stand as will reach them all. */
  stops(balls, tool) {
    const w = this.world;
    const near = (p, b) => dist(p, [b.x, b.y]) <= w.reach(tool, b.x, b.y) * 0.95;
    const spots = [];
    const add = (p) => { if (p && w.free(p[0], p[1], TOOLS[tool].body - 0.01)) spots.push({ p, balls: balls.filter((b) => near(p, b)) }); };
    balls.forEach((b, i) => {
      add(w.stand(tool, b.x, b.y));
      const c = w.stand(tool, b.x, b.y);
      if (c && !near(c, b)) spots.push({ p: c, balls: [b] });
      for (let j = i + 1; j < balls.length; j += 1) {
        const q = balls[j];
        if (Math.hypot(q.x - b.x, q.y - b.y) < TOOLS[tool].reach * 1.9) add(w.nudge((q.x + b.x) / 2, (q.y + b.y) / 2, TOOLS[tool].body));
      }
    });
    const todo = new Set(balls);
    const out = [];
    while (todo.size) {
      let best = null;
      for (const s of spots) { let n = 0; for (const b of s.balls) if (todo.has(b)) n += 1; if (n && (!best || n > best.n)) best = { n, s }; }
      if (!best) break;
      const got = best.s.balls.filter((b) => todo.has(b));
      got.forEach((b) => todo.delete(b));
      out.push({ p: best.s.p, balls: got });
    }
    return out;
  }

  /** The order to visit them in, and when to go back and empty. */
  order(stops, tool, from, room, { turns = 9000, due = null } = {}) {
    const t = TOOLS[tool];
    const home = this.world.nudge(this.world.basket[0], this.world.basket[1] + 0.01, t.body);
    const n = stops.length;
    if (!n) return [];
    const pts = [from, home, ...stops.map((s) => s.p)];
    const D = pts.map((a, i) => pts.map((b, j) => (i === j ? 0 : j < i ? 0 : this.leg(a, b, t.body).len)));
    for (let i = 0; i < pts.length; i += 1) for (let j = 0; j < i; j += 1) D[i][j] = D[j][i];
    const load = stops.map((s) => s.balls.length);
    const late = due ? stops.map((s) => Math.min(...s.balls.map((b) => due(b)))) : null;
    // Going home whenever the next one won't fit, or earlier if that's shorter.
    const trips = (o) => {
      const best = new Float64Array(n + 1).fill(1e12);
      const cut = new Int32Array(n + 1);
      best[0] = 0;
      for (let i = 0; i < n; i += 1) {
        if (best[i] >= 1e12) continue;
        let c = i === 0 ? room : t.holds;
        let len = best[i] + D[i === 0 ? 0 : 1][o[i] + 2];
        for (let j = i; j < n; j += 1) {
          if (j > i) len += D[o[j - 1] + 2][o[j] + 2];
          c -= load[o[j]];
          if (c < 0 && j > i) break;
          if (c < 0 && i === 0 && room < t.holds) break;
          if (late && len / SPEED > late[o[j]]) len += LOST * STEP * load[o[j]];
          const total = len + D[o[j] + 2][1];
          if (total < best[j + 1]) { best[j + 1] = total; cut[j + 1] = i; }
        }
      }
      if (best[n] >= 1e12) { // straight home first
        let len = D[0][1];
        const b2 = trips0(o);
        len += b2.len;
        return { len, cuts: b2.cuts, first: true };
      }
      const cuts = [];
      for (let j = n; j > 0; j = cut[j]) cuts.push([cut[j], j]);
      return { len: best[n], cuts: cuts.reverse(), first: false };
    };
    const trips0 = (o) => {
      const best = new Float64Array(n + 1).fill(1e12);
      const cut = new Int32Array(n + 1);
      best[0] = 0;
      for (let i = 0; i < n; i += 1) {
        let c = t.holds;
        let len = best[i] + D[1][o[i] + 2];
        for (let j = i; j < n; j += 1) {
          if (j > i) len += D[o[j - 1] + 2][o[j] + 2];
          c -= load[o[j]];
          if (c < 0 && j > i) break;
          const total = len + D[o[j] + 2][1];
          if (total < best[j + 1]) { best[j + 1] = total; cut[j + 1] = i; }
        }
      }
      const cuts = [];
      for (let j = n; j > 0; j = cut[j]) cuts.push([cut[j], j]);
      return { len: best[n], cuts: cuts.reverse() };
    };
    // Start with whatever's nearest, then keep trying to do better.
    let o = [];
    const todo = new Set(stops.keys());
    let at = 0;
    while (todo.size) { let b = -1; for (const k of todo) if (b < 0 || D[at][k + 2] < D[at][b + 2]) b = k; o.push(b); todo.delete(b); at = b + 2; }
    let now = trips(o);
    let best = { o: o.slice(), ...now };
    const r = this.random;
    for (let k = 0; k < turns && n > 1; k += 1) {
      const heat = 9 * (1 - k / turns) ** 2 + 0.01;
      const q = o.slice();
      const i = Math.floor(r() * n);
      let j = Math.floor(r() * n);
      const m = r();
      if (m < 0.5) { const [a, b] = i < j ? [i, j] : [j, i]; let x = a; let y = b; while (x < y) { [q[x], q[y]] = [q[y], q[x]]; x += 1; y -= 1; } } else if (m < 0.85) { const len = 1 + Math.floor(r() * Math.min(3, n - 1)); const s = q.splice(Math.min(i, n - len), len); if (r() < 0.5) s.reverse(); j = Math.min(j, q.length); q.splice(j, 0, ...s); } else { [q[i], q[j]] = [q[j], q[i]]; }
      const c = trips(q);
      if (c.len < now.len || r() < Math.exp((now.len - c.len) / heat)) { o = q; now = c; if (c.len < best.len - 1e-6) best = { o: q.slice(), ...c }; }
    }
    const out = best.cuts.map(([a, b]) => ({ stops: best.o.slice(a, b).map((x) => stops[x]) }));
    out.first = best.first;
    return out;
  }

  /** Cut the corners. Every stop moves as close to the straight way as it can and still reach what it's there for. */
  tighten(from, trip, tool, theirs) {
    const w = this.world;
    const t = TOOLS[tool];
    const home = w.nudge(w.basket[0], w.basket[1] + 0.01, t.body);
    const want = trip.want || trip.stops.flatMap((s) => s.balls);
    let pts = trip.stops.map((s) => s.p);
    const line = (list) => { const out = [from]; let a = from; let len = 0; for (const b of [...list, home]) { const l = this.leg(a, b, t.body); out.push(...l.pts); len += l.len; a = b; } return { out, len }; };
    const cost = (list) => {
      const { out, len } = line(list);
      for (const b of want) {
        const r = w.reach(tool, b.x, b.y) * 0.96;
        let ok = false;
        for (let i = 1; i < out.length && !ok; i += 1) ok = segment(b, out[i - 1], out[i]) <= r;
        if (!ok) return 1e9;
      }
      let extra = 0;
      for (const b of theirs) { const r = w.reach(tool, b.x, b.y) + 0.05; if (w.cant(tool, b.x, b.y)) continue; for (let i = 1; i < out.length; i += 1) if (segment(b, out[i - 1], out[i]) <= r) { extra += THEIRS * STEP; break; } }
      return len + extra;
    };
    let c = cost(pts);
    if (c >= 1e9) return { pts, len: line(pts).len, ok: false };
    for (const s of this.easy ? [1.2] : [2, 1, 0.5, 0.25, 1, 0.3, 0.12]) {
      for (let turn = 0; turn < (this.easy ? 1 : 3); turn += 1) {
        const was = c;
        for (let i = 0; i < pts.length; i += 1) {
          const without = [...pts.slice(0, i), ...pts.slice(i + 1)];
          const cw = cost(without);
          if (cw <= c + 1e-6) { pts = without; c = cw; i -= 1; continue; }
          for (let k = 0; k < 8; k += 1) {
            const p = [pts[i][0] + Math.cos(k * 0.785) * s, pts[i][1] + Math.sin(k * 0.785) * s];
            if (!w.free(p[0], p[1], t.body - 0.01)) continue;
            const list = pts.slice();
            list[i] = p;
            const cn = cost(list);
            if (cn < c - 1e-4) { pts = list; c = cn; }
          }
        }
        if (was - c < 0.05) break;
      }
    }
    return { pts, len: c, ok: true };
  }

  /** One scooper, start to finish. */
  solve(balls, tool, from, room, theirs, opts) {
    const trips = this.order(this.stops(balls, tool), tool, from, room, opts);
    const t = TOOLS[tool];
    const home = this.world.nudge(this.world.basket[0], this.world.basket[1] + 0.01, t.body);
    let at = trips.first ? home : from;
    let len = trips.first ? this.leg(from, home, t.body).len : 0;
    const out = [];
    for (const trip of trips) { const g = opts?.loose ? { pts: trip.stops.map((s) => s.p), len: 0, ok: true } : this.tighten(at, trip, tool, theirs); out.push({ tool, pts: g.pts, balls: trip.stops.flatMap((s) => s.balls) }); len += g.len; at = home; }
    return { trips: out, len, first: trips.first };
  }
}

/** Every sensible order to use them in: the big ones first, and something that fits everywhere last. */
export function orders(place) {
  const has = (t) => place.tools.includes(t) && !(place.look.sand && TOOLS[t].wheels);
  const small = ['tube', 'hands'].filter(has);
  const big = ['roller', 'mower'].filter(has);
  const out = small.map((s) => [s]);
  for (const b of big) for (const s of small) out.push([b, s]);
  if (big.length === 2) for (const s of small) out.push(['mower', 'roller', s]);
  return out;
}

/** A plan for balls that stay where they are. */
export function plan(world, balls, { seed = 1, turns = 9000, easy = false } = {}) {
  const P = new Planner(world, seed, easy);
  const mine = balls.filter((b) => b.mine);
  const theirs = balls.filter((b) => !b.mine);
  const home = world.nudge(world.basket[0], world.basket[1] + 0.01, 0.8);
  let best = null;
  for (const seq of orders(world.place)) {
    const last = seq[seq.length - 1];
    if (mine.some((b) => world.cant(last, b.x, b.y) || !world.stand(last, b.x, b.y))) continue;
    // Who gets what: the big scooper takes all it can, and the little one gets the rest.
    const sets = seq.map(() => []);
    const left = [];
    for (const b of mine) { const k = seq.findIndex((t) => !world.cant(t, b.x, b.y) && world.stand(t, b.x, b.y)); sets[k < 0 ? seq.length - 1 : k].push(b); if (k < 0) left.push(b); }
    const run = (S, n) => { const parts = seq.map((t, i) => (S[i].length ? P.solve(S[i], t, home, TOOLS[t].holds, theirs, { turns: n }) : { trips: [], len: 0 })); return { parts, len: parts.reduce((a, p) => a + p.len, 0) }; };
    let S = sets;
    let got = run(S, turns);
    // Then see if the little one can take some off the big one's hands without going far.
    if (seq.length > 1) for (let go = 0; go < 3; go += 1) {
      const path = got.parts[seq.length - 1].trips.flatMap((t) => { const o = [home]; let a = home; for (const q of [...t.pts, home]) { o.push(...P.leg(a, q, TOOLS[last].body).pts); a = q; } return o.slice(1).map((q, i) => [o[i], q]); });
      let changed = false;
      for (const extra of [0.9, 2.2]) {
        const T = S.map((s) => s.slice());
        for (let i = 0; i < seq.length - 1; i += 1) {
          const moved = T[i].filter((b) => !world.cant(last, b.x, b.y) && path.some(([a, q]) => segment(b, a, q) <= TOOLS[last].reach * extra));
          if (!moved.length) continue;
          T[i] = T[i].filter((b) => !moved.includes(b));
          T[seq.length - 1] = [...T[seq.length - 1], ...moved];
        }
        const g = run(T, turns);
        if (g.len < got.len - 0.5) { got = g; S = T; changed = true; break; }
      }
      if (!changed) break;
    }
    if (!best || got.len < best.len) best = { seq, len: got.len, trips: got.parts.flatMap((p) => p.trips) };
  }
  return best;
}

/** Walk a plan. If something's moved, look again. */
export function walkIt(place, balls, how, { world, seed = 1, limit = 600, turns = 4000, easy = false } = {}) {
  const R = new Round(place, { balls, world });
  const w = R.world;
  let news = false; // the dog's been, or one's gone down the drain
  const until = (stop) => { let n = 0; news = false; while (!R.over && !stop() && n < 60 * 90) { R.tick(DT); if (R.take().some((e) => e.kind === 'dog' || e.kind === 'drop' || e.kind === 'leave' || e.kind === 'lost')) news = true; n += 1; } };
  if (!R.moving || (!place.wind && !place.drain && !place.dog)) {
    // One trip at a time. He picks some up that weren't on the list, so he looks again every time he's back.
    const P = new Planner(w, seed, easy);
    how.seq.forEach((tool, k) => {
      const his = new Set(how.trips.filter((t) => t.tool === tool).flatMap((t) => t.balls).map((b) => `${b.x},${b.y}`));
      for (let go = 0; go < 60 && !R.over; go += 1) {
        const can = R.balls.filter((b) => b.mine && b.s === 'out' && !w.cant(tool, b.x, b.y) && (k === how.seq.length - 1 || his.has(`${b.x},${b.y}`)));
        if (!can.length) break;
        R.pick(tool);
        const g = P.solve(can, tool, R.p, TOOLS[tool].holds, R.balls.filter((b) => !b.mine && b.s === 'out'), { turns });
        for (const q of g.trips[0].pts) R.draw(q[0], q[1]);
        R.draw(w.basket[0], w.basket[1]);
        until(() => !R.path.length && R.atHome() && !R.load.length);
      }
    });
  }
  // Whatever's left, or everything if it won't stay still.
  const seq = how.seq.slice();
  const P = new Planner(w, seed, easy);
  let tool = seq.shift();
  let was = -1;
  while (!R.over && R.t < limit) {
    if (R.t === was) for (let i = 0; i < 12 && !R.over; i += 1) { R.tick(DT); R.take(); } // waiting on the dog
    was = R.t;
    const can = R.balls.filter((b) => b.mine && b.s === 'out' && !w.cant(tool, b.x, b.y) && w.stand(tool, b.x, b.y));
    const cap = TOOLS[tool].holds - R.load.length;
    if (tool !== R.tool || !can.length || cap <= 0) {
      const next = !can.length && seq.length && !R.load.length ? seq.shift() : tool;
      if (!can.length && !R.load.length && next === tool) { if (seq.length) tool = seq.shift(); else { R.stop(); for (let i = 0; i < 30 && !R.over; i += 1) { R.tick(DT); R.take(); } } continue; }
      tool = next;
      R.stop();
      if (tool !== R.tool) R.pick(tool);
      if (R.load.length || tool !== R.tool) { R.draw(w.basket[0], w.basket[1]); until(() => !R.load.length && R.tool === tool); }
      R.stop();
      continue;
    }
    P.legs.clear();
    const theirs = R.balls.filter((b) => !b.mine && b.s === 'out');
    const due = place.drain ? (b) => { const d = Math.hypot(b.x - place.drain.x, b.y - place.drain.y); if (d > place.drain.r) return 1e9; let q = d; let s = 0; while (q > 0.7 && s < 200) { q -= (0.14 + 0.42 * (1 - q / place.drain.r) ** 1.5) * 0.5; s += 0.5; } return s; } : null;
    const g = P.solve(can, tool, R.p, cap, theirs, { turns: Math.min(turns, 1500), due });
    R.stop();
    const pts = g.first || !g.trips.length ? [] : g.trips[0].pts;
    for (const q of pts) R.draw(q[0], q[1]);
    R.draw(w.basket[0], w.basket[1]);
    const t0 = R.t;
    const loaded = R.load.length;
    until(() => R.t - t0 > (place.wind ? 0.9 : 2.6) || news || !R.path.length || (loaded && !R.load.length));
  }
  return R;
}

/** How many steps the pickle takes, and which way he goes. */
export function pickle(place, { world, balls, seed = 1, turns = 9000, easy = false } = {}) {
  const probe = new Round(place, { world, balls });
  const w = probe.world;
  const list = probe.balls.map(({ x, y, mine }) => ({ x, y, mine }));
  if (!place.wind && !place.drain && !place.dog) {
    const how = plan(w, list, { seed, turns, easy });
    const R = walkIt(place, list, how, { world: w, seed, turns, easy });
    return { steps: R.steps, seq: how.seq, trail: R.trail, over: R.over, seconds: R.t };
  }
  let best = null;
  for (const seq of orders(place)) {
    const R = walkIt(place, list, { seq, trips: [] }, { world: w, seed, turns, easy });
    if (R.over && (!best || R.steps < best.steps)) best = { steps: R.steps, seq, trail: R.trail, over: true, seconds: R.t };
  }
  return best;
}
export { HOME };
