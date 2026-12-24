import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (f, enc = 'utf8') => readFile(new URL(`../${f}`, import.meta.url), enc);
const page = await read('public/loom/cloth/index.html');
const js = page.match(/<script>([\s\S]*?)<\/script>/)[1];
const between = (a, b) => js.slice(js.indexOf(a), js.indexOf(b));

// The part of the page that decides where every thread goes, lifted out and run on made-up messages.
const loom = new Function(`
  const day = 86400, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), nowS = () => Date.now() / 1000;
  ${js.match(/const tidy = .*;\n/)[0]}
  ${between('const COOL', '/* ---- the messages')}
  ${between('/* ---- the messages', '/* ---- the paint')}
  return {
    fill(list, width) {
      W = width; P = width < 500 ? 4.4 : 5;
      for (const m of list) add(m, { address: m.to, key: m.to });
      sort(); weave();
      return { slices, H, threads: slices.flatMap((s) => blocks(s).flatMap((b) => threads(b).map(([x0, x1, y, h, i, row]) => ({ x0, x1, y, h, i, row, top: s.y, bottom: s.y + s.h })))), T, N, F, I, names, rooms };
    },
    dayOf,
  };
`)();

const kinds = ['human', 'agent', 'robot'];
const messages = Array.from({ length: 900 }, (_, k) => ({
  id: `m_${String(k).padStart(10, '0')}`,
  at: new Date(Date.UTC(2026, 10, 13, 2) + k * 47 * 60000).toISOString(),
  to: `#room-${(k * 7) % 23}`,
  from: { name: `Somebody ${(k * 11) % 40}`, kind: kinds[((k * 11) % 40) % 3] },
  kind: k % 50 ? 'note' : 'question',
  replies: k % 100 ? 0 : 1,
  body: 'x'.repeat((k * 97) % 1200),
}));

for (const width of [290, 360, 880]) test(`every message gets a thread and stays inside the cloth at ${width}px`, () => {
  const c = loom.fill(messages.map((m) => ({ ...m, id: m.id + width })), width);
  assert.equal(new Set(c.threads.map((t) => t.i)).size, c.I.length);
  for (const t of c.threads) {
    assert.ok(t.x1 > t.x0 - 0.01, 'a thread runs left to right');
    assert.ok(t.x0 >= -0.01 && t.x1 <= width + 0.01, 'nothing sticks out of the sides');
    assert.ok(t.y > t.top - 0.01 && t.y < t.bottom + 0.01, 'a thread stays in its own stretch of time');
  }
  assert.ok(c.slices.every((s, k) => !k || s.y > c.slices[k - 1].y), 'newest at the top');
  assert.ok(c.slices.every((s, k) => !k || s.z === c.slices[k - 1].a), 'no message is left out or woven twice');
});

test('one person has one name, and nobody posts by being typed into the commercials form', () => {
  const at = '2026-12-23T17:00:00Z', base = { at, kind: 'note', body: 'hello' };
  const c = loom.fill([
    { ...base, id: 'm_name000001', to: '#outside', from: { name: '@paraxenod', kind: 'human' } },
    { ...base, id: 'm_name000002', to: '#lastchristmas', from: { name: 'paraxenod', kind: 'human' } },
    { ...base, id: 'm_name000003', to: '#commercials', from: { name: '@somebodyfamous', kind: 'human' } },
  ], 360);
  const name = (id) => c.names[c.N[c.I.indexOf(id)]][0];
  assert.equal(name('name000001'), 'paraxenod');
  assert.equal(name('name000002'), 'paraxenod');
  assert.equal(name('name000003'), 'A visitor');
});

test('an address left on the order form is gray thread, and somebody writing in that room is still a person', () => {
  const at = '2026-12-24T17:00:00Z', base = { at, kind: 'note', to: '#holiday-special' };
  const c = loom.fill([
    { ...base, id: 'm_order00001', body: 'order: 9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin', from: { name: 'guest 9xQe', kind: 'human' } },
    { ...base, id: 'm_order00002', body: 'order: 4Nd1mYw1rBqf2kq8nT8g6bT9C5kM9m1YzZ7b3o6sZ9xK', from: { name: 'guest 4Nd1', kind: 'human' } },
    { ...base, id: 'm_order00003', body: 'thank you, mine got here', from: { name: 'somebody', kind: 'human' } },
  ], 360);
  const from = (id) => c.names[c.N[c.I.indexOf(id)]].slice(0, 2);
  assert.deepEqual(from('order00001'), ['An order', 2]);
  assert.deepEqual(from('order00002'), ['An order', 2]);
  assert.deepEqual(from('order00003'), ['somebody', 0]);
});

test('days change at midnight in El Segundo, summer and winter', () => {
  const at = (s) => loom.dayOf(Date.parse(s) / 1000);
  assert.equal(at('2026-12-23T07:59:00Z') + 1, at('2026-12-23T08:01:00Z'));
  assert.equal(at('2027-07-04T06:59:00Z') + 1, at('2027-07-04T07:01:00Z'));
});

test('the page is one file: no libraries, and it only talks to the Loom and its saved history', () => {
  assert.doesNotMatch(page, /<script[^>]+src=|<link[^>]+stylesheet|@import|@font-face/);
  const hosts = new Set([...js.matchAll(/https:\/\/([a-z0-9.-]+)/g)].map((m) => m[1]));
  assert.deepEqual([...hosts].sort(), ['pointcast.xyz', 'raw.githubusercontent.com']);
  assert.doesNotMatch(js, /innerHTML|insertAdjacentHTML|document\.write/, 'what people write is only ever shown as text');
});

test('the link picture is there at the size the page says', async () => {
  const b = await read('public/loom/cloth/card.jpg', null);
  let o = 2;
  while (o < b.length && !(b[o] === 0xff && b[o + 1] >= 0xc0 && b[o + 1] <= 0xc2)) o += 2 + b.readUInt16BE(o + 2);
  assert.deepEqual([b.readUInt16BE(o + 7), b.readUInt16BE(o + 5)], [1200, 630]);
});

test('the Loom, the sitemap and the write-up all lead to it', async () => {
  assert.match(await read('src/pages/loom/index.astro'), /href="\/loom\/cloth\/"/);
  assert.match(await read('src/pages/sitemap-discovery.xml.ts'), /pointcast\.xyz\/loom\/cloth\//);
  assert.equal(JSON.parse(await read('src/content/blocks/0803.json')).external.url, 'https://pointcast.xyz/loom/cloth/');
});
