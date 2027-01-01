// Pickup: walls, things in the way, and how to get around them. No screen in here.

import { TOOLS } from './places.js';

export const BALL = 0.42; // bigger than life, so you can see them on a phone
export const DEEP = 1.5; // how far under a thing a ball can roll
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** How far a point is outside a thing. Less than nothing means inside. */
export function away(thing, x, y) {
  if (thing.r) return Math.hypot(x - thing.x, y - thing.y) - thing.r;
  const dx = Math.abs(x - thing.x) - thing.w / 2;
  const dy = Math.abs(y - thing.y) - thing.h / 2;
  return dx > 0 && dy > 0 ? Math.hypot(dx, dy) : Math.max(dx, dy);
}

export class World {
  constructor(place) {
    this.place = place;
    this.w = place.w;
    this.l = place.l;
    this.x0 = -place.w / 2;
    this.x1 = place.w / 2;
    this.things = place.things.map((t) => ({ ...t }));
    this.basket = place.basket;
    this.navs = {};
  }

  /** The part of a thing a ball can't get into: all of it, or the middle of it if there's room underneath.
      A side that's up against the fence is shut, because nobody could reach in from there. */
  solid(t) {
    if (t.hard) return t.hard;
    const d = t.under ? DEEP : -BALL;
    const near = 2 * BALL + 0.4;
    const shut = { x0: t.x - t.w / 2 - this.x0 < near, x1: this.x1 - t.x - t.w / 2 < near, y0: t.y - t.h / 2 < near, y1: this.l - t.y - t.h / 2 < near };
    const slim = t.under && Math.min(t.w, t.h) <= 2 * DEEP; // a bench or a chair: you can reach right across
    const b = { x0: t.x - t.w / 2 + (shut.x0 && !slim ? -near : d), x1: t.x + t.w / 2 - (shut.x1 && !slim ? -near : d), y0: t.y - t.h / 2 + (shut.y0 && !slim ? -near : d), y1: t.y + t.h / 2 - (shut.y1 && !slim ? -near : d) };
    return (t.hard = { ...b, shut, none: b.x0 >= b.x1 || b.y0 >= b.y1 });
  }

  /** To the nearest side of the fence. */
  edge(x, y) { return Math.min(x - this.x0, this.x1 - x, y, this.l - y); }

  /** To the nearest wall, fence or thing. The net doesn't count: scoopers go right up to it. */
  room(x, y) {
    let d = this.edge(x, y);
    for (const t of this.things) if (!t.thin) d = Math.min(d, away(t, x, y));
    return d;
  }

  /** Can somebody this wide stand here? */
  free(x, y, body) {
    if (this.edge(x, y) < body) return false;
    for (const t of this.things) if (away(t, x, y) < (t.thin ? Math.min(body, 0.8) : body)) return false;
    return true;
  }

  /** The nearest place you can stand. */
  nudge(x, y, body) {
    let px = clamp(x, this.x0 + body, this.x1 - body);
    let py = clamp(y, body, this.l - body);
    for (let k = 0; k < 8; k += 1) {
      let ok = true;
      for (const t of this.things) {
        const b = (t.thin ? Math.min(body, 0.8) : body) + 0.001;
        if (away(t, px, py) >= b - 0.001) continue;
        ok = false;
        if (t.r) {
          const a = Math.atan2(py - t.y, px - t.x);
          px = t.x + Math.cos(a) * (t.r + b);
          py = t.y + Math.sin(a) * (t.r + b);
        } else {
          const hw = t.w / 2 + b;
          const hh = t.h / 2 + b;
          const outs = [[t.x - hw, py], [t.x + hw, py], [px, t.y - hh], [px, t.y + hh]].filter(([a, c]) => this.edge(a, c) >= body - 0.002);
          let best = null;
          for (const o of outs) { const d = Math.hypot(o[0] - px, o[1] - py); if (!best || d < best.d) best = { o, d }; }
          if (best) [px, py] = best.o; else { px = t.x + hw * Math.sign(px - t.x || 1); }
        }
        px = clamp(px, this.x0 + body, this.x1 - body);
        py = clamp(py, body, this.l - body);
      }
      if (ok) break;
    }
    return [px, py];
  }

  /** Nothing in the way between two places? */
  sees(a, b, body) {
    const d = dist(a, b);
    const n = Math.max(1, Math.ceil(d / 0.3));
    for (let i = 0; i <= n; i += 1) if (!this.free(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n, body - 0.02)) return false;
    return true;
  }

