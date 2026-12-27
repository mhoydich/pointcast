import test from 'node:test';
import assert from 'node:assert/strict';
import * as F from '../public/third-shot/flight.js';
import { checkFraming } from './third-shot-framing.mjs';

test('its own checks pass', () => {
  const { ok, rows } = F.check();
  assert.ok(ok, rows.filter((r) => !r.pass).map((r) => r.msg).join('\n'));
});

// A second version of the flight and the rules, written from the plan without looking at the first one.
// Midpoint steps, 12,000 a second, instead of Runge-Kutta at 240.
function secondOpinion(p, vh, vz, aim, spin) {
  const R = 0.037084;
  const a = (aim * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  let [x, y, z, vx, vy, w] = [p.x, p.y, p.z, vh * ux, vh * uy, vz];
  const ox = -spin * uy;
  const oy = spin * ux;
  const h = 1 / 12000;
  const acc = (vx, vy, w) => {
    const s = Math.sqrt(vx * vx + vy * vy + w * w);
    return [-0.055 * s * vx + 0.0022 * oy * w, -0.055 * s * vy - 0.0022 * ox * w, -9.81 - 0.055 * s * w + 0.0022 * (ox * vy - oy * vx)];
  };
  let near = 1e9; // how close it came to being called something else, in meters
  for (let i = 0; i < 60000; i += 1) {
    const A = acc(vx, vy, w);
    const [mx, my, mw] = [vx + (A[0] * h) / 2, vy + (A[1] * h) / 2, w + (A[2] * h) / 2];
    const B = acc(mx, my, mw);
    const [nx, ny, nz] = [x + mx * h, y + my * h, z + mw * h];
    const at = (f) => [y + (ny - y) * f, z + (nz - z) * f];
    if (z > R && nz <= R) {
      const f = (z - R) / (z - nz);
      const bx = x + (nx - x) * f;
      const by = y + (ny - y) * f;
      if (bx < 0) return { r: 'short', near: -bx };
      if (Math.abs(by) > 3.048) return { r: 'wide', near: Math.min(near, Math.abs(by) - 3.048) };
      return { r: bx <= 2.1336 ? 'good' : 'long', near: Math.min(near, 3.048 - Math.abs(by), Math.abs(bx - 2.1336)) };
    }
    if (x < 0 && nx >= 0) {
      const [cy, cz] = at(-x / (nx - x));
      const tape = 0.8636 + 0.0508 * (cy / 3.048) ** 2;
      if (cz - R <= tape && Math.abs(cy) <= 3.3528) return { r: 'net', near: tape - (cz - R) };
      near = Math.min(near, Math.abs(cz - R - tape));
      if (Math.abs(cy) > 3.048) return { r: 'wide', near: Math.min(near, Math.abs(cy) - 3.048) };
      near = Math.min(near, 3.048 - Math.abs(cy));
    }
    if (x < 1.25 && nx >= 1.25) {
      const [, cz] = at((1.25 - x) / (nx - x));
      if (cz >= 0.95 && cz <= 2.5) return { r: 'putaway', near: Math.min(near, cz - 0.95, 2.5 - cz) };
      near = Math.min(near, Math.abs(cz - 0.95), Math.abs(cz - 2.5));
    }
    [x, y, z] = [nx, ny, nz];
    [vx, vy, w] = [vx + B[0] * h, vy + B[1] * h, w + B[2] * h];
  }
  return { r: '?', near };
}

test('a second version of the flight agrees on 600 shots', () => {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let day = 0; day < 6; day += 1) {
    F.dailyTen(20814 + day).forEach((b) => {
      for (let k = 0; k < 10; k += 1) {
        const peak = 12 + rnd() * 110;
        const g = F.gestureToLaunch({ peakDrawPx: peak, releaseDrawPx: peak - (rnd() < 0.5 ? 0 : rnd() * 30), releaseOffsetX: (rnd() - 0.5) * 160 });
        if (g.cancelled) continue;
        const aimDeg = g.aimDeg + F.camYawDegFor(b);
        const mine = secondOpinion(b, g.vh, g.vz, aimDeg, g.spin);
        if (mine.near < 0.002) continue; // too close to call
        assert.equal(F.simulateShot({ start: b, ...g, aimDeg }).result, mine.r, JSON.stringify({ b, g }));
      }
    });
  }
});

test('every one of the ten can be dropped by pulling straight back', () => {
  F.dailyTen('2026-12-27').forEach((b) => {
    let room = 0;
    for (let d = 12; d <= 120; d += 0.5) {
      const g = F.gestureToLaunch({ peakDrawPx: d, releaseDrawPx: d, releaseOffsetX: 0 });
      if (F.simulateShot({ start: b, ...g, aimDeg: F.camYawDegFor(b) }).result === 'good') room += 0.5;
    }
    assert.ok(room >= 15, `ball ${b.number} has ${room} pixels of room`);
  });
});

test('the ball, the paddle and the far kitchen are on the screen for all ten', () => {
  const { fails } = checkFraming();
  assert.deepEqual(fails, []);
});
