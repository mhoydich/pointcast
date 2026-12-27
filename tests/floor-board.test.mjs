import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequestGet } from '../functions/api/floor-board.ts';
import { ago, count, hourOf, take, totals } from '../functions/_lib/floor-board.mjs';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) { const db = this; return { args: [], bind(...a) { this.args = a; return this; }, now() { const q = db.sqlite.prepare(sql); return /\?1/.test(sql) ? q.all(Object.fromEntries(this.args.map((a, i) => ['?' + (i + 1), a]))) : q.all(...this.args); }, async first() { return this.now()[0] ?? null; }, async all() { return { results: this.now() }; }, async run() { this.now(); return {}; } }; }
}
const A = '8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu', B = '9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump', HOUR = 3600000, T = 497000 * HOUR + 60000;
// a pretend board and a pretend Jupiter
function world(inside = { [A]: 7800.4, [B]: 2120000 }) {
  const w = { inside, calls: [], busy: false };
  w.ask = async (url) => { w.calls.push(url); if (w.busy) return new Response('busy', { status: 429 }); return url.includes('board.json') ? Response.json({ coins: [{ mint: A }, { mint: B }, { mint: '"><script>' }] }) : Response.json(Object.entries(w.inside).map(([id, liquidity]) => ({ id, mcap: liquidity * 10, liquidity, stats24h: { buyVolume: 100, sellVolume: 50.6, buyOrganicVolume: 10 } })).concat({ id: 'So11111111111111111111111111111111111111112', mcap: 1, liquidity: 1 })); };
  return w;
}

test('it takes down four numbers for each coin on the board, and nothing else', async () => {
  const w = world(); assert.deepEqual(await count(w.ask), { want: 2, coins: { [A]: [78004, 7800, 151, 10], [B]: [21200000, 2120000, 151, 10] } }); assert.doesNotMatch(w.calls[1], /script/);
  w.inside = { [A]: 1 }; await assert.rejects(count(w.ask), /only 1/); w.busy = true; await assert.rejects(count(w.ask), /429/);
});
test('once an hour, by whoever comes first', async () => {
  const db = new D1(), w = world(); assert.deepEqual(await Promise.all([1, 2, 3, 4].map(() => take(db, T, w.ask))), [true, false, false, false]); assert.equal(w.calls.length, 2);
  assert.equal(await take(db, T + 50 * 60000, w.ask), false); assert.equal(await take(db, T + HOUR, w.ask), true); assert.equal((await totals(db, T + HOUR, 24)).length, 2);
});
test('when nobody answers, somebody else tries a minute later', async () => {
  const db = new D1(), w = world(); w.busy = true; await assert.rejects(take(db, T, w.ask)); w.busy = false; assert.equal(await take(db, T + 30000, w.ask), false); assert.equal(await take(db, T + 61000, w.ask), true); assert.equal(await take(db, T + 130000, w.ask), false);
  assert.equal(await ago(db, T + 24 * HOUR, 24).then((r) => r.at), Math.round((T + 61000) / 1000));
});
test('a day ago is the nearest hour we have, and if it isn’t near there isn’t one', async () => {
  const db = new D1(), w = world(); for (const [h, n] of [[0, 1000], [3, 1300], [26, 9000]]) { w.inside = { [A]: n, [B]: n }; await take(db, T + h * HOUR, w.ask); }
  assert.equal((await ago(db, T + 26 * HOUR, 24)).coins[A][1], 1300); assert.equal((await ago(db, T + 24 * HOUR, 24)).coins[A][1], 1000); assert.equal(await ago(db, T + 60 * HOUR, 24), null); assert.equal(await ago(db, T, 168), null);
  assert.deepEqual((await totals(db, T + 26 * HOUR, 24)).map((r) => [r[1], r[3]]), [[2, 2600], [2, 18000]]); assert.equal(hourOf(T), 497000);
});
test('a gap never looks like money leaving', async () => {
  const ids = Array.from({ length: 10 }, (_, i) => 'A'.repeat(40) + 'BCDEFGHJKL'[i]), full = (id) => ({ id, mcap: 500, liquidity: 100, stats24h: { buyVolume: 7, buyOrganicVolume: 3 } }); let list = ids.map(full);
  const ask = async (url) => (url.includes('board.json') ? Response.json({ coins: ids.map((mint) => ({ mint })) }) : Response.json(list)), db = new D1();
  await take(db, T, ask); list = ids.slice(0, 8).map(full); await take(db, T + HOUR, ask); list = ids.map(full); delete list[0].stats24h; list[1].mcap = undefined; list[1].fdv = 9e9; list[2].stats24h = { buyVolume: 7 }; await take(db, T + 2 * HOUR, ask);
  const line = await totals(db, T + 2 * HOUR, 24); assert.deepEqual(line.map((r) => r.slice(1)), [[10, 5000, 1000, 70, 30], [10, null, 1000, null, null]]);
  const now = (await ago(db, T + 26 * HOUR, 24)).coins; assert.deepEqual([now[ids[0]], now[ids[1]], now[ids[2]]], [[500, 100, null, null], [null, 100, 7, 3], [500, 100, 7, 0]]);
});
test('forty days of it, and then the oldest goes', async () => {
  const db = new D1(), w = world(); await take(db, T, w.ask); await take(db, T + 961 * HOUR, w.ask); assert.equal((await totals(db, T + 961 * HOUR, 2000)).length, 1);
});
test('what the page asks for', async () => {
  const db = new D1(), w = world(), waits = []; globalThis.fetch = w.ask; const call = async (q = '', env = { AUTH_DB: db }) => { const r = await onRequestGet({ request: new Request('https://pointcast.xyz/api/floor-board' + q), env, waitUntil: (p) => waits.push(p) }); await Promise.all(waits.splice(0)); return { status: r.status, body: await r.json(), cors: r.headers.get('access-control-allow-origin') }; };
  assert.deepEqual(await call(), { status: 200, body: { ok: true, day: null, week: null }, cors: '*' }); assert.equal(w.calls.length, 2); await call(); assert.equal(w.calls.length, 2);
  assert.equal((await call('?hours=24')).body.hours.length, 1); for (const q of ['?hours=-3', '?hours=x', '?hours=1.5']) assert.equal((await call(q)).body.hours, undefined, q); assert.equal((await call('', {})).status, 503);
});
