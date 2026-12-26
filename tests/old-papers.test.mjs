import test from 'node:test';
import assert from 'node:assert/strict';
import { order, orderCost, counter, sample, t95, numbers } from '../public/old-papers/math.mjs';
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
