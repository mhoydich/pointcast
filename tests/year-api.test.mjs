import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequest } from '../functions/api/year.ts';
import { A_DAY, SHOWN_FROM, readYear } from '../functions/_lib/year.mjs';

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
  const db = new D1(), call = async (init, env = { AUTH_DB: db }) => {
    const res = await onRequest({ request: new Request('https://pointcast.xyz/api/year', init), env });
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
    return { status: res.status, ...(res.status === 204 ? {} : await res.json()) };
  };
  return { db, call, send: (y, ip = '203.0.113.7', type = 'application/json') => call({ method: 'POST', headers: { 'Content-Type': type, 'CF-Connecting-IP': ip }, body: typeof y === 'string' ? JSON.stringify({ y }) : y.raw }) };
};

test('twelve letters come in and the counts go up', async () => {
  const { call, send } = world();
  assert.deepEqual(await call(), { status: 200, ok: true, sheets: 0 });
  for (let i = 1; i < SHOWN_FROM; i++) assert.deepEqual(await send('eogcmbkdapnj', `203.0.113.${i}`), { status: 200, ok: true, counted: true, sheets: i }, 'too few to show');
  const full = await send('eaaaaaaaaaaa', '203.0.113.90');
  assert.equal(full.sheets, SHOWN_FROM); assert.equal(full.most.join(''), 'eogcmbkdapnj'); assert.deepEqual(full.months[0], { e: SHOWN_FROM }); assert.equal(full.months[1].a, 1);
  const got = await call(); assert.equal(got.sheets, SHOWN_FROM); assert.equal(got.most.join(''), 'eogcmbkdapnj');
});
test('one connection can only add so many in a day', async () => {
  const { send, call } = world();
  for (let i = 0; i < A_DAY; i++) assert.equal((await send('aaaaaaaaaaaa')).counted, true);
  const over = await send('aaaaaaaaaaaa'); assert.equal(over.counted, false); assert.equal(over.sheets, A_DAY); assert.equal((await call()).sheets, A_DAY);
  assert.equal((await send('aaaaaaaaaaaa', '198.51.100.4')).counted, true);
});
test('anything else is turned away, and nothing is kept about who sent it', async () => {
  const { db, call, send } = world();
  for (const bad of ['', 'aaaaaaaaaaa', 'aaaaaaaaaaaaa', 'aaaaaaaaaaaq', 'AAAAAAAAAAAA']) assert.equal((await send(bad)).status, 400);
  assert.equal((await send({ raw: 'not json' })).status, 400); assert.equal((await send({ raw: JSON.stringify({ y: 'a'.repeat(400) }) })).status, 413); assert.equal((await send('aaaaaaaaaaaa', '203.0.113.7', 'text/plain')).status, 415);
  assert.equal((await call({ method: 'DELETE' })).status, 405); assert.equal((await call({ method: 'OPTIONS' })).status, 204); assert.equal((await call(undefined, {})).status, 503); assert.equal(readYear(12), null);
  await send('eogcmbkdapnj'); assert.ok(!JSON.stringify([db.rows('SELECT * FROM year_faces'), db.rows('SELECT * FROM desk_counts')]).includes('203.0.113'));
});
