import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { onRequest } from '../functions/api/paper-chain.ts';
import * as store from '../functions/_lib/paper-chain-store.mjs';
import { FIRST, GLUED_TO, PAGE, STRIPS_A_DAY, fingerprint, readStrip, recipe } from '../functions/_lib/paper-chain.mjs';

class D1 {
  sqlite = new DatabaseSync(':memory:');
  prepare(sql) {
    const db = this;
    return {
      args: [],
      bind(...args) { this.args = args; return this; },
      now() { if (db.before && /^INSERT INTO paper_strips/.test(sql)) { const f = db.before; db.before = null; f(); } return db.sqlite.prepare(sql).all(...this.args); },
      async first() { return this.now()[0] ?? null; },
      async all() { return { results: this.now() }; },
      async run() { this.now(); return { success: true }; },
    };
  }
  async batch(list) { return list.map((s) => ({ results: s.now() })); }
}
const sha = (t) => createHash('sha256').update(t).digest('hex');

function world(t) {
  const w = { db: new D1(), clock: Date.parse('2026-12-24T18:30:00Z'), hidden: [] };
  t.mock.method(store.io, 'now', () => w.clock);
  t.mock.method(store.io, 'fetch', async (url) => { assert.equal(String(url), 'https://officenoun.xyz/paper-chain/hidden.json'); return new Response(JSON.stringify({ hidden: w.hidden })); });
  store.forgetHidden();
  const logged = [];
  for (const name of ['log', 'warn', 'error', 'info']) t.mock.method(console, name, (...a) => { if (!String(a[0]).includes('Warning')) logged.push(a); });
  t.after(() => assert.deepEqual(logged, [], 'nothing is logged'));
  w.call = async (query = '', init, env = { AUTH_DB: w.db }) => {
    const res = await onRequest({ request: new Request(`https://pointcast.xyz/api/paper-chain${query}`, init), env });
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
    return { status: res.status, headers: res.headers, ...(res.status === 204 ? {} : await res.json()) };
  };
  w.post = (body, ip = '203.0.113.77', env) => w.call('', { method: 'POST', headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': ip }, body: JSON.stringify(body) }, env);
  w.glue = (name, line, ip) => { w.clock += 1000; return w.post({ name, line }, ip); };
  return w;
}
/** Anybody can check the whole thing with nothing but what the api hands out. */
function holds(r) {
  let prev = r.start;
  for (const [n, at, name, line, print, turned] of r.strips) { if (!turned) assert.equal(print, sha([prev, n, at, name, line].join('\n')), `strip ${n} doesn't match`); prev = print; }
  assert.equal(prev, r.end); return true;
}

test('the first strip is glued to the last post of the thread, and it is always there', async (t) => {
  const w = world(t), r = await w.call();
  assert.equal(r.long, 1); assert.equal(r.start, sha(GLUED_TO)); assert.deepEqual(r.strips[0].slice(0, 4), [0, FIRST.at, FIRST.name, FIRST.line]); assert.ok(holds(r));
  assert.match(GLUED_TO, /so this is one too\.$/);
});
test('every strip has the fingerprint of the one before it, and one changed word breaks the rest', async (t) => {
  const w = world(t);
  for (const [i, name] of ['Ana', '明日香', 'a robot', 'Sam'].entries()) { const r = await w.glue(name, `hello number ${i} 🎄`, `203.0.113.${i}`); assert.equal(r.status, 201); assert.equal(r.strip.n, i + 1); assert.equal(r.strip.print, sha(recipe(r.strip))); }
  const r = await w.call(); assert.equal(r.long, 5); assert.ok(holds(r)); assert.equal(r.strips.length, 5);
  const bad = { ...r, strips: structuredClone(r.strips) }; bad.strips[2][3] = 'hello number 1 🎄!'; assert.throws(() => holds(bad), /strip 2/);
});
test('two people at once: one goes on after the other, and nobody shares an end', async (t) => {
  const w = world(t); await w.glue('Ana', 'first', '203.0.113.1'); const end = await store.end(w.db);
  const quick = { n: end.n + 1, prev: end.print, at: end.at + 1, name: 'Quick', line: 'got there first' }; quick.print = await fingerprint(quick);
  w.db.before = () => w.db.sqlite.prepare('INSERT INTO paper_strips (n, prev, print, at, name, line) VALUES (?, ?, ?, ?, ?, ?)').run(quick.n, quick.prev, quick.print, quick.at, quick.name, quick.line);
  const r = await w.glue('Slow', 'just behind', '203.0.113.2'); assert.equal(r.status, 201); assert.equal(r.strip.n, 3); assert.equal(r.strip.prev, quick.print); assert.ok(holds(await w.call()));
});
test('a double tap is one strip, five a day from one connection, and tomorrow is another day', async (t) => {
  const w = world(t); assert.equal((await w.glue('Sam', 'once')).status, 201); const twice = await w.glue('Sam', 'once'); assert.equal(twice.status, 200); assert.equal(twice.strip.n, 1);
  for (let i = 1; i < STRIPS_A_DAY; i++) assert.equal((await w.glue('Sam', `again ${i}`)).status, 201);
  const no = await w.glue('Sam', 'one more'); assert.equal(no.status, 429); assert.equal(no.why, 'slow');
  assert.equal((await w.glue('Pat', 'from somewhere else', '198.51.100.9')).status, 201);
  w.clock += 86_400_000; assert.equal((await w.glue('Sam', 'good morning')).status, 201); assert.ok(holds(await w.call()));
});
test('what won’t go on: links, addresses, scams, slurs, our name, nothing at all', async (t) => {
  const w = world(t);
  for (const [name, line, why] of [['Sam', 'see example.com', 'words'], ['Sam', 'So11111111111111111111111111111111111111112', 'words'], ['Sam', '0x676ac0931de1ae311c47f3fa2f3f653e668c186e', 'words'], ['Sam', 'free airdrop, dm me', 'words'], ['office noun', 'hello', 'words'], ['The Office', 'hello', 'words'], ['Sam', '$COIN to the top', 'words'], ['', 'hello', 'name'], ['Sam', '   ', 'line'], ['Sam', 'x'.repeat(71), 'line'], ['x'.repeat(25), 'hello', 'name'], ['Sam', 7, 'line']]) { const r = await w.post({ name, line }); assert.equal(r.why, why, `${name} / ${line}`); assert.equal(r.status, 400); }
  assert.equal((await w.call()).long, 1); assert.deepEqual(readStrip({ name: ' Sam\n', line: 'two\u202e  words' }), { ok: true, name: 'Sam', line: 'two words' }); assert.equal(readStrip({ name: 'Sam', line: '🎄' }).ok, true);
});
test('a strip can be turned round, and the chain still holds', async (t) => {
  const w = world(t); for (let i = 1; i < 5; i++) await w.glue('Sam', `strip ${i}`); w.hidden = [2]; w.clock += 400_000;
  const r = await w.call(); assert.deepEqual(r.strips[2].slice(2, 4), ['', '']); assert.equal(r.strips[2][5], 1); assert.ok(holds(r)); assert.doesNotMatch(JSON.stringify(r), /strip 2/);
});
test('reports count once each, only for strips that exist, and always say ok', async (t) => {
  const w = world(t); await w.glue('Sam', 'hello');
  for (const [n, ip] of [[1, '203.0.113.5'], [1, '203.0.113.5'], [1, '203.0.113.6'], [9, '203.0.113.5'], [0, '203.0.113.5'], ['1', '203.0.113.5']]) assert.equal((await w.post({ do: 'report', n }, ip)).ok, true);
  assert.deepEqual(await store.reported(w.db), [[1, 2]]);
});
test('a long chain comes in pages that still fit together', async (t) => {
  const w = world(t); await store.ensureSchema(w.db); let e = await store.end(w.db);
  for (let i = 0; i < PAGE + 20; i++) { const s = { n: e.n + 1, prev: e.print, at: e.at + 1, name: 'Sam', line: `strip ${i}` }; s.print = await fingerprint(s); w.db.sqlite.prepare('INSERT INTO paper_strips (n, prev, print, at, name, line) VALUES (?, ?, ?, ?, ?, ?)').run(s.n, s.prev, s.print, s.at, s.name, s.line); e = s; }
  const new_ = await w.call(); assert.equal(new_.long, PAGE + 21); assert.equal(new_.strips.length, PAGE); assert.ok(holds(new_));
  const old = await w.call(`?before=${new_.strips[0][0]}`); assert.equal(old.strips[0][0], 0); assert.equal(old.strips.at(-1)[4], new_.start); let prev = old.start; for (const [n, at, name, line, print] of old.strips) { assert.equal(print, sha([prev, n, at, name, line].join('\n'))); prev = print; }
});
test('odd requests get a plain no', async (t) => {
  const w = world(t);
  assert.equal((await w.call('', { method: 'OPTIONS' })).status, 204); assert.equal((await w.call('', { method: 'DELETE' })).status, 405); assert.equal((await w.call('?before=x')).status, 400);
  assert.equal((await w.call('', { method: 'POST', body: '{}' })).status, 415); assert.equal((await w.call('', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: 'nope' })).why, 'do');
  assert.equal((await w.post({ do: 'delete', n: 1 })).why, 'do'); assert.equal((await w.post({ name: 'Sam', line: 'x'.repeat(2000) })).status, 413); assert.equal((await w.post({ name: 'Sam', line: 'hello' }, '203.0.113.1', {})).status, 503);
  assert.match((await w.call()).headers.get('Cache-Control'), /max-age=8/);
});

test('the Discord command and the page glue to the same chain', async (t) => {
  const w = world(t);
  const { command } = await import('../functions/_lib/discord-machine.mjs');
  const glue = async (who, strip) => { await store.ensureSchema(w.db); return store.glue(w.db, who, strip); };
  const ask = (line) => command({ member: { user: { id: '123456789012345678' } }, data: { name: 'glue', options: [{ name: 'line', value: line }, { name: 'name', value: 'ann' }] } }, { glue });
  assert.match((await ask('one')).data.embeds[0].title, /^strip 1\./);
  assert.match((await ask('two')).data.embeds[0].title, /^strip 2\./);
  const all = await store.strips(w.db);
  assert.deepEqual(all.strips.slice(1).map((s) => [s[2], s[3]]), [['ann', 'one'], ['ann', 'two']]);
  for (let i = 3; i <= STRIPS_A_DAY; i++) await ask(`n${i}`);
  assert.equal((await ask('too many')).data.flags, 64);
});
