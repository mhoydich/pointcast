import assert from 'node:assert/strict';
import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import test from 'node:test';

import { onRequestPost } from '../functions/api/auth/solana.ts';
import { readSessionFromRequest } from '../functions/api/auth/session.ts';

const ORIGIN = 'https://pointcast.xyz';
const ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

function base58(bytes) {
  let value = BigInt(`0x${Buffer.from(bytes).toString('hex')}`);
  let text = '';
  while (value > 0n) { text = ALPHABET[Number(value % 58n)] + text; value /= 58n; }
  for (const byte of bytes) { if (byte !== 0) break; text = `1${text}`; }
  return text;
}
function wallet() {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  return { address: base58(Buffer.from(publicKey.export({ format: 'jwk' }).x, 'base64url')), privateKey };
}
function kv() {
  const values = new Map();
  return { values, USERS: {
    async get(key, type) { const v = values.get(key) ?? null; return v !== null && type === 'json' ? JSON.parse(v) : v; },
    async put(key, value) { values.set(key, value); },
    async delete(key) { values.delete(key); },
  } };
}
function login(w, over = {}, extra = '') {
  const fields = { Address: w.address, Origin: ORIGIN, 'Issued At': new Date().toISOString(), Nonce: randomUUID(), ...over };
  const message = ['PointCast Solana Login', ...Object.entries(fields).map(([k, v]) => `${k}: ${v}`)].join('\n') + extra;
  return { provider: 'phantom', address: w.address, message, signature: sign(null, Buffer.from(message), w.privateKey).toString('base64') };
}
const post = (env, body, cookie) => onRequestPost({ env, waitUntil() {}, request: new Request(`${ORIGIN}/api/auth/solana`, {
  method: 'POST', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: typeof body === 'string' ? body : JSON.stringify(body),
}) });
const reason = async (response) => [response.status, (await response.json()).reason];

test('a signed sentence signs a Solana wallet in and opens a session', async () => {
  const env = kv(); const w = wallet();
  const response = await post(env, login(w));
  assert.equal(response.status, 200);
  const { user } = await response.json();
  assert.deepEqual(user.identities.map(({ provider, id }) => [provider, id]), [['phantom', w.address]]);
  const cookie = response.headers.get('set-cookie').split(';')[0];
  const current = await readSessionFromRequest(new Request(`${ORIGIN}/`, { headers: { cookie } }), env);
  assert.equal(current.user.userId, user.userId);

  const other = wallet();
  const linked = await (await post(env, login(other), cookie)).json();
  assert.equal(linked.user.userId, user.userId, 'a second wallet links to the signed-in account');
});

test('the same signature works once', async () => {
  const env = kv(); const body = login(wallet());
  assert.equal((await post(env, body)).status, 200);
  assert.deepEqual(await reason(await post(env, body)), [409, 'replayed-message']);
});

test('someone else’s address, an edited sentence and another site are refused, and nothing is stored', async () => {
  const env = kv(); const w = wallet(); const mallory = wallet();
  const forged = { ...login(w), signature: login(mallory).signature };
  assert.deepEqual(await reason(await post(env, forged)), [401, 'invalid-signature']);
  const good = login(w);
  assert.deepEqual(await reason(await post(env, { ...good, message: good.message.replace(/Nonce: ./, 'Nonce: z') })), [401, 'invalid-signature']);
  assert.deepEqual(await reason(await post(env, login(w, { Origin: 'https://evil.example' }))), [400, 'message-mismatch']);
  assert.deepEqual(await reason(await post(env, { ...good, address: mallory.address })), [400, 'message-mismatch']);
  assert.equal(env.values.size, 0);
});

test('old, repeated-field, wrong-chain and malformed messages are refused', async () => {
  const env = kv(); const w = wallet();
  assert.deepEqual(await reason(await post(env, login(w, { 'Issued At': new Date(Date.now() - 6 * 60_000).toISOString() }))), [400, 'stale-message']);
  assert.deepEqual(await reason(await post(env, login(w, {}, `\nAddress: ${w.address}`))), [400, 'bad-message-format']);
  assert.deepEqual(await reason(await post(env, login(w, { Nonce: 'short' }))), [400, 'bad-nonce']);
  const good = login(w);
  assert.deepEqual(await reason(await post(env, { ...good, message: good.message.replace('Solana', 'Tezos') })), [400, 'bad-message-format']);
  assert.deepEqual(await reason(await post(env, { ...good, address: `0${w.address.slice(1)}` })), [400, 'bad-address']);
  assert.deepEqual(await reason(await post(env, { ...good, signature: 'AAAA' })), [400, 'bad-signature']);
  assert.deepEqual(await reason(await post(env, 'null')), [400, 'missing-fields']);
  assert.deepEqual(await reason(await post(env, '{')), [400, 'bad-body']);
  assert.equal(env.values.size, 0);
});
