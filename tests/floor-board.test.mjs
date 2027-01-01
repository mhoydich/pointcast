import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequestGet } from '../functions/api/floor-board.ts';
import { ago, count, hourOf, take, totals } from '../functions/_lib/floor-board.mjs';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) { const db = this; return { args: [], bind(...a) { this.args = a; return this; }, now() { const q = db.sqlite.prepare(sql); return /\?1/.test(sql) ? q.all(Object.fromEntries(this.args.map((a, i) => ['?' + (i + 1), a]))) : q.all(...this.args); }, async first() { return this.now()[0] ?? null; }, async all() { return { results: this.now() }; }, async run() { this.now(); return {}; } }; }
}
const A = '8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu', B = '9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump', SOL = 'So11111111111111111111111111111111111111112', PUMP = 'pumpCmXqMfrsAkQ5r49WcJnRayYRqmXz6ae8H7H9Dfn', HOUR = 3600000, T = 497000 * HOUR + 60000;
const name = (n) => 'Acc' + String(n).padStart(3, '1').replaceAll('0', 'z') + 'p'.repeat(34), eight = (n) => { const b = Buffer.alloc(8); b.writeBigUInt64LE(BigInt(n)); return b.toString('base64'); };
// a pretend board, a pretend chain and a pretend Jupiter. A keeps SOL in two accounts and dollars in one, B keeps PUMP
function world() {
  const w = { has: { [name(1)]: 100e9, [name(2)]: 20e9, [name(3)]: 500e6, [name(4)]: 1000e6 }, coins: [{ mint: A, sol: [name(1), name(2)], usd: [name(3)] }, { mint: B, pump: [name(4)] }, { mint: '"><script>' }], calls: [], busy: () => false, price: 60, stats: { buyVolume: 100, sellVolume: 50.6, buyOrganicVolume: 10 } };
  w.ask = async (url, how) => {
    w.calls.push(url); if (w.busy(url)) return new Response('busy', { status: 429 });
    if (url.includes('board.json')) return Response.json({ pools: 'v1', coins: w.coins });
    if (url.includes('jup.ag')) return Response.json([{ id: SOL, usdPrice: w.price }, { id: PUMP, usdPrice: 0.003 }, { id: A, mcap: 78004.2, liquidity: 9e9, stats24h: w.stats }, { id: B, mcap: 500, liquidity: 9e9, stats24h: w.stats }]);
    const some = JSON.parse(how.body).params[0], most = /tatum/.test(url) ? 100 : /pocket/.test(url) ? 50 : 10; assert.ok(some.length > 0 && some.length <= most); return Response.json({ result: { value: some.map((k) => (k in w.has ? { data: [eight(w.has[k]), 'base64'] } : null)) } });
  };
  return w;
}

