// Pickup: what happens when somebody walks around with a scooper. Fixed steps, no screen, so Node can play it too.

import { TOOLS } from './places.js';
import { World, scatter, rng, away, dist, clamp, BALL } from './world.js';

export const DT = 1 / 60;
export const SPEED = 15; // feet a second. He's keen.
export const STEP = 2.5; // feet
export const HOME = 2.7; // close enough to the basket
export const THEIRS = 10; // steps to give one back
export const LOST = 30; // steps to go down and get one

export class Round {
  constructor(place, opts = {}) {
    this.place = place;
    this.world = opts.world || new World(place);
    this.balls = (opts.balls || scatter(place, this.world)).map((b, id) => ({ id, vx: 0, vy: 0, s: 'out', ...b }));
    this.tool = place.tools.includes(opts.tool) ? opts.tool : place.tools[0];
    this.want = null;
    this.load = [];
    // Next to the basket, on the side with the court.
    const [bx, by] = this.world.basket;
    const [x, y] = this.world.nudge(Math.abs(bx) > 5 ? bx - Math.sign(bx) * 2.3 : bx, Math.abs(bx) > 5 ? by : by + 2.3, 0.8);
    this.p = [x, y];
    this.face = [0, 1];
    this.path = [];
    this.feet = 0;
    this.extra = 0;
    this.t = 0;
    this.trail = [[x, y]];
    this.events = [];
    this.stuck = 0;
    this.over = false;
    this.random = rng((place.seed ?? 1) * 31 + 7);
    this.moving = Boolean(place.wind || place.drain || place.dog || place.tools.includes('blower'));
    if (place.dog) this.dog = { x: this.world.x1 - 3, y: this.world.l * 0.6, s: 'sit', wait: 2.2, ball: null, path: [], face: -1 };
    if (place.wind || place.drain) this.balls.forEach((b) => { b.wob = this.random() * 6.28; });
  }

  get steps() { return Math.ceil(this.feet / STEP - 1e-6) + this.extra; }
  get mine() { return this.balls.filter((b) => b.mine); }
  get left() { return this.balls.filter((b) => b.mine && b.s !== 'in' && b.s !== 'lost').length; }
  get body() { return TOOLS[this.tool].body; }
  atHome() { return dist(this.p, this.world.basket) <= HOME; }
  say(kind, more = {}) { this.events.push({ kind, t: this.t, ...more }); }
  take() { const e = this.events; this.events = []; return e; }

  /** Where the line ends, or where he is if there isn't one. */
  end() { return this.path.length ? this.path[this.path.length - 1] : this.p; }

  /** Forget the line. */
  stop() { this.path = []; }

  /** Carry the line on to here, going around whatever's in the way. */
  draw(x, y) {
    const to = this.world.nudge(x, y, this.body);
    const from = this.end();
    if (dist(from, to) < 0.35) return false;
    const way = this.world.route(from, to, this.body);
    if (!way) return false;
    for (const q of way) this.path.push(q);
    return true;
  }

  /** Go and change scoopers. */
  pick(tool) {
    if (!this.place.tools.includes(tool)) return;
    this.want = tool === this.tool ? null : tool;
    if (this.want && this.atHome()) this._home();
  }

  _home() {
    if (this.load.length) {
      const got = this.load.splice(0);
      const back = got.filter((b) => !b.mine);
      got.forEach((b) => { b.s = b.mine ? 'in' : 'back'; });
      this.say('empty', { balls: got, theirs: back.length });
    }
    if (this.want) {
      this.tool = this.want;
      this.want = null;
      const p = this.world.nudge(this.p[0], this.p[1], this.body);
      this.p = p;
      this.path = this.path.length ? this._refit(this.path) : [];
      this.say('swap', { tool: this.tool });
    }
    if (!this.left && !this.over) { this.over = true; this.path = []; this.say('done'); }
  }

  /** A line drawn for a narrow scooper, walked with a wide one. */
  _refit(path) {
    const out = [];
    let at = this.p;
    for (const q of path) {
      const to = this.world.nudge(q[0], q[1], this.body);
      const way = this.world.route(at, to, this.body);
      if (!way) break;
      out.push(...way);
      at = to;
    }
    return out;
  }

