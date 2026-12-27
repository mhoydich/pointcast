import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequest } from '../functions/api/lunch.ts';
import { A_DAY, FOODS, readDay, readFood } from '../functions/_lib/lunch.mjs';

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
const DAY = 86400000, date = (days = 0) => new Date(Date.now() + days * DAY).toISOString().slice(0, 10);
const world = () => {
  const db = new D1(), call = async (init, query = '', env = { AUTH_DB: db }) => {
    const res = await onRequest({ request: new Request(`https://pointcast.xyz/api/lunch${query}`, init), env });
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
    return { status: res.status, ...(res.status === 204 ? {} : await res.json()) };
  };
  const send = (body, ip = '203.0.113.7', type = 'application/json') => call({ method: 'POST', headers: { 'Content-Type': type, 'CF-Connecting-IP': ip }, body: typeof body === 'string' ? body : JSON.stringify(body) });
  return { db, call, send, had: (f, ip, d = date()) => send({ d, f }, ip) };
};

test('a lunch goes on the board for its date', async () => {
  const { call, had } = world();
  assert.deepEqual(await call(), { status: 200, ok: true, day: date(), lunches: 0, foods: {}, ever: 0, all: {} });
  assert.deepEqual(await had('soup', '203.0.113.1'), { status: 200, ok: true, counted: true, day: date(), lunches: 1, foods: { soup: 1 }, ever: 1, all: { soup: 1 } });
  await had('nothing', '203.0.113.2'); await had('soup', '203.0.113.3');
  const there = await had('rice', '203.0.113.4', date(1)); // it can already be tomorrow where they are
  assert.deepEqual([there.day, there.lunches, there.foods, there.ever], [date(1), 1, { rice: 1 }, 4]);
  const today = await call(undefined, `?d=${date()}`);
  assert.deepEqual([today.lunches, today.foods, today.all], [3, { soup: 2, nothing: 1 }, { soup: 2, nothing: 1, rice: 1 }]);
  assert.deepEqual(Object.keys(today.foods), ['soup', 'nothing'], 'most first');
});
test('one connection can only have so many lunches', async () => {
  const { had, call } = world();
  for (let i = 0; i < A_DAY; i++) assert.equal((await had('cake', '203.0.113.9')).counted, true);
  const over = await had('cake', '203.0.113.9'); assert.equal(over.counted, false); assert.equal(over.lunches, A_DAY); assert.equal((await call()).lunches, A_DAY);
  assert.equal((await had('cake', '198.51.100.4')).counted, true);
});
test('only dates near today, and only what is on the counter', async () => {
  const { send, had, call, db } = world();
  for (const d of [date(-2), date(2), '2026-02-30', '2026-13-01', 'today', '', null, 20261228]) assert.equal((await send({ d, f: 'soup' })).status, 400);
  for (const f of ['', 'Soup', 'steak', null, 3, ['soup']]) assert.equal((await send({ d: date(), f })).status, 400);
  assert.equal((await send('not json')).status, 400); assert.equal((await send(JSON.stringify({ d: date(), f: 'a'.repeat(400) }))).status, 413); assert.equal((await send({ d: date(), f: 'soup' }, '203.0.113.7', 'text/plain')).status, 415);
  assert.equal((await call({ method: 'DELETE' })).status, 405); assert.equal((await call({ method: 'OPTIONS' })).status, 204); assert.equal((await call(undefined, '?d=1999-01-01')).status, 400); assert.equal((await call(undefined, '', {})).status, 503);
  for (const f of FOODS) assert.equal(readFood(f), f);
  assert.equal(new Set(FOODS).size, 15); assert.equal(readDay(date(-1)), date(-1)); assert.equal(readDay(date(1)), date(1));
  await had('eggs'); assert.ok(!JSON.stringify([db.rows('SELECT * FROM lunches'), db.rows('SELECT * FROM desk_counts')]).includes('203.0.113'), 'nothing about who');
});
