import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer as createHttp } from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { createServer } from 'vite';

const root = new URL('../', import.meta.url);
const SECRET = `0x${'1'.repeat(64)}`, A = '0x00000000000000000000000000000000000000a1', B = '0x00000000000000000000000000000000000000b2', C = '0x00000000000000000000000000000000000000c3';
const HELLO = '0x1fda96405dd8ee22631abcf4f61282eae802012f', MAKER = '0x676ac0931de1ae311c47f3fa2f3f653e668c186e';
const LOW = async () => 100_000_000n, HIGH = async () => 9_000_000_000n;

class D1 {
  constructor(sql) { this.db = new DatabaseSync(':memory:'); this.db.exec('PRAGMA foreign_keys = ON'); for (const s of sql) this.db.exec(s); }
  prepare(sql) {
    const db = this.db; let args = [];
    const s = { bind(...v) { args = v; return s; }, async first() { return db.prepare(sql).get(...args) ?? null; }, async all() { return { results: db.prepare(sql).all(...args) }; }, async run() { return db.prepare(sql).run(...args); } };
    return s;
  }
  async batch(list) { const out = []; for (const s of list) out.push(await s.run()); return out; }
}
class KV { values = new Map(); async get(k) { return this.values.get(k) ?? null; } async put(k, v) { this.values.set(k, v); } async delete(k) { this.values.delete(k); } }
function chain(over = {}) {
  const c = {
    address: MAKER, sent: [], down: false,
    async snapshot() { return { address: MAKER, tokenBalance: 1_000_000, ethBalance: '0.003', decimals: 18, lowGas: false, lowGasWarning: true, ...over }; },
    async prepare(to, amount) { await new Promise((r) => setTimeout(r, 5)); const n = c.sent.length + 1; c.sent.push({ to, amount }); return { nonce: n, txHash: `0x${String(n).padStart(64, '0')}`, signedTx: `0x02${n}` }; },
    async broadcast() { if (c.down) throw new Error('timeout'); return '0x'; },
    async probe() { return { mined: false, known: true, nonceConsumed: false }; },
  };
  return c;
}

const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
test.after(() => server.close());
const { handleDoor, DOORS, connection } = await server.ssrLoadModule('/functions/api/faucet/[slug]/door.ts');
const claims = await server.ssrLoadModule('/functions/api/faucet/_claims.ts');
const { getFaucet } = await server.ssrLoadModule('/src/lib/faucet.ts');
const sql = await Promise.all(['0001_init', '0009_faucet_claims', '0010_faucet_signed_tx'].map((f) => readFile(new URL(`migrations/auth/${f}.sql`, root), 'utf8')));

function setup(over = {}, tank = {}) {
  const env = { AUTH_DB: new D1(sql), PC_RATES_KV: new KV(), HELLO_FAUCET_SECRET_KEY: SECRET, ...over }, c = chain(tank);
  const opt = { chainFactory: async () => c, gas: LOW };
  const ask = async (method, address, ip = '1.1.1.1', more = {}) => {
    const url = `https://pointcast.xyz/api/faucet/hello/door${method === 'GET' && address ? `?address=${address}` : ''}`;
    const res = await handleDoor(new Request(url, { method, headers: { 'cf-connecting-ip': ip, 'content-type': 'application/json' }, ...(method === 'POST' ? { body: typeof address === 'string' ? JSON.stringify({ address }) : address.raw } : {}) }), env, more.slug ?? 'hello', { ...opt, ...more });
    return { status: res.status, headers: res.headers, ...(res.status === 204 ? {} : await res.json()) };
  };
  return { env, c, ask, rows: () => env.AUTH_DB.db.prepare('SELECT * FROM faucet_claims ORDER BY created_at').all() };
}

test('an address gets 250, once, and asking again shows the same send', async () => {
  const { c, ask, rows } = setup();
  const one = await ask('POST', A);
  assert.deepEqual([one.status, one.state, one.amount], [200, 'sent', 250]);
  assert.deepEqual(c.sent, [{ to: A, amount: 250 }]);
  const two = await ask('POST', A.toUpperCase().replace('0X', '0x')), three = await ask('GET', A);
  assert.equal(two.tx, one.tx); assert.equal(three.tx, one.tx); assert.equal(three.state, 'sent');
  assert.equal(c.sent.length, 1); assert.equal(rows().length, 1); assert.equal(rows()[0].via, 'door');
});

test('ten at once for one address is still one send', async () => {
  const { c, ask, rows } = setup();
  const all = await Promise.all(Array.from({ length: 10 }, (_, i) => ask('POST', A, `9.9.9.${i}`)));
  assert.equal(c.sent.length, 1); assert.equal(rows().length, 1); assert.ok(all.every((r) => r.ok));
  assert.equal((await ask('GET', A)).state, 'sent');
});

test('two people at once both get one, the second maybe a moment later', async () => {
  const { c, ask } = setup();
  await Promise.all([ask('POST', A, '1.1.1.1'), ask('POST', B, '2.2.2.2')]);
  await ask('GET', A); await ask('GET', B);
  assert.equal((await ask('GET', A)).state, 'sent'); assert.equal((await ask('GET', B)).state, 'sent');
  assert.deepEqual(c.sent.map((s) => s.to).sort(), [A, B]);
});

