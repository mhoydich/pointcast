import assert from 'node:assert/strict';
import { createHash, generateKeyPairSync } from 'node:crypto';
import test from 'node:test';
import { createServer } from 'vite';

import { decodeBase64Json, encodeBase64Json } from '../src/lib/x402.ts';

const PAYER = '0x2222222222222222222222222222222222222222';

async function load() {
  const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
  const [oracle, lib] = await Promise.all([
    server.ssrLoadModule('/functions/api/agent/oracle.ts'),
    server.ssrLoadModule('/src/lib/paddle-oracle.ts'),
  ]);
  return { ...oracle, ...lib, close: () => server.close() };
}

function keypair() {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const spki = publicKey.export({ type: 'spki', format: 'der' });
  return {
    sk: privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64'),
    pk: spki.subarray(spki.length - 32).toString('base64'),
  };
}

function payFor(terms, nonce) {
  const accepted = terms.accepts[0];
  const now = Math.floor(Date.now() / 1000);
  return encodeBase64Json({
    x402Version: 2, accepted, resource: terms.resource, extensions: terms.extensions,
    payload: {
      signature: `0x${'11'.repeat(65)}`,
      permit2Authorization: {
        from: PAYER, permitted: { token: accepted.asset, amount: accepted.amount },
        spender: '0xB6FD384A0626BfeF85f3dBaf5223Dd964684B09E', nonce: String(nonce), deadline: String(now + 30),
        witness: { to: accepted.payTo, validAfter: String(now), extra: '0x' },
      },
    },
  });
}

// Minimal D1 covering the paid-intent + split statements the oracle path uses.
class DB {
  constructor() { this.intents = new Map(); this.splits = new Map(); }
  prepare(sql) {
    const db = this; const q = sql.replaceAll('paddle_watch_intents', 'paid_action_intents').replace(/\s+/gu, ' ').trim(); let a = [];
    return {
      bind(...args) { a = args; return this; },
      async first() {
        if (q.startsWith('SELECT id FROM paid_action_intents')) return [...db.intents.values()].find((r) => r.action === a[0] && r.idempotency_key === a[1]) ?? null;
        if (q.startsWith("UPDATE paid_action_intents SET status = 'succeeded'") && q.includes('RETURNING id')) {
          const row = db.intents.get(a[2]);
          if (!row || !['created', 'settlement_failed'].includes(row.status)) return null;
          Object.assign(row, { status: 'succeeded', result_json: a[0], updated_at: a[1] });
          return { id: row.id };
        }
        if (q.startsWith('UPDATE paid_action_intents') && q.includes('RETURNING id')) {
          const row = db.intents.get(a[1]);
          if (!row || !['created', 'settlement_failed'].includes(row.status)) return null;
          Object.assign(row, { status: 'settling', updated_at: a[0] }); return { id: row.id };
        }
        if (q.startsWith('SELECT action, amount_units')) return db.splits.get(a[0]) ?? null;
        if (q.startsWith('SELECT id, action, idempotency_key') && q.includes('WHERE id = ?')) return db.intents.get(a[0]) ?? null;
        if (q.startsWith('SELECT id, action, idempotency_key')) return [...db.intents.values()].find((r) => r.action === a[0] && r.idempotency_key === a[1]) ?? null;
        throw new Error(`first(): ${q}`);
      },
      async run() {
        if (q.startsWith('INSERT INTO paid_action_intents')) {
          const [id, action, key, hash, json, agentId, now] = a;
          if (![...db.intents.values()].some((r) => r.action === action && r.idempotency_key === key)) {
            db.intents.set(id, { id, action, idempotency_key: key, request_hash: hash, request_json: json, status: 'created', capacity_key: null, settlement_json: null, result_json: null, tx_hash: null, agent_id: agentId, error: null, created_at: now, updated_at: now });
          }
          return { meta: { changes: 1 } };
        }
        if (q.startsWith('UPDATE paid_action_intents')) {
          if (db.failOnStatus === a[0]) throw new Error('simulated write interruption');
          const row = db.intents.get(a[8]);
          if (row) Object.assign(row, { status: a[0], capacity_key: a[1] ?? row.capacity_key, settlement_json: a[2] ?? row.settlement_json, result_json: a[3] ?? row.result_json, tx_hash: a[4] ?? row.tx_hash, agent_id: a[5] ?? row.agent_id, error: a[6], updated_at: a[7] });
          return { meta: { changes: row ? 1 : 0 } };
        }
        if (q.startsWith('INSERT INTO splits')) {
          const [receipt_hash, action, amount_units, house_units, network_units, maker, maker_address, settled_at] = a;
          if (db.splits.has(receipt_hash)) return { meta: { changes: 0 } };
          db.splits.set(receipt_hash, { action, amount_units, house_units, network_units, maker, maker_address, settled_at });
          return { meta: { changes: 1 } };
        }
        throw new Error(`run(): ${q}`);
      },
    };
  }
}