  _nav(body) {
    const key = body.toFixed(2);
    if (this.navs[key]) return this.navs[key];
    const s = 0.75;
    const cols = Math.floor(this.w / s) + 1;
    const rows = Math.floor(this.l / s) + 1;
    const ok = new Uint8Array(cols * rows);
    for (let j = 0; j < rows; j += 1) for (let i = 0; i < cols; i += 1) ok[j * cols + i] = this.free(this.x0 + i * s, j * s, body) ? 1 : 0;
    return (this.navs[key] = { s, cols, rows, ok });
  }

  /** The way around. A list of corners from a to b, without a. Null if there isn't one. */
  route(a, b, body) {
    if (this.sees(a, b, body)) return [b];
    const g = this._nav(body);
    const cell = (p) => {
      const ci = clamp(Math.round((p[0] - this.x0) / g.s), 0, g.cols - 1);
      const cj = clamp(Math.round(p[1] / g.s), 0, g.rows - 1);
      let best = -1;
      let bd = 1e9;
      for (let r = 0; r < 5 && best < 0; r += 1) for (let j = cj - r; j <= cj + r; j += 1) for (let i = ci - r; i <= ci + r; i += 1) {
        if (i < 0 || j < 0 || i >= g.cols || j >= g.rows || !g.ok[j * g.cols + i]) continue;
        const d = Math.hypot(this.x0 + i * g.s - p[0], j * g.s - p[1]);
        if (d < bd && (r > 1 || this.sees(p, [this.x0 + i * g.s, j * g.s], body - 0.1))) { bd = d; best = j * g.cols + i; }
      }
      return best;
    };
    const from = cell(a);
    const to = cell(b);
    if (from < 0 || to < 0) return null;
    const N = g.cols * g.rows;
    const cost = new Float32Array(N).fill(1e9);
    const came = new Int32Array(N).fill(-1);
    const heap = [];
    const push = (f, n) => { heap.push([f, n]); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
    const pop = () => { const top = heap[0]; const last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = i * 2 + 1; const r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
    const ti = to % g.cols;
    const tj = (to / g.cols) | 0;
    const h = (n) => { const dx = Math.abs((n % g.cols) - ti); const dy = Math.abs(((n / g.cols) | 0) - tj); return Math.max(dx, dy) + 0.414 * Math.min(dx, dy); };
    cost[from] = 0;
    push(h(from), from);
    while (heap.length) {
      const [f, n] = pop();
      if (n === to) break;
      if (f > cost[n] + h(n) + 1e-3) continue;
      const i = n % g.cols;
      const j = (n / g.cols) | 0;
      for (let dj = -1; dj <= 1; dj += 1) for (let di = -1; di <= 1; di += 1) {
        if (!di && !dj) continue;
        const ni = i + di;
        const nj = j + dj;
        if (ni < 0 || nj < 0 || ni >= g.cols || nj >= g.rows) continue;
        const m = nj * g.cols + ni;
        if (!g.ok[m] || (di && dj && (!g.ok[j * g.cols + ni] || !g.ok[nj * g.cols + i]))) continue;
        const c = cost[n] + (di && dj ? 1.414 : 1);
        if (c < cost[m] - 1e-4) { cost[m] = c; came[m] = n; push(c + h(m), m); }
      }
    }
    if (came[to] < 0 && from !== to) return null;
    const cells = [];
    for (let n = to; n >= 0; n = came[n]) cells.push([this.x0 + (n % g.cols) * g.s, ((n / g.cols) | 0) * g.s]);
    cells.reverse();
    cells.push(b);
    // Pull the string tight.
    const out = [];
    let at = a;
    let i = 0;
    while (i < cells.length) {
      let j = cells.length - 1;
      while (j > i && !this.sees(at, cells[j], body)) j -= 1;
      out.push(cells[j]);
      at = cells[j];
      i = j + 1;
    }
    return out;
  }

  /** How long the way around is. */
  walk(a, b, body) {
    const r = this.route(a, b, body);
    if (!r) return Infinity;
    let d = 0;
    let p = a;
    for (const q of r) { d += dist(p, q); p = q; }
    return d;
  }

  /** What a ball's under, if it's under anything. */
  cover(x, y) { return this.things.find((t) => t.under && away(t, x, y) < 0) || null; }

  /** Why this scooper can't take a ball lying here. Null if it can. */
  cant(tool, x, y) {
    const t = TOOLS[tool];
    if (!t.reach) return 'blower';
    if (t.wheels && this.place.look.sand) return 'sand';
    if (this.cover(x, y)) return t.under ? null : 'under';
    return t.gap && this.room(x, y) < t.gap ? 'gap' : null;
  }

  reach(tool, x, y) { const t = TOOLS[tool]; return this.cover(x, y) ? t.under : t.reach; }

  /** Somewhere to stand to reach a ball, as near to `from` as we can manage. */
  stand(tool, x, y) {
    const t = TOOLS[tool];
    const r = this.reach(tool, x, y);
    const s = this.nudge(x, y, t.body);
    const ok = (p) => dist(p, [x, y]) <= r - 0.02 && this.free(p[0], p[1], t.body - 0.01);
    if (ok(s)) return s;
    // Tight spot: look all the way round it.
    for (let far = 0.25; far < r; far += 0.25) for (let k = 0; k < 20; k += 1) { const p = [x + Math.cos(k * 0.314) * far, y + Math.sin(k * 0.314) * far]; if (ok(p)) return p; }
    return null;
  }
}

/** Hit the whole basket, see where they end up. */
export function scatter(place, world = new World(place)) {
  const r = rng((place.seed ?? 1) * 2654435 + place.n);
  const balls = [];
  const total = place.n + (place.orange || 0);
  const L = place.l;
  const top = place.half ? L / 2 - 1 : L;
  const net = place.things.find((t) => t.k === 'net');
  const home = world.basket;
  const start = world.nudge(home[0], home[1], 0.8);
  let tries = 0;
  while (balls.length < total && tries < 20000) {
    tries += 1;
    const k = r();
    let x;
    let y;
    if (k < 0.3) { // rolled till it hit the fence
      const side = r();
      const off = BALL + r() * r() * 1.1;
      if (side < 0.42 && !place.half) { x = world.x0 + 1 + r() * (world.w - 2); y = L - off; } else if (side < 0.62) { x = world.x0 + off; y = 1 + r() * (top - 2); } else if (side < 0.82) { x = world.x1 - off; y = 1 + r() * (top - 2); } else { x = world.x0 + 1 + r() * (world.w - 2); y = off; }
    } else if (k < 0.42) { // under the net
      x = net.x + (r() - 0.5) * net.w * 0.94;
      y = net.y + (place.half || r() < 0.5 ? -1 : 1) * (0.6 + r() * 0.9);
    } else if (k < 0.54) { // went under something
      const unders = place.things.filter((t) => t.under && t.y - (t.h || 0) / 2 < top);
      if (!unders.length) continue;
      const t = unders[Math.floor(r() * unders.length)];
      const a = r();
      const deep = 0.25 + r() * 1.2;
      if (a < 0.5) { x = t.x + (r() - 0.5) * (t.w - 0.5); y = t.y + (r() < 0.5 ? -1 : 1) * (t.h / 2 - deep); } else { y = t.y + (r() - 0.5) * (t.h - 0.5); x = t.x + (r() < 0.5 ? -1 : 1) * (t.w / 2 - deep); }
    } else { // just lying there, mostly deep
      x = world.x0 + 1.5 + r() * (world.w - 3);
      y = 1.5 + (place.half ? r() : 1 - (1 - r()) * (r() < 0.6 ? r() * 0.6 + 0.4 : 1)) * (top - 3);
    }
    if (y > top || world.edge(x, y) < BALL) continue;
    const inside = place.things.find((t) => away(t, x, y) < (t.under ? -99 : t.thin ? 0.3 : BALL));
    if (inside) continue;
    const under = world.cover(x, y);
    if (under && !place.tools.some((t) => TOOLS[t].under)) continue;
    if (Math.hypot(x - home[0], y - home[1]) < 3.4) continue;
    if (balls.some((b) => Math.hypot(b.x - x, b.y - y) < BALL * 2.3)) continue;
    const mine = balls.length < place.n;
    if (!place.tools.some((t) => { if (world.cant(t, x, y)) return false; const s = world.stand(t, x, y); return s && world.route(start, s, TOOLS[t].body); })) continue;
    balls.push({ x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, mine });
  }
  return balls;
}
