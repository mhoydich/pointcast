import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PLACES, TOOLS, EPOCH, placeOfDay } from '../public/pickup/places.js';
import { World, scatter, away, rng } from '../public/pickup/world.js';
import { Round, DT, STEP, THEIRS, LOST } from '../public/pickup/sim.js';
import { pickle } from '../public/pickup/pickle.js';
import { PARS } from '../public/pickup/pars.js';
import { FLAGS, ending, shareText, readLink, writeSetup } from '../public/pickup/words.js';

const dir = new URL('../public/pickup/', import.meta.url);
const days = JSON.parse(readFileSync(new URL('days.json', dir), 'utf8'));
const still = (p) => !p.dog && !p.wind && !p.drain;
const run = (R, stop = () => !R.path.length, limit = 60 * 60) => { const said = []; for (let i = 0; i < limit && !R.over && !stop(); i += 1) { R.tick(DT); said.push(...R.take()); } return said; };

test('every ball on every court can be got, by something you’re given', () => {
  for (const p of [...PLACES, ...Array.from({ length: 21 }, (_, i) => placeOfDay(EPOCH + i))]) {
    const w = new World(p);
    const balls = scatter(p, w);
    assert.equal(balls.length, p.n + (p.orange || 0), p.id);
    assert.equal(balls.filter((b) => b.mine).length, p.n);
    for (const b of balls) {
      assert.ok(w.edge(b.x, b.y) >= 0.3, 'inside the fence');
      assert.ok(p.tools.some((t) => !w.cant(t, b.x, b.y) && w.stand(t, b.x, b.y)), `${p.id}: a ball at ${b.x}, ${b.y}`);
    }
  }
});

test('everybody gets the same basket, and tomorrow’s is different', () => {
  assert.deepEqual(scatter(placeOfDay(EPOCH + 3)), scatter(placeOfDay(EPOCH + 3)));
  assert.notDeepEqual(scatter(placeOfDay(EPOCH + 3)), scatter(placeOfDay(EPOCH + 4)));
});

test('he never walks through anything', () => {
  const r = rng(4);
  for (const p of PLACES) {
    const w = new World(p);
    for (const body of [0.8, 1.2, 2.2]) for (let k = 0; k < 25; k += 1) {
      const pick = () => w.nudge(w.x0 + r() * p.w, r() * p.l, body);
      const [a, b] = [pick(), pick()];
      const way = w.route(a, b, body);
      if (!way) continue;
      let at = a;
      for (const q of way) {
        const n = Math.ceil(Math.hypot(q[0] - at[0], q[1] - at[1]) / 0.2) || 1;
        for (let i = 0; i <= n; i += 1) { const x = at[0] + ((q[0] - at[0]) * i) / n; const y = at[1] + ((q[1] - at[1]) * i) / n; for (const t of p.things) assert.ok(away(t, x, y) > 0.55, `${p.id}: through the ${t.k}`); }
        at = q;
      }
    }
  }
});

test('the scoopers do what it says on them', () => {
  const p = { ...PLACES.find((q) => q.id === 'whole'), tools: ['hands', 'tube', 'roller', 'mower'] };
  const bench = p.things.find((t) => t.k === 'bench');
  const fence = { x: 0, y: 0.6, mine: true };
  const open = { x: 0, y: 12, mine: true };
  const under = { x: bench.x, y: bench.y - bench.h / 2 + 0.6, mine: true };
  const gets = (tool, b) => { const R = new Round(p, { balls: [b, { x: 10, y: 45, mine: true }], tool }); R.draw(b.x, b.y); run(R); return R.balls[0].s === 'held'; };
  assert.deepEqual(['hands', 'tube', 'roller', 'mower'].map((t) => gets(t, open)), [true, true, true, true]);
  assert.deepEqual(['hands', 'tube', 'roller', 'mower'].map((t) => gets(t, fence)), [true, true, false, false]);
  assert.deepEqual(['hands', 'tube', 'roller', 'mower'].map((t) => gets(t, under)), [false, true, false, false]);
  const beach = new World(PLACES.find((q) => q.id === 'beach'));
  assert.equal(beach.cant('roller', 0, 12), 'sand');
  assert.equal(beach.cant('tube', 0, 12), null);
});