const post = (body, headers = {}) => new Request('https://pointcast.xyz/api/agent/oracle', {
  method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, ...(body === undefined ? {} : { body: typeof body === 'string' ? body : JSON.stringify(body) }),
});

test('parseOracleQuery bounds input and requires a question or filter', async (t) => {
  const m = await load(); t.after(m.close);
  assert.match(m.parseOracleQuery({}), /ask something/);
  assert.match(m.parseOracleQuery({ q: 'x'.repeat(201) }), /200 characters/);
  assert.match(m.parseOracleQuery({ build: 'wood' }), /build must be/);
  assert.match(m.parseOracleQuery({ maxPrice: -4 }), /maxPrice/);
  assert.match(m.parseOracleQuery({ usap: 'yes' }), /usap/);
  assert.deepEqual(m.parseOracleQuery({ q: 'aurelius' }), { q: 'aurelius', maxPrice: null, build: null, thicknessMm: null, usap: null, year: null, limit: 3 });
});

test('answers are deterministic, filtered, and sourced', async (t) => {
  const m = await load(); t.after(m.close);
  const byName = m.answerOracle(m.parseOracleQuery({ q: 'Franklin Aurelius' }));
  assert.equal(byName.paddles[0].id, 'franklin-c45-aurelius');
  assert.ok(byName.paddles[0].sources.length > 0, 'every returned record carries sources');
  assert.deepEqual(m.answerOracle(m.parseOracleQuery({ q: 'Franklin Aurelius' })), byName);
  const cheap = m.answerOracle(m.parseOracleQuery({ maxPrice: 150, usap: true, limit: 5 }));
  for (const p of cheap.paddles) {
    assert.ok(p.listPriceUsd != null && p.listPriceUsd <= 150);
    assert.equal(p.status.usap, 'yes');
  }
  const none = m.answerOracle(m.parseOracleQuery({ q: 'zzzqqq nonexistent' }));
  assert.equal(none.matched, 0);
  assert.match(none.answer, /No paddle/);
  const q150 = m.parseOracleQuery({ maxPrice: 150 });
  assert.equal(m.previewOracle(q150).matched, m.answerOracle(q150).matched);
});

