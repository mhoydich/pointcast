import test from 'node:test';
import assert from 'node:assert/strict';
import { order, orderCost, counter, sample, t95, numbers, share } from '../public/old-papers/math.mjs';
const near = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} is not near ${b}`);
test('order size is the lowest point, and half of it costs 25% more', () => {
  const r = order(2400, 45, 6, .25); near(r.q, 379.473, .001);
  const c = q => orderCost(q, 2400, 45, r.h); assert.ok(c(r.q) < c(r.q * .99) && c(r.q) < c(r.q * 1.01)); near(c(r.q / 2) / c(r.q), 1.25, 1e-9);
});
test('queue matches the ITU handbook table for 4 devices and 3 erlangs', () => {
  const r = counter(4, 60, 3); near(r.chance, .509, .001); near(r.wait * 1, 1.528, .001); // 1 arrival a minute, so wait in minutes = mean queue length
  assert.equal(counter(2, 40, 3).wait, Infinity); near(counter(1, 30, 1).wait, 1, 1e-9);
});
test('t values match the printed tables', () => { for (const [d, t] of [[1, 12.706], [2, 4.303], [9, 2.262], [30, 2.042], [120, 1.98]]) near(t95(d), t, .001); });
test("Student's own ten numbers", () => { const r = sample([1.2, 2.4, 1.3, 1.3, 0, 1, 1.8, .8, 4.6, 1.4]); near(r.mean, 1.58, 1e-9); near(r.lo, .7, .01); near(r.hi, 2.46, .01); });
test('reading pasted numbers', () => { assert.deepEqual(numbers('1, −2;3.5\n$4 5% cat').good, [1, -2, 3.5, 4, 5]); assert.deepEqual(numbers('1 cat').bad, ['cat']); });
test('commas inside big numbers', () => {
  assert.deepEqual(numbers('1,200 1,350').good, [1200, 1350]); assert.deepEqual(numbers('$12,500\n900').good, [12500, 900]);
  assert.deepEqual(numbers('1,2,3').good, [1, 2, 3]); assert.deepEqual(numbers('100,200,300').good, [100, 200, 300]); assert.deepEqual(numbers('1,200, 1,350').good, [1200, 1350]); assert.deepEqual(numbers('4 1,2,3').good, [4, 1, 2, 3]);
});
test('customer shares', () => {
  const r = share([10, 60, 30]); near(r.top(1), .6, 1e-9); near(r.top(2), .9, 1e-9); assert.equal(r.half, 1); near(r.curve[1][1], .1, 1e-9);
  const e = share([5, 5, 5, 5]); e.curve.forEach(([a, b]) => near(a, b, 1e-9)); assert.equal(e.half, 2);
});
