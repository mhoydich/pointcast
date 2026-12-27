import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequest } from '../functions/api/floor-notes.ts';
import { downWords, fault, keyBytes, noteWords, standing, tidy } from '../functions/_lib/floor-notes.mjs';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) {
    const db = this;
    return { args: [], bind(...args) { this.args = args; return this; }, now() { return db.sqlite.prepare(sql).all(...this.args); }, async first() { return this.now()[0] ?? null; }, async all() { return { results: this.now() }; }, async run() { this.now(); return {}; } };
  }
  async batch(list) { return list.map((s) => ({ results: s.now() })); }
  rows(sql) { return this.sqlite.prepare(sql).all().map((r) => ({ ...r })); }
}
const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const b58 = (bytes) => { let v = 0n, s = ''; for (const b of bytes) v = v * 256n + BigInt(b); while (v > 0n) { s = B58[Number(v % 58n)] + s; v /= 58n; } for (const b of bytes) { if (b) break; s = '1' + s; } return s; };
const COIN = '8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu', OTHER = '9BB6NFEcjBCtnNLFko2FqVQBq8HHM13kCyYcdQbgpump';
async function person() {
  const { publicKey, privateKey } = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
  const wallet = b58(new Uint8Array(await crypto.subtle.exportKey('raw', publicKey)));
  const sign = async (text) => Buffer.from(await crypto.subtle.sign({ name: 'Ed25519' }, privateKey, new TextEncoder().encode(text))).toString('base64');
  const note = async (words, over = {}) => { const b = { wallet, coin: COIN, note: words, time: new Date().toISOString(), ...over }; return { ...b, signature: over.signature ?? await sign(noteWords(b)) }; };
  const down = async (id) => { const time = new Date().toISOString(); return { wallet, down: id, time, signature: await sign(downWords({ id, wallet, time })) }; };
  return { wallet, sign, note, down };
}
// a pretend Jupiter: what each wallet has, and one price
function world({ has = {}, price = 0.00006, busy = false } = {}) {
  const db = new D1(), waits = [];
  globalThis.fetch = async (url) => {
    if (busy) return new Response('busy', { status: 429 });
    const w = /holdings\/(\w+)/.exec(url)?.[1];
    if (w) return Response.json({ tokens: Object.fromEntries(Object.entries(has[w] || {}).map(([c, n]) => [c, [{ uiAmount: n }]])) });
    return Response.json({ [new URL(url).searchParams.get('ids')]: { usdPrice: price } });
  };
  const call = async (init, q = '', env = { AUTH_DB: db }) => { const r = await onRequest({ request: new Request('https://pointcast.xyz/api/floor-notes' + q, init), env, waitUntil: (p) => waits.push(p) }); return { status: r.status, headers: r.headers, body: r.status === 204 ? null : await r.json() }; };
  const send = (b) => call({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  return { db, call, send, has, settle: () => Promise.all(waits.splice(0)) };
}

test('somebody who holds it signs a note, and it goes up without the amount', async () => {
  const p = await person(), w = world({ has: { [p.wallet]: { [COIN]: 50000 } } });
  const r = await w.send(await p.note('It’s been quiet all week. The pool grew anyway.'));
  assert.equal(r.status, 200, JSON.stringify(r.body)); assert.equal(r.body.note.now, 'holds'); assert.equal(r.body.note.price, 0.00006);
  const got = (await w.call(undefined, '?coin=' + COIN)).body.notes; assert.equal(got.length, 1); assert.equal(got[0].wallet, p.wallet);
  assert.deepEqual(Object.keys(got[0]), ['id', 'coin', 'wallet', 'note', 'at', 'price', 'now', 'checked']); assert.doesNotMatch(JSON.stringify(got), /50000/);
  assert.equal((await w.call(undefined, '?coin=' + OTHER)).body.notes.length, 0); assert.equal((await w.call()).body.notes.length, 1);
});
test('a note needs the coin, a real signature, the same words and the right time', async () => {
  const p = await person(), q = await person(), w = world({ has: { [p.wallet]: { [COIN]: 100 }, [q.wallet]: { [COIN]: 90000 } } });
  assert.deepEqual([(await w.send(await p.note('Under a dollar of it.'))).body.why, (await w.send(await (await person()).note('None of it.'))).body.why], ['hold', 'hold']);
  const good = await q.note('I hold this one.');
  assert.equal((await w.send({ ...good, note: 'I never said this.' })).body.why, 'signature'); assert.equal((await w.send({ ...good, coin: OTHER })).body.why, 'signature');
  assert.equal((await w.send({ ...good, wallet: p.wallet })).body.why, 'signature'); assert.equal((await w.send({ ...good, signature: 'A'.repeat(86) + '==' })).body.why, 'signature'); assert.equal((await w.send({ ...good, signature: undefined })).body.why, 'signature');
  assert.equal((await w.send(await q.note('Too old.', { time: new Date(Date.now() - 6 * 60000).toISOString() }))).body.why, 'late'); assert.equal((await w.send(await q.note('Not a time.', { time: 'yesterday' }))).status, 400);
  assert.equal(w.db.rows('SELECT * FROM floor_notes').length, 0);
});
test('no links, no handles, no promises, nothing hidden', () => {
  for (const t of ['It’s been quiet all week.', '이번 주는 조용했어요.', '币价没动，池子变大了。', 'The price went from 0.5 to 0.7.', 'v2.1 is out', 'It promises nothing. That’s why I like it.']) assert.equal(fault(t), null, t);
  for (const t of ['', ' x', 'two  spaces', 'see pump.fun', 'join t.me/room', 'ask @somebody', '100x soon', '10 x easy', 'Guaranteed.', '稳赚不赔', 'read ' + COIN, 'hel\u200blo', 'nice\u202e', '🙂🙂', 'https://a.b', 'WWW.A.B', 'my.sol']) assert.equal(fault(t), 'words', JSON.stringify(t));
  assert.equal(fault('a'.repeat(201)), 'long'); assert.equal(fault('é'.repeat(200)), null); assert.equal(tidy('  a \n b\t'), 'a b');
});
test('one a day on each coin, six a day in all, and the same words can’t go up twice', async () => {
  const p = await person(), coins = [COIN, OTHER, ...await Promise.all([1, 2, 3, 4, 5].map(async () => (await person()).wallet))], w = world({ has: { [p.wallet]: Object.fromEntries(coins.map((c) => [c, 1e6])) } });
  const first = await p.note('First.'); assert.equal((await w.send(first)).status, 200); assert.equal((await w.send(first)).body.why, 'day'); assert.equal((await w.send(await p.note('Second.'))).body.why, 'day');
  for (const c of coins.slice(1, 6)) assert.equal((await w.send(await p.note('Another.', { coin: c }))).status, 200);
  assert.equal((await w.send(await p.note('A seventh.', { coin: coins[6] }))).body.why, 'day');
});
test('you can take your own down, and only yours', async () => {
  const p = await person(), q = await person(), w = world({ has: { [p.wallet]: { [COIN]: 1e6 } } });
  const { id } = (await w.send(await p.note('Changed my mind about this.'))).body.note;
  assert.equal((await w.send(await q.down(id))).status, 404); assert.equal((await w.send({ ...(await p.down(id)), wallet: q.wallet })).status, 401);
  assert.equal((await w.send(await p.down(id))).status, 200); assert.equal((await w.call(undefined, '?coin=' + COIN)).body.notes.length, 0); assert.deepEqual(w.db.rows('SELECT note, down FROM floor_notes'), [{ note: '', down: 1 }]);
});
test('later on we look again, and say if it’s sold', async () => {
  const p = await person(), w = world({ has: { [p.wallet]: { [COIN]: 1000000 } } }); await w.send(await p.note('Holding this for a while.'));
  const see = async (n) => { w.has[p.wallet][COIN] = n; w.db.sqlite.exec('UPDATE floor_notes SET checked = checked - 700000'); await w.call(); await w.settle(); return (await w.call()).body.notes[0].now; };
  assert.equal(await see(950000), 'holds'); assert.equal(await see(400000), 'less'); assert.equal(await see(1000000), 'holds'); assert.equal(await see(0), 'gone'); assert.equal(await see(1000000), 'gone');
  assert.deepEqual([[100, 90], [100, 89], [100, 2], [100, 200]].map(([a, b]) => standing(a, b)), ['holds', 'less', 'gone', 'holds']);
});
test('when nobody will say, nothing goes up and nothing changes', async () => {
  const p = await person(), w = world({ busy: true }); assert.equal((await w.send(await p.note('Is anybody there?'))).body.why, 'slow'); assert.equal((await w.call()).status, 200);
  assert.equal((await w.call(undefined, '', {})).status, 503); assert.equal((await w.call(undefined, '?coin=nope')).status, 400); assert.equal((await w.call({ method: 'DELETE' })).status, 405); assert.equal((await w.call({ method: 'OPTIONS' })).status, 204);
  assert.equal(keyBytes(COIN).length, 32); assert.equal(keyBytes('nope'), null);
});
test('what a wallet signs says it costs nothing and moves nothing', () => {
  const t = noteWords({ coin: COIN, note: 'Hello.', wallet: OTHER, time: '2026-12-27T10:00:00.000Z' });
  assert.match(t, /^officenoun\.xyz, the trading floor\n\nI'm signing a note\. This costs nothing and moves nothing\.\n\nNote: Hello\.\nCoin: 8eR2/); assert.match(downWords({ id: 'a', wallet: OTHER, time: 'b' }), /taking my note down/);
});
