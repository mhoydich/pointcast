import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequest } from '../functions/api/beat.ts';
import { add, tally } from '../functions/_lib/beat.mjs';
class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) {
    const db = this;
    return { args: [], bind(...args) { this.args = args; return this; }, now() { return db.sqlite.prepare(sql).all(...this.args); }, async first() { return this.now()[0] ?? null; }, async all() { return { results: this.now() }; }, async run() { this.now(); return { success: true }; } };
  }
  async batch(list) {
    this.sqlite.exec('BEGIN');
    try { const out = list.map((s) => ({ results: s.now() })); this.sqlite.exec('COMMIT'); return out; } catch (error) { this.sqlite.exec('ROLLBACK'); throw error; }
  }
  rows(sql) { return this.sqlite.prepare(sql).all().map((r) => ({ ...r })); }
}

const world = () => {
  const db = new D1();
  const call = async (init, env = { AUTH_DB: db }) => {
    const res = await onRequest({ request: new Request('https://pointcast.xyz/api/beat', init), env });
    return { status: res.status, body: res.status === 204 ? null : await res.json() };
  };
  const send = (event) => call({ method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.7' }, body: JSON.stringify({ event, n: 'Mo', b: 8 }) });
  return { db, call, send };
};
test('POST counts each event and stores only aggregates', async () => {
  const { db, call, send } = world();
  for (const event of ['open', 'done', 'sent', 'sent']) assert.equal((await send(event)).status, 200);
  const got = (await call()).body;
  assert.deepEqual([got.today.open, got.today.done, got.today.sent], [1, 1, 2]);
  assert.deepEqual([got.yesterday.open, got.yesterday.done, got.yesterday.sent], [0, 0, 0]);
  const rows = db.rows('SELECT * FROM beat_counts');
  assert.deepEqual(Object.keys(rows[0]), ['day', 'event', 'n']);
  assert.doesNotMatch(JSON.stringify(rows), /Mo|203\.0\.113/);
});
test('UTC midnight, yesterday, and missing days', async () => {
  const db = new D1(), midnight = Date.parse('2026-12-27T00:00:00Z');
  await add(db, 'open', midnight - 1);
  await add(db, 'done', midnight);
  const got = await tally(db, midnight);
  assert.deepEqual(got.yesterday, { day: '2026-12-26', open: 1, done: 0, sent: 0 });
  assert.deepEqual(got.today, { day: '2026-12-27', open: 0, done: 1, sent: 0 });
  assert.equal((await tally(db, midnight + 2 * 86400000)).yesterday.open, 0);
});
test('invalid requests and unavailable storage fail quietly', async () => {
  const { call, send } = world();
  for (const event of ['', 'name', null, 1, {}, ['open']]) assert.equal((await send(event)).status, 400);
  assert.equal((await call({ method: 'POST', body: '{}' })).status, 415);
  for (const [body, status] of [['oops', 400], ['x'.repeat(201), 413]]) assert.equal((await call({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body })).status, status);
  assert.equal((await call({ method: 'DELETE' })).status, 405);
  assert.equal((await call({ method: 'OPTIONS' })).status, 204);
  assert.equal((await call(undefined, {})).status, 503);
  assert.equal((await call(undefined, { AUTH_DB: { prepare() { throw Error('down'); } } })).status, 503);
});
