import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequest } from '../functions/api/floor-notes.ts';
import { downWords, fault, keyBytes, noteWords, standing, tidy } from '../functions/_lib/floor-notes.mjs';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) {
    const db = this;
    return { args: [], bind(...args) { this.args = args; return this; }, now() { const q = db.sqlite.prepare(sql); return /\?1/.test(sql) ? q.all(Object.fromEntries(this.args.map((a, i) => ['?' + (i + 1), a]))) : q.all(...this.args); }, async first() { return this.now()[0] ?? null; }, async all() { return { results: this.now() }; }, async run() { this.now(); return {}; } };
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
  const db = new D1(), waits = [], w0 = { busy }, asked = [];
  globalThis.fetch = async (url) => {
    asked.push(url); if (w0.busy) return new Response('busy', { status: 429 });
    const w = /holdings\/(\w+)/.exec(url)?.[1];
    if (w) return Response.json({ tokens: Object.fromEntries(Object.entries(has[w] || {}).map(([c, n]) => [c, [{ uiAmount: n }]])) });
    return Response.json({ [new URL(url).searchParams.get('ids')]: { usdPrice: price } });
  };
  const call = async (init, q = '', env = { AUTH_DB: db }) => { const r = await onRequest({ request: new Request('https://pointcast.xyz/api/floor-notes' + q, init), env, waitUntil: (p) => waits.push(p) }); return { status: r.status, headers: r.headers, body: r.status === 204 ? null : await r.json() }; };
  const send = (b) => call({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  return Object.assign(w0, { db, call, send, has, asked, settle: () => Promise.all(waits.splice(0)) });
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
test('no links, no handles, no promises', () => {
  for (const t of ['It’s been quiet all week.', '이번 주는 조용했어요.근데 괜찮아요', '币价没动，池子变大了。OFFICENOUN 还在。', 'The price went from 0.5 to 0.7.', 'v2.1 is out', 'e.g. the U.S. holders…and me', 'It grew.Anyway, still here', '很好。pump 了一下', 'Down 9.99 since 8.30pm', 'Grape season. A torpedo, a scraped knee, nice therapy.', 'It promises nothing. That’s why I like it.']) assert.equal(fault(t), null, t);
  for (const t of ['', ' x', 'two  spaces', 'see pump.fun', 'join t.me/room', 'visit 123.com', 'visit example.click', 'EXAMPLE.CLICK', 'example.cLiCk', 'example。click', 'ｅｘａｍｐｌｅ．ｃｏｍ', 'example。com', 'ask @somebody', 'ask @用户', '＠somebody', '100x soon', '10 x easy', 'Guaranteed.', '稳赚不赔', 'read ' + COIN, '🙂🙂', 'https://a.b', 'WWW.A.B', 'my.sol', 'o' + '\u0301'.repeat(12)]) assert.equal(fault(t), 'words', JSON.stringify(t));
  assert.equal(fault('a'.repeat(201)), 'long'); assert.equal(fault('é'.repeat(200)), null);
});
test('nothing you can’t see gets through, and what belongs there stays', () => {
  for (const t of ['hel\u200blo', 'nice\u202e', 'a\u034fb', 'a\u3164b', 'a\u2800b', 'a\ufe0fb', 'soft\u00adhyphen', 'half \ud83d of one', 'hello \u061c\u200dب']) { assert.equal(fault(t), 'words', JSON.stringify(t)); assert.equal(fault(tidy(t)), null, JSON.stringify(t)); }
  for (const t of ['Still here ❤️', 'Same family 👨‍👩‍👧 as last week 👍🏽', 'One 1️⃣', 'می‌خواهم نگه دارم', 'क्‍ष अभी भी है', 'র‍্যাব here']) { assert.equal(tidy(t), t); assert.equal(fault(t), null, t); }
  assert.equal(tidy('  a \n b\t'), 'a b'); assert.equal(tidy('hel\u200blo'), 'hello'); for (const t of ['e\u200b\u0301', 'a \u200b b', '\ufeffhi']) assert.equal(tidy(tidy(t)), tidy(t));
});
test('one a day on each coin, six a day in all, and the same words can’t go up twice', async () => {
  const p = await person(), coins = [COIN, OTHER, ...await Promise.all([1, 2, 3, 4, 5].map(async () => (await person()).wallet))], w = world({ has: { [p.wallet]: Object.fromEntries(coins.map((c) => [c, 1e6])) } });
  const first = await p.note('First.'); assert.equal((await w.send(first)).status, 200); assert.equal((await w.send(first)).body.why, 'day'); assert.equal((await w.send(await p.note('Second.'))).body.why, 'day');
  for (const c of coins.slice(1, 6)) assert.equal((await w.send(await p.note('Another.', { coin: c }))).status, 200);
  assert.equal((await w.send(await p.note('A seventh.', { coin: coins[6] }))).body.why, 'day');
});
test('two at the same moment: only one goes up', async () => {
  const p = await person(), w = world({ has: { [p.wallet]: { [COIN]: 1e6 } } }), all = await Promise.all(['One.', 'Two.', 'Three.'].map(async (t) => w.send(await p.note(t))));
  assert.deepEqual(all.map((r) => r.status).sort(), [200, 429, 429]); assert.equal(w.db.rows('SELECT * FROM floor_notes').length, 1);
});
test('take yours down and you can write it again, but not with the same signature', async () => {
  const p = await person(), w = world({ has: { [p.wallet]: { [COIN]: 1e6 } } }), first = await p.note('Has a typpo in it.'), { id } = (await w.send(first)).body.note;
  await w.send(await p.down(id)); assert.equal((await w.send(first)).body.why, 'day'); assert.equal((await w.send(await p.note('Has a typo in it.'))).status, 200);
  assert.deepEqual((await w.call()).body.notes.map((n) => n.note), ['Has a typo in it.']);
});
test('the same signature spelled another way is still the same signature', async () => {
  const p = await person(), w = world({ has: { [p.wallet]: { [COIN]: 1e6 } } }), first = await p.note('Only once.'), { id } = (await w.send(first)).body.note; await w.send(await p.down(id));
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', other = first.signature.slice(0, 85) + A[A.indexOf(first.signature[85]) ^ 1] + '==';
  assert.notEqual(other, first.signature); assert.equal((await w.send({ ...first, signature: other })).body.why, 'day'); assert.equal((await w.call()).body.notes.length, 0);
});
test('a crowd reading at once asks one question, and a busy Jupiter gets ten minutes', async () => {
  const p = await person(), w = world({ has: { [p.wallet]: { [COIN]: 1e6 } } }); await w.send(await p.note('Read me.')); w.db.sqlite.exec('UPDATE floor_notes SET asked = asked - 700000'); w.asked.length = 0;
  await Promise.all(Array.from({ length: 8 }, () => w.call())); await w.settle(); assert.equal(w.asked.length, 1);
  w.db.sqlite.exec('UPDATE floor_notes SET asked = asked - 700000, checked = 5000'); w.busy = true; w.asked.length = 0; for (let i = 0; i < 3; i++) { await w.call(); await w.settle(); }
  assert.equal(w.asked.length, 1); assert.deepEqual(w.db.rows('SELECT now, checked FROM floor_notes'), [{ now: 'holds', checked: 5000 }]);
});
test('too long is turned away before it’s all read, and so is too often', async () => {
  const w = world(); let sent = 0; const body = new ReadableStream({ pull(c) { sent += 1; c.enqueue(new Uint8Array(1000)); if (sent > 500) c.close(); } });
  assert.equal((await w.call({ method: 'POST', headers: { 'Content-Type': 'application/json' }, body, duplex: 'half' })).status, 413); assert.ok(sent < 12, sent);
  const p = await person(), from = (ip) => w.call({ method: 'POST', headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': ip }, body: '{}' }), all = []; for (let i = 0; i < 14; i++) all.push((await from('1.1.1.1')).status);
  assert.deepEqual([all.filter((s) => s === 400).length, all.filter((s) => s === 429).length, (await from('2.2.2.2')).status], [12, 2, 400]); assert.ok(p);
});
test('you can take your own down, and only yours', async () => {
  const p = await person(), q = await person(), w = world({ has: { [p.wallet]: { [COIN]: 1e6 } } });
  const { id } = (await w.send(await p.note('Changed my mind about this.'))).body.note;
  assert.equal((await w.send(await q.down(id))).status, 404); assert.equal((await w.send({ ...(await p.down(id)), wallet: q.wallet })).status, 401);
  assert.equal((await w.send(await p.down(id))).status, 200); assert.equal((await w.call(undefined, '?coin=' + COIN)).body.notes.length, 0); assert.deepEqual(w.db.rows('SELECT note, down FROM floor_notes'), [{ note: '', down: 1 }]);
});
test('later on we look again, and say if it’s sold', async () => {
  const p = await person(), w = world({ has: { [p.wallet]: { [COIN]: 1000000 } } }); await w.send(await p.note('Holding this for a while.'));
  const see = async (n) => { w.has[p.wallet][COIN] = n; w.db.sqlite.exec('UPDATE floor_notes SET asked = asked - 700000'); await w.call(); await w.settle(); return (await w.call()).body.notes[0].now; };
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
