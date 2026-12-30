import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import * as ONE from '../public/third-shot/flight.js';
import * as F from '../public/third-shot/2/flight.js';
import * as P from '../public/third-shot/2/point.js';

const straight = (spot, step, px, wind) => {
  const g = P.pullToShot({ peak: px, release: px, across: 0, step });
  return F.simulateShot({ start: spot, ...g, aimDeg: F.camYawDegFor(spot), wind });
};

test('on a still day the ball flies exactly as it does in the first one', () => {
  let seed = 11;
  const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  ONE.dailyTen('2026-12-30').forEach((b) => {
    for (let k = 0; k < 40; k += 1) {
      const peak = 12 + rnd() * 110;
      const g = ONE.gestureToLaunch({ peakDrawPx: peak, releaseDrawPx: peak - rnd() * 20, releaseOffsetX: (rnd() - 0.5) * 120 });
      if (g.cancelled) continue;
      const shot = { start: b, vh: g.vh, vz: g.vz, spin: g.spin, aimDeg: g.aimDeg + ONE.camYawDegFor(b) };
      const [a, c] = [ONE.simulateShot(shot), F.simulateShot(shot)];
      assert.equal(a.result, c.result);
      assert.deepEqual(a.bounce && [a.bounce.x, a.bounce.y], c.bounce && [c.bounce.x, c.bounce.y]);
    }
  });
});

test('all fifteen shots can be landed by pulling straight back, every day until May', () => {
  let least = [Infinity, ''];
  for (let day = P.EPOCH; day < P.EPOCH + 130; day += 1) {
    P.dailyFive(day).forEach((point) => point.spots.forEach((spot, step) => {
      let room = 0;
      for (let px = 12; px <= 120; px += 1) if (straight(spot, step, px, point.wind).result === 'good') room += 1;
      if (room < least[0]) least = [room, `day ${day}, point ${point.index + 1}, shot ${step + 1}`];
    }));
  }
  assert.ok(least[0] >= 18, `only ${least[0]} pixels of room on ${least[1]}`);
});

test('everybody gets the same five, and tomorrow they’re different', () => {
  assert.deepEqual(P.dailyFive('2027-01-01'), P.dailyFive('2027-01-01'));
  assert.notDeepEqual(P.dailyFive('2027-01-01'), P.dailyFive('2027-01-02'));
  for (let day = P.EPOCH; day < P.EPOCH + 8; day += 1) {
    const five = P.dailyFive(day);
    assert.equal(five.length, P.POINTS);
    assert.deepEqual(five.map((p) => Boolean(p.wind)), [false, false, true, true, true]);
    assert.equal(new Set(five.slice(2).map((p) => p.wind.key)).size, 1);
    five.forEach((p) => {
      assert.equal(p.spots.length, P.STEPS);
      p.spots.forEach((s, i) => assert.ok(Math.abs(s.y) <= F.COURT_HALF_W + 0.4 && (!i || s.x > p.spots[i - 1].x), 'you only ever walk forward'));
    });
  }
});

test('the wind pushes the way the sign says', () => {
  const spot = { x: -6, y: 0, z: 0.75 };
  const land = (wind) => straight(spot, 0, 62, wind).bounce;
  const still = land(null);
  for (const w of P.WINDS) {
    const b = land({ x: w.x, y: w.y });
    if (w.key === 'left') assert.ok(b.y < still.y - 0.05, 'from the left, it goes right');
    if (w.key === 'right') assert.ok(b.y > still.y + 0.05, 'from the right, it goes left');
    if (w.key === 'face') assert.ok(b.x < still.x - 0.05);
    if (w.key === 'back') assert.ok(b.x > still.x + 0.05);
  }
});

test('every miss gets a word and something you can use', () => {
  const seen = new Set();
  P.dailyFive('2027-01-03').forEach((point) => point.spots.forEach((spot, step) => {
    for (let px = 12; px <= 124; px += 2) {
      for (const across of [-60, 0, 60]) {
        const g = P.pullToShot({ peak: px, release: px, across, step });
        if (g.cancelled) continue;
        const flight = F.simulateShot({ start: spot, vh: g.vh, vz: g.vz, spin: g.spin, aimDeg: g.aimDeg + F.camYawDegFor(spot), wind: point.wind });
        const v = P.verdict(flight, spot, step);
        seen.add(flight.result);
        assert.equal(v.good, flight.result === 'good');
        assert.ok(v.word && v.sub && !/undefined|NaN/.test(v.word + v.sub), JSON.stringify([flight.result, v]));
      }
    }
  }));
  for (const r of ['good', 'net', 'long', 'putaway', 'wide']) assert.ok(seen.has(r), r);
});

test('the last line never repeats the score, whatever happened', () => {
  const ways = [[], ['good'], ['good', 'good'], ['good', 'good', 'good']];
  const points = ways.flatMap((got) => (got.length === 3 ? [got] : ['net', 'long', 'putaway', 'wide', 'short'].map((miss) => [...got, miss])))
    .map((p) => p.map((result) => ({ good: result === 'good', result })));
  for (let k = 0; k < 4000; k += 1) {
    const day = Array.from({ length: P.POINTS }, (_, i) => points[(k * (i * 7 + 3) + i * 5) % points.length]);
    const line = P.closing(day);
    assert.ok(line && !/\d|undefined/.test(line), line);
    assert.deepEqual(P.unpack(`#${P.pack(day)}`), day.map((p) => p.filter((s) => s.good).length));
  }
  for (const bad of ['', '#', '#12', '#99999', '#12345', '#303030', null]) assert.equal(P.unpack(bad), null);
});

test('everything the page asks for is there', () => {
  const dir = new URL('../public/third-shot/2/', import.meta.url);
  const page = readFileSync(new URL('index.html', dir), 'utf8');
  const asked = [...page.matchAll(/(?:src|href)="(\.[^"#]+)"/g)].map((m) => m[1]);
  for (const file of ['game.js', 'point.js', 'walk.js', 'flight.js']) {
    asked.push(...[...readFileSync(new URL(file, dir), 'utf8').matchAll(/from '(\.[^']+)'/g)].map((m) => m[1]));
  }
  assert.ok(asked.length > 8);
  for (const a of asked) assert.ok(existsSync(new URL(a, dir)), a);
  const worker = readFileSync(new URL('../sw.js', dir), 'utf8');
  for (const [, a] of worker.matchAll(/'(\.\/[^']+)'/g)) assert.ok(existsSync(new URL(`../${a}`, dir)), a);
});
