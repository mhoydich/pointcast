import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequest } from '../functions/api/spotted.ts';
import * as store from '../functions/_lib/spotted-store.mjs';
import { HIDDEN_URL, LATEST, SHEETS_A_DAY, SPOTS_A_DAY, readSpot } from '../functions/_lib/spotted.mjs';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) {
    const db = this;
    return {
      args: [],
      bind(...args) { this.args = args; return this; },
      now() { return db.sqlite.prepare(sql).all(...this.args); },
      async first() { return this.now()[0] ?? null; },
      async all() { return { results: this.now() }; },
      async run() { this.now(); return { success: true }; },
    };
  }
  async batch(list) { return list.map((s) => ({ results: s.now() })); }
}

function world(t) {
  const w = { db: new D1(), clock: Date.parse('2026-12-25T21:00:00Z'), hidden: [] };
  t.mock.method(store.io, 'now', () => w.clock);
  t.mock.method(store.io, 'fetch', async (url) => { assert.equal(String(url), HIDDEN_URL); return new Response(JSON.stringify({ hidden: w.hidden })); });
  store.forgetHidden();
  w.get = async (q = '') => { const r = await onRequest({ request: new Request(`https://pointcast.xyz/api/spotted${q}`), env: { AUTH_DB: w.db } }); return { status: r.status, ...await r.json() }; };
  w.post = async (body, ip = '1.1.1.1') => { const r = await onRequest({ request: new Request('https://pointcast.xyz/api/spotted', { method: 'POST', headers: { 'content-type': 'application/json', 'CF-Connecting-IP': ip }, body: JSON.stringify(body) }), env: { AUTH_DB: w.db } }); return { status: r.status, ...await r.json() }; };
  return w;
}

test('a sheet gets the next number, and somebody can say where they saw it', async (t) => {
  const w = world(t);
  assert.deepEqual(await w.get(), { status: 200, ok: true, printed: 0, spotted: 0, latest: [] });
  assert.deepEqual(await w.post({ do: 'print', kind: 'poster' }), { status: 201, ok: true, n: 1 });
  assert.equal((await w.post({ do: 'print', kind: 'tabs' })).n, 2);
  assert.equal((await w.post({ do: 'spot', n: 2, place: 'a cafe in lisbon', name: 'ann' }, '2.2.2.2')).status, 201);
  const at = w.clock / 1000;
  assert.deepEqual((await w.get()).latest, [[1, 2, at, 'a cafe in lisbon', 'ann']]);
  assert.deepEqual(await w.get('?n=2'), { status: 200, ok: true, n: 2, kind: 'tabs', printed: at, latest: [[1, 2, at, 'a cafe in lisbon', 'ann']] });
  assert.deepEqual((await w.get('?n=1')).latest, []);
});

test("a number nobody printed isn't one of ours", async (t) => {
  const w = world(t);
  assert.equal((await w.get('?n=5')).why, 'sheet');
  assert.equal((await w.post({ do: 'spot', n: 5, place: 'lima' })).why, 'sheet');
  for (const n of ['0', '-1', '1e3', 'x', '']) assert.equal((await w.get(`?n=${n}`)).why, 'number');
});

test("a town's plenty: nothing exact, no links, nothing unkind", () => {
  for (const place of ['el segundo', '東京の本屋', 'gate 12, on a pillar', 'the 7 train']) assert.equal(readSpot({ place }).ok, true, place);
  for (const place of ['123 main street', 'zip 90245', '33.91, -118.41', 'call 555 0134 556']) assert.equal(readSpot({ place }).why, 'exact', place);
  for (const place of ['', '   ', '...', 'x'.repeat(41), 7, null]) assert.equal(readSpot({ place }).why, 'place');
  assert.equal(readSpot({ place: 'see https://x.example' }).ok, false);
  assert.equal(readSpot({ place: 'lima', name: 'x'.repeat(25) }).why, 'name');
  assert.deepEqual(readSpot({ place: ' lima ' }), { ok: true, place: 'lima', name: '' });
});

test('a double tap is one sighting, and everybody has a limit for the day', async (t) => {
  const w = world(t);
  await w.post({ do: 'print', kind: 'cards' });
  const a = await w.post({ do: 'spot', n: 1, place: 'lima' }), b = await w.post({ do: 'spot', n: 1, place: 'lima' });
  assert.deepEqual([a.id, b.id, b.status], [1, 1, 200]);
  for (let i = 1; i < SPOTS_A_DAY; i++) assert.equal((await w.post({ do: 'spot', n: 1, place: `cafe ${'abcdefghij'[i]}` })).status, 201);
  assert.equal((await w.post({ do: 'spot', n: 1, place: 'one more' })).why, 'slow');
  assert.equal((await w.post({ do: 'spot', n: 1, place: 'one more' }, '3.3.3.3')).status, 201);
  for (let i = 1; i < SHEETS_A_DAY; i++) assert.equal((await w.post({ do: 'print', kind: 'cards' })).status, 201);
  assert.equal((await w.post({ do: 'print', kind: 'cards' })).why, 'slow');
});

test("one that's been taken down isn't shown, and a report is always thanked", async (t) => {
  const w = world(t); w.hidden = [1];
  await w.post({ do: 'print', kind: 'poster' });
  await w.post({ do: 'spot', n: 1, place: 'lima' }); await w.post({ do: 'spot', n: 1, place: 'quito' });
  assert.deepEqual((await w.get()).latest.map((s) => s[3]), ['quito']);
  assert.deepEqual((await w.get('?n=1')).latest.map((s) => s[3]), ['quito']);
  for (const id of [2, 2, 99, 'x']) assert.equal((await w.post({ do: 'report', id })).ok, true);
  assert.equal(w.db.sqlite.prepare('SELECT COUNT(*) AS n FROM spotted_reports').get().n, 1);
});

test('anything else is turned down, and no database says so', async (t) => {
  const w = world(t);
  assert.equal((await w.post({ do: 'print', kind: 'billboard' })).why, 'kind');
  assert.equal((await w.post({ do: 'dance' })).why, 'do');
  const r = await onRequest({ request: new Request('https://pointcast.xyz/api/spotted'), env: {} });
  assert.equal(r.status, 503);
  assert.ok(LATEST <= 100);
});