  _walk(dt) {
    let go = SPEED * dt;
    const was = this.p;
    while (go > 1e-6 && this.path.length) {
      const q = this.path[0];
      const d = dist(this.p, q);
      if (d < 1e-4) { this.path.shift(); continue; }
      const k = Math.min(1, go / d);
      const n = [this.p[0] + (q[0] - this.p[0]) * k, this.p[1] + (q[1] - this.p[1]) * k];
      const s = this.world.free(n[0], n[1], this.body - 0.05) ? n : this.world.nudge(n[0], n[1], this.body);
      const went = dist(this.p, s);
      if (d > 0.02) this.face = [(q[0] - this.p[0]) / d, (q[1] - this.p[1]) / d];
      this.p = s;
      this.feet += went;
      go -= Math.max(went, d * k);
      if (k === 1) this.path.shift();
      this._reach();
    }
    const last = this.trail[this.trail.length - 1];
    if (dist(last, this.p) > 0.5) this.trail.push([this.p[0], this.p[1]]);
    if (this.path.length && dist(was, this.p) < 0.01) { this.stuck += dt; if (this.stuck > 0.4) { this.path = []; this.stuck = 0; } } else this.stuck = 0;
    if (this.atHome() && (this.load.length || this.want)) {
      this._home();
      if (this.path.length && dist(this.end(), this.world.basket) < 2) this.path = []; // no need to climb in
    }
  }

  _reach() {
    const t = TOOLS[this.tool];
    if (!t.reach) return;
    for (const b of this.balls) {
      if (b.s !== 'out') continue;
      const d = Math.hypot(b.x - this.p[0], b.y - this.p[1]);
      if (d > Math.max(t.reach, t.under)) continue;
      const why = this.world.cant(this.tool, b.x, b.y);
      if (why) { if (d <= t.reach + 0.3) this._cant(b, why); continue; }
      if (d > this.world.reach(this.tool, b.x, b.y)) continue;
      if (this.load.length >= t.holds) { this._cant(b, 'full'); continue; }
      b.s = 'held';
      b.vx = 0;
      b.vy = 0;
      this.load.push(b);
      if (!b.mine) this.extra += THEIRS;
      this.say('got', { ball: b, n: this.load.length });
      if (this.load.length === t.holds) this.say('full');
    }
  }

  _cant(b, why) { if (this.t - (b.no ?? -9) > 2) this.say('cant', { why, ball: b }); b.no = this.t; }

  _blow() {
    const t = TOOLS[this.tool];
    if (!t.blows || !this.path.length) return;
    for (const b of this.balls) {
      if (b.s !== 'out') continue;
      const dx = b.x - this.p[0];
      const dy = b.y - this.p[1];
      const d = Math.hypot(dx, dy);
      if (d > t.blows || d < 0.01) continue;
      const c = (dx * this.face[0] + dy * this.face[1]) / d;
      if (c < 0.8) continue;
      const v = 17 * (1 - (0.55 * d) / t.blows);
      const ux = this.face[0] * 0.75 + (dx / d) * 0.25;
      const uy = this.face[1] * 0.75 + (dy / d) * 0.25;
      if (b.vx * ux + b.vy * uy < v) { b.vx = ux * v; b.vy = uy * v; }
    }
  }

  _roll(dt) {
    const { wind, drain } = this.place;
    for (const b of this.balls) {
      if (b.s !== 'out') continue;
      let vx = b.vx;
      let vy = b.vy;
      const v = Math.hypot(vx, vy);
      if (v > 0) { const k = Math.max(0, v - 9 * dt) / v; b.vx *= k; b.vy *= k; if (Math.hypot(b.vx, b.vy) < 0.05) { b.vx = 0; b.vy = 0; } }
      if (wind && v < 0.5) { const g = 0.6 + 0.4 * Math.sin(this.t * 0.8 + b.wob); vx += wind.x * g; vy += wind.y * g; }
      if (drain && v < 0.5) {
        const dx = drain.x - b.x;
        const dy = drain.y - b.y;
        const d = Math.hypot(dx, dy);
        if (d < 0.7) { b.s = 'lost'; if (b.mine) this.extra += LOST; this.say('lost', { ball: b }); if (!this.left && !this.load.length) this._home(); continue; }
        if (d < drain.r) { const s = 0.14 + 0.42 * (1 - d / drain.r) ** 1.5; vx += (dx / d) * s; vy += (dy / d) * s; }
      }
      if (!vx && !vy) continue;
      this._bounce(b, b.x + vx * dt, b.y + vy * dt);
    }
  }