test('it holds what it holds, and a step’s a step', () => {
  const p = PLACES.find((q) => q.id === 'park');
  const balls = Array.from({ length: 6 }, (_, i) => ({ x: -4 + i * 1.6, y: 14, mine: true }));
  const R = new Round(p, { balls });
  const from = [...R.p];
  R.draw(-5, 14);
  R.draw(6, 14);
  const said = run(R);
  assert.equal(R.load.length, TOOLS.hands.holds);
  assert.ok(said.some((e) => e.kind === 'cant' && e.why === 'full'));
  let feet = 0;
  let at = from;
  for (const q of [...R.trail.slice(1), R.p]) { feet += Math.hypot(q[0] - at[0], q[1] - at[1]); at = q; }
  assert.ok(Math.abs(feet - R.feet) < 0.6, `${feet} and ${R.feet}`);
  assert.equal(R.steps, Math.ceil(R.feet / STEP - 1e-6));
  R.draw(...p.basket);
  run(R, () => !R.load.length);
  assert.equal(R.left, 2);
  R.draw(4, 14);
  run(R);
  R.draw(...p.basket);
  run(R, () => R.over);
  assert.ok(R.over);
});

test('the neighbors’ balls cost ten, and the drain costs thirty', () => {
  const p = PLACES.find((q) => q.id === 'neighbors');
  const R = new Round(p, { balls: [{ x: -4, y: 20, mine: false }, { x: 0, y: 20, mine: true }], tool: 'tube' });
  R.draw(-4, 20);
  R.draw(0, 20);
  run(R);
  assert.equal(R.steps, Math.ceil(R.feet / STEP) + THEIRS);
  const roof = PLACES.find((q) => q.id === 'roof');
  const D = new Round(roof, { balls: [{ x: roof.drain.x + 1, y: roof.drain.y, mine: true }, { x: -8, y: 30, mine: true }], tool: 'tube' });
  for (let i = 0; i < 60 * 12; i += 1) D.tick(DT);
  assert.equal(D.balls[0].s, 'lost');
  assert.equal(D.extra, LOST);
  assert.equal(D.left, 1);
});

test('the dog takes them, and gives them back when you walk up to him', () => {
  const R = new Round(PLACES.find((q) => q.id === 'dog'));
  let took = false;
  for (let i = 0; i < 60 * 40 && !took; i += 1) { R.tick(DT); took = R.take().some((e) => e.kind === 'dog'); }
  assert.ok(took);
  R.p = [R.dog.x, R.dog.y + 1];
  R.tick(DT);
  assert.ok(R.take().some((e) => e.kind === 'drop'));
  assert.ok(R.balls.every((b) => b.s === 'out' || b.s === 'held'));
});

test('the leaf blower moves them, and nothing gets out', () => {
  const p = PLACES.find((q) => q.id === 'lot');
  const R = new Round(p, { tool: 'blower' });
  const was = R.balls.map((b) => [b.x, b.y]);
  for (const q of [[0, 14], [8, 24], [-8, 40], [10, 48], [-13, 30], [0, 6]]) { R.draw(...q); run(R); }
  assert.ok(R.balls.filter((b, i) => Math.hypot(b.x - was[i][0], b.y - was[i][1]) > 1).length > 8);
  assert.ok(R.balls.every((b) => R.world.edge(b.x, b.y) > 0.3 && b.s === 'out'));
  assert.equal(R.load.length, 0);
});

test('no ball ever ends up where nobody can reach it, whatever blows it there', () => {
  const r = rng(77);
  for (const base of PLACES) for (const more of ['', 'wd']) {
    const p = { ...base, half: false, tools: ['tube', 'blower'] };
    for (const f of more) FLAGS[f].put(p);
    const R = new Round(p, { tool: 'blower' });
    for (let i = 0; i < 24; i += 1) { R.draw(R.world.x0 + r() * p.w, r() * p.l); run(R, () => !R.path.length, 500); }
    run(R, () => false, 240);
    for (const b of R.balls) if (b.s === 'out') assert.ok(!R.world.cant('tube', b.x, b.y) && R.world.stand('tube', b.x, b.y), `${p.id}${more}: ${b.x.toFixed(2)}, ${b.y.toFixed(2)}`);
  }
});