test('no address, a typo, nobody, the coin itself and its own wallet are all turned away', async () => {
  const { c, ask, rows } = setup();
  for (const bad of ['', 'hello', '0x123', '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA9604', '0xD8da6BF26964aF9D7eEd9e03E53415D37aA96045', `0x${'0'.repeat(40)}`, HELLO, MAKER, 'GTyoNE5qxRov55ibE4z6Gd9yvztVcb4PUNhnETcwHHpF', { raw: 'nope' }, { raw: 'null' }]) assert.equal((await ask('POST', bad)).why, 'address', String(bad));
  assert.equal(c.sent.length, 0); assert.equal(rows().length, 0);
});

test('when gas is high people wait in line, and go when it drops', async () => {
  const { c, ask } = setup();
  assert.equal((await ask('POST', A, '1.1.1.1', { gas: HIGH })).state, 'line');
  assert.equal((await ask('GET', A, '1.1.1.1', { gas: async () => null })).state, 'line');
  assert.equal(c.sent.length, 0);
  assert.equal((await ask('GET', A)).state, 'sent'); assert.equal(c.sent.length, 1);
});

test('somebody else asking moves the line along', async () => {
  const { env, c, ask } = setup();
  await ask('POST', A, '1.1.1.1', { gas: HIGH });
  env.AUTH_DB.db.prepare("UPDATE faucet_claims SET created_at = '2026-01-01T00:00:00.000Z'").run();
  const jobs = [];
  await ask('POST', B, '2.2.2.2', { waitUntil: (p) => jobs.push(p) }); await Promise.all(jobs);
  assert.deepEqual(c.sent.map((s) => s.to), [B, A]);
});

test('a send the network never answered is not sent twice', async () => {
  const { c, ask } = setup(); c.down = true;
  const one = await ask('POST', A);
  assert.equal(one.state, 'sending'); assert.ok(one.tx);
  c.down = false;
  await ask('GET', A); await ask('POST', A);
  assert.equal(c.sent.length, 1);
});

test('an empty tank promises nobody anything', async () => {
  for (const tank of [{ lowGas: true }, { tokenBalance: 100 }]) {
    const { ask, rows } = setup({}, tank);
    const r = await ask('POST', A); assert.deepEqual([r.status, r.why], [503, 'dry']); assert.equal(rows().length, 0);
  }
});

test('so many a day, so many a person, and neither touches the signed-in faucet', async () => {
  const { env, ask } = setup(), was = DOORS.hello.aDay;
  try {
    DOORS.hello.aDay = 2;
    assert.equal((await ask('POST', A, '1.1.1.1')).state, 'sent'); assert.equal((await ask('POST', B, '2.2.2.2')).state, 'sent');
    assert.deepEqual([(await ask('POST', C, '3.3.3.3')).why, (await ask('GET', A)).state], ['today', 'sent']);
    const sum = await ask('GET'); assert.deepEqual([sum.amount, sum.today, sum.left, sum.sent], [250, 2, 0, 2]);
    const seen = await claims.getPublicFaucetClaims(env.AUTH_DB, getFaucet('hello'), { cap: 50, configured: true });
    assert.deepEqual([seen.claimedToday, seen.remainingToday, seen.deliveredTotal], [0, 50, 500]);
  } finally { DOORS.hello.aDay = was; }
  const two = setup(); let last;
  for (let i = 1; i <= 5; i++) last = await two.ask('POST', `0x${String(i).padStart(40, 'd')}`, '7.7.7.7');
  assert.deepEqual([last.status, last.why], [429, 'slow']);
});

test('shut, no key, no such faucet, other pages', async () => {
  assert.equal((await setup({ FAUCET_DOOR: 'closed' }).ask('POST', A)).why, 'closed');
  assert.equal((await setup({ HELLO_FAUCET_SECRET_KEY: undefined }).ask('POST', A)).why, 'closed');
  const { ask } = setup();
  assert.equal((await ask('POST', A, '1.1.1.1', { slug: 'fishclub' })).status, 404); assert.equal((await ask('POST', A, '1.1.1.1', { slug: 'constructor' })).status, 404);
  assert.equal((await ask('DELETE')).status, 405); const o = await ask('OPTIONS'); assert.equal(o.status, 204); assert.equal(o.headers.get('access-control-allow-origin'), '*');
  assert.equal((await ask('GET', C)).state, 'none');
});

test('one connection can\'t take the day by asking many times at once', async () => {
  const { c, ask, rows } = setup();
  const all = await Promise.all(Array.from({ length: 20 }, (_, i) => ask('POST', `0x${String(i + 1).padStart(40, 'e')}`, `2001:db8:1:2${String(i).padStart(2, '0')}::${i + 1}`)));
  assert.equal(rows().length, 4); assert.ok(c.sent.length <= 4); assert.equal(all.filter((r) => r.why === 'slow').length, 16);
  assert.equal(connection('2001:DB8:1:200::1'), connection('2001:0db8:0001:02ff:aaaa:bbbb:cccc:dddd')); assert.notEqual(connection('2001:db8:1:200::1'), connection('2001:db8:1:300::1'));
  assert.deepEqual(['1.2.3.4', '::ffff:1.2.3.4', '::1', ''].map(connection), ['1.2.3.4', '1.2.3.4', '0000:0000:0000:00', 'nobody']);
});