test('catalog links reach a free Paddle preview and a quote for the same resource', async (t) => {
  const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
  t.after(() => server.close());
  const { handleOraclesJson } = await server.ssrLoadModule('/functions/oracles.json.ts');
  const catalog = await (await handleOraclesJson({})).json();
  const { etherlink, base } = catalog.oracles.find((oracle) => oracle.id === 'paddles').endpoints;
  const loadRoute = (url) => server.ssrLoadModule(`/functions${new URL(url).pathname}.ts`);

  const previewRoute = await loadRoute(etherlink.preview);
  const preview = await previewRoute.onRequestGet({ request: new Request(etherlink.preview), env: {} });
  assert.equal(preview.status, 200);
  const sample = await preview.json();
  assert.equal(sample.preview, true);
  assert.ok(sample.matched > 0);
  assert.equal(sample.paddles, undefined);
  assert.ok(sample.note.includes(etherlink.url));

  assert.equal(etherlink.method, 'POST');
  const paidRoute = await loadRoute(etherlink.url);
  const quote = await paidRoute.onRequestPost({
    request: new Request(etherlink.url, { method: etherlink.method }), env: { AUTH_DB: new DB() },
  });
  assert.equal(quote.status, 402);
  const terms = decodeBase64Json(quote.headers.get('Payment-Required'));
  assert.equal(terms.resource.url, etherlink.url);
  assert.equal(terms.accepts[0].amount, '10000');

  const baseRoute = await loadRoute(base.url);
  const unavailable = await baseRoute.onRequestGet({ request: new Request(base.url), env: {} });
  assert.equal(unavailable.status, 503);
  assert.ok((await unavailable.json()).etherlink.includes(etherlink.url));
  const marine = catalog.oracles.find((oracle) => oracle.id === 'marine-layer');
  assert.equal(marine.endpoints.etherlink.preview, 'https://pointcast.xyz/api/agent/marine-layer?preview=1');
});

