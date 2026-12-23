import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (f) => readFile(new URL(`../public/feast/${f}`, import.meta.url), 'utf8');
const seats = JSON.parse(await read('seats.json'));
const water = JSON.parse(await read('water.json'));
const page = await read('index.html');

test('ten to a table, and six empty stools at the last one', () => {
  assert.equal(seats.tables.length, 110);
  assert.equal(seats.guests.length, 1094);
  assert.equal(seats.tables.length * 10 - seats.guests.length, 6);
});

test('everybody is on the river exactly once, in the order they arrived', () => {
  const all = [...seats.guests, ...water];
  assert.equal(new Set(all.map((p) => p[0])).size, 11291);
  assert.deepEqual(all.map((p) => p[1]).sort((a, b) => a - b), Array.from({ length: 11291 }, (_, i) => i + 1));
  assert.ok(seats.guests.every((p, i) => !i || p[1] > seats.guests[i - 1][1]));
  const byOrder = all.toSorted((a, b) => a[1] - b[1]);
  assert.ok(byOrder.every((p, i) => !i || p[3] >= byOrder[i - 1][3]));
});

test('every guest sits at the edge of the right table', () => {
  seats.guests.forEach((p, i) => {
    const [x, y] = seats.tables[Math.floor(i / 10)];
    assert.ok(Math.abs(Math.hypot(p[5] - x, p[6] - y) - 109) < 3, `guest ${i}`);
  });
});

test('our own wallets are not in the picture', () => {
  const all = new Set([...seats.guests, ...water].map((p) => p[0]));
  assert.equal(seats.ours.length, 7);
  assert.ok(seats.ours.every((a) => !all.has(a)));
});

test('the page keeps other people\'s titles as text, never as markup', () => {
  assert.ok(!/innerHTML|insertAdjacentHTML|document\.write/.test(page));
  assert.ok(seats.guests.every((p) => p[7] === null || (typeof p[7] === 'string' && p[7].trim())));
});
