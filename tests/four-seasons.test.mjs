import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (f, enc) => readFile(new URL(`../public/${f}`, import.meta.url), enc);
const page = await read('four-seasons/index.html', 'utf8');
const seats = JSON.parse(await read('feast/seats.json', 'utf8'));
const raw = await read('four-seasons/people.bin');
const b = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
const counts = [...new Uint32Array(b, 0, 4)];
let o = 16;
const [spring, summer, autumn, winter] = counts.map((n) => {
  const col = (k) => new Uint16Array(b, o + k * n * 2, n);
  const d = { n, x: col(0), y: col(1), day: col(2), more: col(3), key: [] };
  const keys = Buffer.from(b, o + n * 8, n * 5);
  for (let i = 0; i < n; i++) d.key.push(keys.toString('hex', i * 5, i * 5 + 5));
  o += n * 16;
  return d;
});
const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const key = (a) => [...a].reduce((n, c) => n * 58n + BigInt(ALPHABET.indexOf(c)), 0n).toString(16).padStart(54, '0').slice(6, 16);
const BURN = 'tz1burnburnburnburnburnburnburjAYjjX';

test('the file holds everybody and nothing else', () => {
  assert.deepEqual(counts, [5265, 11291, 57326, 1763]);
  assert.equal(o, b.byteLength);
});

test('nobody is in a picture twice, and everybody is on the paper, in the order they came', () => {
  for (const d of [spring, summer, autumn, winter]) {
    assert.equal(new Set(d.key).size, d.n);
    assert.ok(d.x.every((v) => v < 4800) && d.y.every((v) => v < 6000));
    assert.ok(d.day.every((v, i) => !i || v >= d.day[i - 1]));
  }
});

test('71,917 people and the burn address, and the fifteen on the page are the ones in all four', () => {
  const all = [spring, summer, autumn, winter];
  assert.equal(new Set(all.flatMap((d) => d.key)).size, 71917 + 1);
  assert.equal(winter.key.indexOf(key(BURN)) + 1, 1237);
  const sets = all.map((d) => new Set(d.key));
  const four = [...sets[0]].filter((k) => sets.every((s) => s.has(k)));
  const fifteen = JSON.parse(page.match(/const FIFTEEN = (\[[\s\S]*?\]);\n/)[1]);
  assert.equal(fifteen.length, 15);
  assert.deepEqual(fifteen.map(([a]) => key(a)).sort(), four.sort());
});

test('ninety-nine first pieces the day after hic et nunc went dark', () => {
  assert.equal(new Date(Date.UTC(2021, 2, 1 + 256)).toISOString().slice(0, 10), '2021-11-12');
  assert.equal(autumn.day.filter((d) => d === 256).length, 99);
});

test('summer has the same seats as the feast page', () => {
  const at = new Map(summer.key.map((k, i) => [k, i]));
  seats.guests.forEach((g, i) => {
    const j = at.get(key(g[0]));
    assert.equal(j + 1, g[1]);
    assert.equal(summer.more[j], (Math.floor(i / 10) + 1) * 16 + (i % 10) + 1);
    assert.ok(Math.abs(summer.x[j] - g[5]) <= 1 && Math.abs(summer.y[j] - g[6]) <= 1);
  });
  assert.equal(summer.more.filter((m) => m).length, seats.guests.length);
});

test('names and words go in as text, never as markup', () => {
  assert.ok(!/innerHTML|insertAdjacentHTML|document\.write/.test(page));
});