test('bare probes get a 402 quote; a paid question settles once and returns sourced records', async (t) => {
  const m = await load(); t.after(m.close);
  const kp = keypair();
  const db = new DB();
  const env = { AUTH_DB: db, X402_RECEIPT_SK: kp.sk, X402_MODE: 'test' };
  const opts = { expectedPublicKey: kp.pk };
  const realFetch = globalThis.fetch;
  let settles = 0;
  globalThis.fetch = async (input) => {
    assert.equal(String(input), 'https://exp-faci.bubbletez.com/settle');
    settles += 1;
    return Response.json({ success: true, transaction: `0x${'ab'.repeat(32)}`, network: 'eip155:42793', payer: PAYER });
  };
  try {
    const bareGet = await m.handleOracleGet(new Request('https://pointcast.xyz/api/agent/oracle'), env, opts);
    assert.equal(bareGet.status, 402);
    const barePost = await m.handleAgentOracle(post(undefined), env, opts);
    assert.equal(barePost.status, 402);
    const emptyPost = await m.handleAgentOracle(post(''), env, opts);
    assert.equal(emptyPost.status, 402);
    assert.equal((await m.handleAgentOracle(post('{nope'), env, opts)).status, 400);

    const body = { q: 'Franklin Aurelius' };
    const quote = await m.handleAgentOracle(post(body), env, opts);
    assert.equal(quote.status, 402);
    const terms = decodeBase64Json(quote.headers.get('Payment-Required'));
    assert.equal(terms.accepts[0].amount, '10000');

    const pay = payFor(terms, 7);
    const paid = await m.handleAgentOracle(post(body, { 'Payment-Signature': pay, 'Idempotency-Key': 'oracle-test-0001' }), env, opts);
    assert.equal(paid.status, 200);
    const json = await paid.json();
    assert.equal(json.result.answer.paddles[0].id, 'franklin-c45-aurelius');
    assert.ok(json.receipt);
    assert.equal(json.split.action, 'oracle');
    assert.equal(json.split.maker, 'paddle-register');

    const again = await m.handleAgentOracle(post(body, { 'Payment-Signature': pay, 'Idempotency-Key': 'oracle-test-0001' }), env, opts);
    assert.equal(again.status, 200);
    assert.equal((await again.json()).result.answer.paddles[0].id, 'franklin-c45-aurelius');
    assert.equal(settles, 1, 'idempotent retry never settles twice');
    assert.equal(db.splits.size, 1);

    const bad = await m.handleAgentOracle(post({ build: 'wood' }, { 'Payment-Signature': pay, 'Idempotency-Key': 'oracle-test-0002' }), env, opts);
    assert.equal(bad.status, 400);
    assert.equal(settles, 1, 'invalid questions are refused before settlement');

    const preview = await m.handleOracleGet(new Request('https://pointcast.xyz/api/agent/oracle?preview=1&maxPrice=150'), env, opts);
    assert.equal(preview.status, 200);
    const pj = await preview.json();
    assert.equal(typeof pj.matched, 'number');
    assert.equal(pj.paddles, undefined, 'free preview never returns records');
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('Etherlink Watch previews, quotes and delivers one exact window; empty windows stay free', async (t) => {
  const m = await load(); t.after(m.close);
  const kp = keypair();
  const db = new DB();
  const env = { AUTH_DB: db, X402_RECEIPT_SK: kp.sk, X402_MODE: 'test', X402_PADDLE_WATCH_ENABLED: 'true' };
  const opts = { expectedPublicKey: kp.pk };
  const body = { watch: 'rpm-jade', since: '2026-11-29' };
  const empty = { ...body, since: '2026-11-30' };
  const get = (query, headers) => new Request(`https://pointcast.xyz/api/agent/oracle?${query}`, { headers });
  const settle = t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(String(url), 'https://exp-faci.bubbletez.com/settle');
    return Response.json({ success: true, transaction: `0x${'ab'.repeat(32)}`, network: 'eip155:42793', payer: PAYER });
  });

  const qs = new URLSearchParams(body);
  const preview = await m.handleOracleGet(get('preview=1&' + qs), {}, opts);
  const summary = await preview.json();
  assert.equal(preview.status, 200);
  assert.equal(summary.state, 'published_changes');
  assert.equal(summary.matched, 1);
  assert.equal(summary.events, undefined);
  const pausedEnv = { ...env, X402_PADDLE_WATCH_ENABLED: undefined };
  for (const response of [await m.handleAgentOracle(post(body), pausedEnv, opts), await m.handleOracleGet(get(qs), pausedEnv, opts)]) {
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, 'watch_sales_paused');
  }
  const offer = await m.handleAgentOracle(post(body), env, opts);
  assert.equal(offer.status, 402);
  const terms = decodeBase64Json(offer.headers.get('Payment-Required'));
  assert.equal(terms.accepts[0].amount, '10000');
  const payment = { 'Payment-Signature': payFor(terms, 27) };
  const emptyPayment = { 'Payment-Signature': payFor(terms, 28) };
  for (const res of [
    await m.handleOracleGet(get('preview=1&' + new URLSearchParams(empty)), {}, opts),
    await m.handleOracleGet(get(new URLSearchParams(empty)), env, opts),
    await m.handleAgentOracle(post(empty), env, opts),
    await m.handleAgentOracle(post(empty, emptyPayment), env, opts),
  ]) {
    assert.equal(res.status, 200);
    assert.equal((await res.json()).state, 'no_published_changes');
    assert.equal(res.headers.has('Payment-Required'), false);
  }
  for (const invalid of [{ ...body, q: 'Jade' }, { watch: 'Jade', since: body.since }, { ...body, since: '2026-02-30' }]) {
    assert.equal((await m.handleAgentOracle(post(invalid, payment), env, opts)).status, 400);
  }
  assert.equal((await m.handleOracleGet(get(qs + '&watch=rpm-jade&preview=1'), env, opts)).status, 400);
  assert.equal((await m.handleOracleGet(get(qs, payment), env, opts)).status, 405);
  assert.equal((await m.handleAgentOracle(post(body, { ...payment, 'Idempotency-Key': 'other-order' }), env, opts)).status, 409);
  assert.equal((await m.handleAgentOracle(post(body, emptyPayment), env, opts)).status, 409);
  assert.equal(settle.mock.callCount(), 0);

  const paid = await m.handleAgentOracle(post(body, payment), env, opts);
  assert.equal(paid.status, 200);
  const packet = await paid.json();
  assert.equal(packet.result.answer.events[0].published, '2026-11-30');
  assert.equal(packet.result.answer.events[0].evidence.length, 4);
  assert.equal(packet.result.attestation.signed, true);
  const exactKey = createHash('sha256').update(payment['Payment-Signature']).digest('hex');
  const again = await m.handleAgentOracle(post(body, { ...payment, 'Idempotency-Key': exactKey }), pausedEnv, opts);
  assert.deepEqual((await again.json()).result, packet.result);
  assert.equal((await m.handleAgentOracle(post(empty, payment), env, opts)).status, 409);
  assert.equal(db.splits.size, 1);
  assert.equal(settle.mock.callCount(), 1);
});