  _bounce(b, x, y) {
    const w = this.world;
    const R = BALL;
    if (x < w.x0 + R) { x = w.x0 + R; b.vx = Math.abs(b.vx) * 0.45; }
    if (x > w.x1 - R) { x = w.x1 - R; b.vx = -Math.abs(b.vx) * 0.45; }
    if (y < R) { y = R; b.vy = Math.abs(b.vy) * 0.45; }
    if (y > w.l - R) { y = w.l - R; b.vy = -Math.abs(b.vy) * 0.45; }
    for (const t of w.things) {
      if (t.r) {
        const d = Math.hypot(x - t.x, y - t.y);
        if (d < t.r + R && d > 0) { const nx = (x - t.x) / d; const ny = (y - t.y) / d; x = t.x + nx * (t.r + R); y = t.y + ny * (t.r + R); const k = b.vx * nx + b.vy * ny; if (k < 0) { b.vx -= 1.45 * k * nx; b.vy -= 1.45 * k * ny; } }
        continue;
      }
      const c = w.solid(t);
      if (c.none || x <= c.x0 || x >= c.x1 || y <= c.y0 || y >= c.y1) continue;
      const outs = [['x0', x - c.x0], ['x1', c.x1 - x], ['y0', y - c.y0], ['y1', c.y1 - y]].filter(([k]) => !c.shut[k]).sort((a, q) => a[1] - q[1]);
      const k = outs[0]?.[0];
      if (k === 'x0') { x = c.x0; b.vx = -Math.abs(b.vx) * 0.45; } else if (k === 'x1') { x = c.x1; b.vx = Math.abs(b.vx) * 0.45; } else if (k === 'y0') { y = c.y0; b.vy = -Math.abs(b.vy) * 0.45; } else if (k === 'y1') { y = c.y1; b.vy = Math.abs(b.vy) * 0.45; }
    }
    x = clamp(x, w.x0 + R, w.x1 - R);
    y = clamp(y, R, w.l - R);
    b.x = x;
    b.y = y;
  }

  _dog(dt) {
    const g = this.dog;
    if (!g) return;
    const near = Math.hypot(g.x - this.p[0], g.y - this.p[1]) < 4;
    if (g.ball && near) {
      g.ball.s = 'out';
      g.ball.x = g.x;
      g.ball.y = g.y;
      this.say('drop', { ball: g.ball });
      g.ball = null;
      g.s = 'sit';
      g.wait = 5.5;
      g.path = [];
    }
    if (g.s === 'sit') {
      g.wait -= dt;
      if (g.wait > 0) return;
      const out = this.balls.filter((b) => b.s === 'out' && !this.world.cover(b.x, b.y) && this.world.free(b.x, b.y, 0.4));
      if (!out.length) { g.wait = 2; return; }
      const b = out[Math.floor(this.random() * out.length)];
      g.want = b;
      g.path = this.world.route([g.x, g.y], this.world.nudge(b.x, b.y, 0.6), 0.6) || [];
      g.s = 'go';
      return;
    }
    let go = (g.ball ? 10 : 12.5) * dt;
    while (go > 1e-6 && g.path.length) {
      const [qx, qy] = g.path[0];
      const d = Math.hypot(qx - g.x, qy - g.y);
      if (d < 1e-3) { g.path.shift(); continue; }
      const k = Math.min(1, go / d);
      if (Math.abs(qx - g.x) > 0.05) g.face = Math.sign(qx - g.x);
      g.x += (qx - g.x) * k;
      g.y += (qy - g.y) * k;
      go -= d * k;
      if (k === 1) g.path.shift();
    }
    if (g.path.length) return;
    if (g.s === 'go') {
      if (g.want?.s === 'out' && Math.hypot(g.want.x - g.x, g.want.y - g.y) < 1.6) {
        g.ball = g.want;
        g.ball.s = 'dog';
        this.say('dog', { ball: g.ball });
        for (let k = 0; k < 30; k += 1) {
          const to = [this.world.x0 + 2 + this.random() * (this.world.w - 4), 2 + this.random() * (this.world.l - 4)];
          if (Math.hypot(to[0] - g.x, to[1] - g.y) < 14 || !this.world.free(to[0], to[1], 0.8)) continue;
          g.path = this.world.route([g.x, g.y], to, 0.6) || [];
          if (g.path.length) break;
        }
        g.s = 'run';
      } else { g.s = 'sit'; g.wait = 0.6; }
    } else {
      if (g.ball) { g.ball.s = 'out'; g.ball.x = g.x; g.ball.y = g.y; this.say('leave', { ball: g.ball }); g.ball = null; }
      g.s = 'sit';
      g.wait = 2.4;
    }
  }

  tick(dt = DT) {
    if (this.over) return;
    this.t += dt;
    this._walk(dt);
    if (this.moving && !this.over) { this._blow(); this._roll(dt); this._dog(dt); if (this.path.length || !this.load.length) this._reach(); }
  }
}
export { clamp, away };