test('a try that got nothing doesn\'t use up one of the four, and nobody\'s address is kept', async () => {
  const { env, ask, c } = setup(); const was = c.snapshot; c.snapshot = async () => ({ ...(await was()), lowGas: true });
  for (let i = 1; i <= 6; i++) assert.equal((await ask('POST', `0x${String(i).padStart(40, 'f')}`, '8.8.4.4')).why, 'dry');
  c.snapshot = was; assert.equal((await ask('POST', A, '8.8.4.4')).state, 'sent');
  assert.doesNotMatch(JSON.stringify(env.AUTH_DB.db.prepare('SELECT * FROM faucet_door_people').all()), /8\.8\.4\.4/);
});

test('closing the page doesn\'t stop a send', async () => {
  const { c, ask } = setup(), jobs = [];
  await ask('POST', A, '1.1.1.1', { waitUntil: (p) => jobs.push(p) });
  assert.ok(jobs.length >= 2, 'the send itself is handed to waitUntil'); await Promise.all(jobs); assert.equal(c.sent.length, 1);
});

test('a send that stopped halfway is picked up by the next visitor, once it\'s old enough to be sure', async () => {
  const { env, c, ask, rows } = setup();
  await ask('POST', A, '1.1.1.1', { gas: HIGH });
  const at = (min) => env.AUTH_DB.db.prepare("UPDATE faucet_claims SET status = 'submitting', tx_hash = NULL, created_at = '2026-01-01T00:00:00.000Z', delivered_at = ?").run(new Date(Date.now() - min * 60_000).toISOString());
  const look = async () => { const jobs = []; await ask('GET', undefined, '2.2.2.2', { waitUntil: (p) => jobs.push(p) }); await Promise.all(jobs); };
  at(12); await look(); assert.equal(c.sent.length, 0); assert.equal(rows()[0].status, 'submitting');
  at(31); await look(); assert.equal(c.sent.length, 1); assert.equal(rows()[0].status, 'delivered');
});

test('a node having a bad moment isn\'t the same as a send that isn\'t there', async () => {
  let bad = true; const hash = `0x${'a'.repeat(64)}`;
  const node = createHttp((req, res) => { let b = ''; req.on('data', (x) => b += x).on('end', () => {
    const one = (q) => q.method === 'eth_getTransactionCount' ? { jsonrpc: '2.0', id: q.id, result: '0x9' } : bad ? { jsonrpc: '2.0', id: q.id, error: { code: -32005, message: 'limit exceeded' } } : { jsonrpc: '2.0', id: q.id, result: null };
    const q = JSON.parse(b); res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(Array.isArray(q) ? q.map(one) : one(q))); }); });
  await new Promise((r) => node.listen(0, '127.0.0.1', r));
  try {
    const real = await claims.createViemFaucetChain(SECRET, `http://127.0.0.1:${node.address().port}`, getFaucet('hello'));
    await assert.rejects(real.probe(hash, 3)); bad = false;
    assert.deepEqual(await real.probe(hash, 3), { mined: false, known: false, nonceConsumed: true });
  } finally { node.close(); }
});

test('when one node doesn\'t pick up the next one does, and when none do it says busy, not closed', async () => {
  const word = (n) => `0x${BigInt(n).toString(16).padStart(64, '0')}`; let calls = 0;
  const up = (answer) => new Promise((done) => { const s = createHttp((req, res) => { let b = ''; req.on('data', (x) => b += x).on('end', () => answer(JSON.parse(b), res)); }); s.listen(0, '127.0.0.1', () => done(s)); });
  const dead = await up((q, res) => { calls++; res.statusCode = 503; res.end('no'); });
  const live = await up((q, res) => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify({ jsonrpc: '2.0', id: q.id, result: q.method === 'eth_getBalance' ? word(3n * 10n ** 15n) : q.params[0].data.startsWith('0x313ce567') ? word(18) : word(900n * 10n ** 18n) })); });
  try {
    const at = (s) => `http://127.0.0.1:${s.address().port}`, c = await claims.createViemFaucetChain(SECRET, `${at(dead)}, ${at(live)}`, getFaucet('hello'));
    const tank = await c.snapshot(); assert.deepEqual([tank.tokenBalance, tank.ethBalance, tank.lowGas], [900, '0.003', false]); assert.ok(calls > 0);
  } finally { dead.close(); live.close(); }
  const { env, rows } = setup(); const res = await handleDoor(new Request('https://pointcast.xyz/api/faucet/hello/door', { method: 'POST', headers: { 'cf-connecting-ip': '1.1.1.1' }, body: JSON.stringify({ address: A }) }), env, 'hello', { chainFactory: async () => { throw new Error('nobody home'); }, gas: LOW });
  assert.deepEqual([res.status, (await res.json()).why, rows().length], [503, 'busy', 0]);
});