test('an unavailable Watch register never initiates a payment, and a settled answer survives a restart', async (t) => {
  const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
  t.after(() => server.close());
  const { handleEtherlinkOracle, handleEtherlinkGet, handleBaseOracle, OracleUnavailable } = await server.ssrLoadModule('/functions/_lib/oracle-kit.ts');
  const { PADDLE_ORACLE } = await server.ssrLoadModule('/functions/_lib/oracles/paddles.ts');
  const offline = () => { throw new OracleUnavailable('register unavailable', 30); };
  const unavailableSpec = {
    ...PADDLE_ORACLE, preview: offline, answer: offline,
    conditionalOffer: { ...PADDLE_ORACLE.conditionalOffer, empty: offline },
  };
  const db = new DB();
  const kp = keypair();
  const opts = { expectedPublicKey: kp.pk };
  const env = { AUTH_DB: db, X402_RECEIPT_SK: kp.sk, X402_MODE: 'test', X402_PADDLE_WATCH_ENABLED: 'true', CDP_API_KEY_ID: 'watch-outage', CDP_API_KEY_SECRET: 'test-secret' };
  const query = { watch: 'rpm-jade', since: '2026-11-29' };
  const params = new URLSearchParams(query);
  const settle = t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(String(url), 'https://exp-faci.bubbletez.com/settle');
    return Response.json({ success: true, transaction: `0x${'bc'.repeat(32)}`, network: 'eip155:42793', payer: PAYER });
  });
  const offer = await handleEtherlinkOracle(PADDLE_ORACLE, post(query), env, opts);
  const terms = decodeBase64Json(offer.headers.get('Payment-Required'));
  const headers = { 'Payment-Signature': payFor(terms, 31) };
  for (const res of [
    await handleEtherlinkGet(unavailableSpec, new Request('https://pointcast.xyz/api/agent/oracle?preview=1&' + params), env, opts),
    await handleEtherlinkOracle(unavailableSpec, post(query, headers), env, opts),
    await handleBaseOracle(unavailableSpec, new Request('https://pointcast.xyz/api/oracle/paddles?' + params), env),
  ]) {
    assert.equal(res.status, 503);
    assert.equal(res.headers.get('Retry-After'), '30');
    const error = await res.json();
    assert.equal(error.code, 'oracle_unavailable');
    assert.equal(error.transactionSent, false);
  }
  assert.equal(settle.mock.callCount(), 0);
  // Interrupt the first worker after payment is durable but before delivery.
  db.failOnStatus = 'acting';
  await assert.rejects(handleEtherlinkOracle(PADDLE_ORACLE, post(query, headers), env, opts), /simulated write/);
  const row = [...db.intents.values()][0];
  assert.equal(row.status, 'settled');
  const snapshot = JSON.parse(row.settlement_json).oracleAnswer;
  assert.equal(snapshot.answer.matched, 1);
  db.failOnStatus = undefined;
  const recovered = await handleEtherlinkOracle(unavailableSpec, post(query, headers), { ...env, X402_PADDLE_WATCH_ENABLED: 'false' }, opts);
  assert.equal(recovered.status, 200);
  assert.deepEqual((await recovered.json()).result, snapshot);
  assert.equal(settle.mock.callCount(), 1);
  assert.equal(db.splits.size, 1);
});