test('the pickle’s numbers are real: he can still do it in about that', () => {
  for (const p of PLACES) { const r = PARS[p.id]; assert.ok(r && r.best <= r.steps && r.steps <= r.best * 1.25 && r.trail.length > 4, p.id); }
  for (const p of PLACES.filter((q) => still(q) && ['park', 'whole', 'night'].includes(q.id))) {
    const g = pickle(p, { turns: 2500 });
    assert.ok(g.over, p.id);
    assert.ok(g.steps <= PARS[p.id].best * 1.12 && g.steps >= PARS[p.id].best * 0.97, `${p.id}: ${g.steps}, and it says ${PARS[p.id].best}`);
  }
  const all = Object.keys(days).map(Number);
  assert.ok(all.length >= 60);
  assert.equal(Math.min(...all), EPOCH);
  assert.equal(Math.max(...all) - EPOCH + 1, all.length, 'no days missing');
  for (const d of [EPOCH + 1, EPOCH + 40]) { const g = pickle(placeOfDay(d), { turns: 2500 }); assert.ok(g.over && Math.abs(g.steps / days[d][1] - 1) < 0.13, `${d}: ${g.steps} and ${days[d]?.slice(0, 2)}`); }
});

test('links open what they say, and nonsense opens today', () => {
  const link = writeSetup({ place: 'gym', n: 60, more: ['w', 'd'], tools: ['tube', 'mower'], seed: 4242 });
  const l = readLink(link);
  assert.equal(l.kind, 'setup');
  assert.equal(l.place.n, 60);
  assert.deepEqual(l.place.tools, ['tube', 'mower']);
  assert.ok(l.place.wind && l.place.dog && !l.place.drain);
  assert.equal(scatter(l.place).length, 60);
  const text = shareText({ place: l.place, day: '2027-01-02', steps: 200, par: 180, number: 31305 });
  assert.equal(readLink(new URL(text.split('\n').pop()).hash).steps, 200);
  assert.deepEqual(readLink('#31303-118'), { kind: 'day', day: 31303, steps: 118 });
  assert.deepEqual(readLink('#gym-132'), { kind: 'place', id: 'gym', steps: 132 });
  for (const bad of ['', '#', '#nowhere', '#gym-', '#my.gym.60.zz.t.1', '#my.gym.60.-.m.1', '#31303-99999', '#<b>', null]) assert.equal(readLink(bad), null, String(bad));
  for (const f of Object.keys(FLAGS)) for (const p of PLACES.filter((q) => !q.half)) { const s = readLink(writeSetup({ place: p.id, n: 30, more: [f], tools: ['tube'], seed: 9 })).place; assert.equal(scatter(s).filter((b) => b.mine).length, 30, `${p.id} with ${f}`); }
});

test('it always has something to say, and never says undefined', () => {
  for (const steps of [90, 100, 104, 110, 118, 130, 170, 400]) for (const o of [{}, { par: 110, best: 100 }, { par: 110 }, { dare: 110 }, { par: 110, best: 100, theirs: 3 }, { par: 110, best: 100, lost: 1 }]) assert.match(ending({ steps, ...o }), /^[A-Z0-9](?!.*undefined).+[.]$/);
  for (const p of PLACES) assert.ok(p.line && p.short && p.name && p.tools.every((t) => TOOLS[t].says));
});

test('everything the page asks for is there', () => {
  const page = readFileSync(new URL('index.html', dir), 'utf8');
  const asked = [...page.matchAll(/(?:src|href)="(\.[^"#]+)"/g)].map((m) => m[1]);
  for (const file of ['game.js', 'scene.js', 'sim.js', 'world.js', 'pickle.js', 'sound.js', 'words.js', 'worker.js']) { const s = readFileSync(new URL(file, dir), 'utf8'); asked.push(...[...s.matchAll(/(?:from|URL\()\s*'(\.[^']+)'/g)].map((m) => m[1])); }
  asked.push(...[...readFileSync(new URL('style.css', dir), 'utf8').matchAll(/url\((\.[^)]+)\)/g)].map((m) => m[1]), './og.jpg');
  assert.ok(asked.length > 25);
  for (const a of asked) assert.ok(existsSync(new URL(a, dir)), a);
});