test('it reads the pools off the chain, and takes nobody’s word for what’s in them', async () => {
  const w = world(); assert.deepEqual(await count(w.ask), { sol: 60, pump: 0.003, pools: 'v1', coins: { [A]: [120, 500, 0, 78004, 151, 10], [B]: [0, 0, 1000, 500, 151, 10] } }); assert.ok(w.calls.every((u) => !u.includes('script')));
  delete w.has[name(2)]; assert.deepEqual((await count(w.ask)).coins[A].slice(0, 2), [100, 500]); /* an account that's been closed has nothing in it */
  w.coins = [{ mint: A }]; await assert.rejects(count(w.ask), /no accounts/); w.coins = [{ mint: A, sol: [name(1)] }]; w.price = 0; await assert.rejects(count(w.ask), /no price/);
});
test('any of the servers can say no, and it gives up before asking too much', async () => {
  const w = world(), chain = (u) => /tatum|pocket|publicnode/.test(u), asked = () => w.calls.filter(chain).length; w.coins = [{ mint: A, sol: Array.from({ length: 97 }, (_, i) => name(i + 1)) }]; w.has = Object.fromEntries(w.coins[0].sol.map((k) => [k, 1e9]));
  assert.equal((await count(w.ask)).coins[A][0], 97); assert.equal(asked(), 1); /* one question is enough when the first one answers */
  w.busy = (u) => /tatum/.test(u); w.calls = []; assert.equal((await count(w.ask)).coins[A][0], 97); assert.equal(asked(), 3);
  let n = 0; w.busy = (u) => /tatum/.test(u) || (/pocket/.test(u) && n++ > 0) || (/publicnode/.test(u) && n++ % 2 === 0); w.calls = []; assert.equal((await count(w.ask)).coins[A][0], 97); /* half from one, the rest from whoever's left, and nobody's counted twice */
  w.busy = chain; w.calls = []; await assert.rejects(count(w.ask), /nobody would say/); assert.ok(asked() <= 40, String(asked()));
  w.busy = () => false; w.calls = []; await assert.rejects(count(w.ask, Date.now() - 1), /nobody would say/); assert.equal(asked(), 0);
  /* a server that never answers, and one that answers slowly: either way it's over when it has to be */
  for (const ms of [60000, 400]) {
    const s = world(), ask = s.ask; s.coins = w.coins; s.has = w.has; s.busy = (u) => ms === 400 && chain(u); s.ask = (url, how) => (chain(url) ? new Promise((ok, no) => { const t = setTimeout(() => ok(ask(url, how)), ms); how.signal.addEventListener('abort', () => { clearTimeout(t); no(new Error('stopped')); }); }) : ask(url, how));
    const t = Date.now(); await assert.rejects(count(s.ask, t + 700), /nobody would say/); assert.ok(Date.now() - t < 1100, String(Date.now() - t));
  }
});
test('once an hour, by whoever comes first', async () => {
  const db = new D1(), w = world(); assert.deepEqual(await Promise.all([1, 2, 3, 4].map(() => take(db, T, w.ask))), [true, false, false, false]); assert.equal(w.calls.length, 3);
  assert.equal(await take(db, T + 50 * 60000, w.ask), false); assert.equal(await take(db, T + HOUR, w.ask), true); assert.equal((await totals(db, T + HOUR, 24)).length, 2);
});
test('when nobody answers, somebody else tries a minute later', async () => {
  const db = new D1(), w = world(); w.busy = () => true; await assert.rejects(take(db, T, w.ask)); w.busy = () => false; assert.equal(await take(db, T + 30000, w.ask), false); assert.equal(await take(db, T + 61000, w.ask), true); assert.equal(await take(db, T + 130000, w.ask), false);
  assert.equal((await ago(db, T + 24 * HOUR, 24)).at, Math.round((T + 61000) / 1000));
});
test('a day ago is the nearest hour we have, and if it isn’t near there isn’t one', async () => {
  const db = new D1(), w = world(); for (const [h, n] of [[0, 10], [3, 13], [26, 90]]) { w.has[name(1)] = n * 1e9; w.has[name(2)] = 0; w.price = 60 + h; await take(db, T + h * HOUR, w.ask); }
  assert.equal((await ago(db, T + 26 * HOUR, 24)).coins[A][0], 13); assert.equal((await ago(db, T + 24 * HOUR, 24)).coins[A][0], 10); assert.equal(await ago(db, T + 60 * HOUR, 24), null); assert.equal(await ago(db, T, 168), null);
  assert.deepEqual((await totals(db, T + 26 * HOUR, 24)).map((r) => r.slice(1)), [[2, 78504, 13 * 63 + 503, 302, 20, 'v1'], [2, 78504, 90 * 86 + 503, 302, 20, 'v1']]); assert.equal(hourOf(T), 497000);
});
test('what Jupiter doesn’t say goes down as nothing said, and the money’s there anyway', async () => {
  const db = new D1(), w = world(); w.stats = undefined; await take(db, T, w.ask); assert.deepEqual((await ago(db, T + 24 * HOUR, 24)).coins[A], [120, 500, 0, 78004, null, null]);
  const [line] = await totals(db, T, 24); assert.deepEqual(line.slice(1), [2, 78504, 120 * 60 + 503, null, null, 'v1']);
});
test('forty days of it, and then the oldest goes', async () => {
  const db = new D1(), w = world(); await take(db, T, w.ask); await take(db, T + 961 * HOUR, w.ask); assert.equal((await totals(db, T + 961 * HOUR, 2000)).length, 1);
});
test('what the page asks for', async () => {
  const db = new D1(), w = world(), waits = []; globalThis.fetch = w.ask; const call = async (q = '', env = { AUTH_DB: db }) => { const r = await onRequestGet({ request: new Request('https://pointcast.xyz/api/floor-board' + q), env, waitUntil: (p) => waits.push(p) }); await Promise.all(waits.splice(0)); return { status: r.status, body: await r.json(), cors: r.headers.get('access-control-allow-origin') }; };
  assert.deepEqual(await call(), { status: 200, body: { ok: true, now: null, day: null, week: null }, cors: '*' }); assert.equal(w.calls.length, 3); await call(); assert.equal(w.calls.length, 3);
  const next = (await call('?hours=24')).body; assert.equal(next.hours.length, 1); assert.deepEqual(next.now.coins[A].slice(0, 3), [120, 500, 0]); assert.equal(next.now.pools, 'v1'); for (const q of ['?hours=-3', '?hours=x', '?hours=1.5']) assert.equal((await call(q)).body.hours, undefined, q); assert.equal((await call('', {})).status, 503);
});
