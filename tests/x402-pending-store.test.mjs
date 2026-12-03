import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import {
  X402_PENDING_COOLDOWN_MS,
  X402_PENDING_LEASE_MS,
  assertPendingReceiptStore,
  claimX402Pending,
  completeX402Pending,
  getX402Pending,
  releaseX402Pending,
  saveX402Pending,
} from '../functions/_lib/x402-pending-store.ts';
import {
  X402_CHAIN_ID,
  X402_DEFAULT_ASSET,
  X402_DEFAULT_FACILITATOR,
  X402_DEFAULT_PAY_TO,
  X402_NETWORK,
  X402_RECEIPT_SPEC,
  X402_TREASURY_AGENT_ID,
  buildCanonicalReceiptPayload,
  signCanonicalPayload,
} from '../src/lib/x402.ts';

const migration = readFileSync(new URL('../migrations/auth/0036_x402_standalone_pending.sql', import.meta.url), 'utf8');
const TX = '0x' + 'ab'.repeat(32);
const OTHER_TX = '0x' + 'de'.repeat(32);
const PAYER = '0x' + '12'.repeat(20);
const OTHER_ADDRESS = '0x' + '34'.repeat(20);
const TERMS = {
  asset: X402_DEFAULT_ASSET.toLowerCase(),
  payTo: X402_DEFAULT_PAY_TO,
  facilitator: X402_DEFAULT_FACILITATOR,
  mode: 'live',
  requestHash: 'cd'.repeat(32),
};
const OBSERVATION = {
  schema: 'pointcast.x402-settlement-observation/v1',
  outcome: 'pending',
  transaction: TX,
  network: X402_NETWORK,
  payer: PAYER,
  amount: '10000',
  errorReason: 'settlement_pending',
  facilitatorStatus: 200,
};

function setup(context, migrated = true) {
  const sqlite = new DatabaseSync(':memory:');
  context.after(() => sqlite.close());
  if (migrated) sqlite.exec(migration);
  const db = {
    prepare(sql) {
      const statement = sqlite.prepare(sql);
      return {
        async first() { return statement.get() ?? null; },
        bind(...values) {
          return { async first() { return statement.get(...values) ?? null; } };
        },
      };
    },
  };
  return { db, sqlite };
}

async function signedReceipt(settlementFields = {}, receiptFields = {}) {
  const key = await crypto.subtle.generateKey('Ed25519', true, ['sign', 'verify']);
  const publicKey = Buffer.from(await crypto.subtle.exportKey('raw', key.publicKey)).toString('base64');
  const receipt = {
    id: 'x402-' + TX.slice(2, 14),
    timestamp: '2026-12-01T12:00:00.000Z',
    type: 'RECEIPT',
    receipt_schema: X402_RECEIPT_SPEC,
    request_hash: TERMS.requestHash,
    action_result: { status: 'settled' },
    resource_id: TX,
    spend: { mode: 'live', status: 'settled' },
    settlement: {
      rail: 'x402', x402_version: 2, scheme: 'exact', network: X402_NETWORK, chain_id: X402_CHAIN_ID,
      asset: TERMS.asset, amount_units: OBSERVATION.amount, payer: PAYER, pay_to: TERMS.payTo,
      tx: TX, facilitator: TERMS.facilitator, ...settlementFields,
    },
    verify: { endpoint: 'https://pointcast.xyz/api/x402/verify' },
    ...receiptFields,
  };
  receipt.receipt_payload = buildCanonicalReceiptPayload(receipt);
  receipt.receipt_signature = {
    alg: 'EdDSA', key_type: 'OKP', crv: 'Ed25519', kid: X402_TREASURY_AGENT_ID,
    value: await signCanonicalPayload(receipt.receipt_payload, key.privateKey),
  };
  return { receipt, publicKey };
}

test('asserts the D1 binding and full migration exist without inserting a row', async (context) => {
  const { db, sqlite } = setup(context, false);
  await assert.rejects(assertPendingReceiptStore(undefined), /x402-pending-store-unavailable/);
  await assert.rejects(assertPendingReceiptStore(db), /x402-pending-store-unavailable/);
  sqlite.exec(migration);
  await assertPendingReceiptStore(db);
  assert.equal(await getX402Pending(db, TX), null);
});

test('saves canonical evidence without protocol extras and deduplicates simultaneous observations', async (context) => {
  const { db, sqlite } = setup(context);
  const first = saveX402Pending(db, { ...OBSERVATION, paymentSignature: 'never store' }, {
    ...TERMS, asset: X402_DEFAULT_ASSET, facilitator: X402_DEFAULT_FACILITATOR + '/',
    authorization: 'never store',
  }, 1000);
  const identical = saveX402Pending(db, OBSERVATION, TERMS, 2000);
  const conflict = assert.rejects(
    saveX402Pending(db, { ...OBSERVATION, amount: '20000' }, { ...TERMS, payTo: OTHER_ADDRESS }, 2001),
    /x402-pending-conflict/,
  );
  const record = {
    observation: OBSERVATION, terms: TERMS, createdAt: 1000, updatedAt: 1000, retryAt: 0, receipt: null,
  };
  assert.deepEqual(await first, record);
  assert.deepEqual(await identical, record);
  await conflict;
  assert.deepEqual(await getX402Pending(db, TX.toUpperCase()), record);
  assert.equal(sqlite.prepare('SELECT COUNT(*) AS count FROM x402_standalone_pending').get().count, 1);
  assert.throws(() => sqlite.exec("UPDATE x402_standalone_pending SET amount_units = '9'"), /immutable/);
});

test('rejects noncanonical or nonlive evidence and leaves absent hashes unclaimable', async (context) => {
  const { db } = setup(context);
  for (const [observation, terms] of [
    [{ ...OBSERVATION, transaction: TX.toUpperCase() }, TERMS],
    [{ ...OBSERVATION, outcome: 'settled', errorReason: null }, TERMS],
    [{ ...OBSERVATION, network: 'eip155:1' }, TERMS],
    [{ ...OBSERVATION, facilitatorStatus: 500 }, TERMS],
    [{ ...OBSERVATION, amount: '00001' }, TERMS],
    [OBSERVATION, { ...TERMS, mode: 'test' }],
    [OBSERVATION, { ...TERMS, facilitator: 'https://facilitator.test/?token=private' }],
    [OBSERVATION, { ...TERMS, facilitator: 'https://user:private@facilitator.test/' }],
    [OBSERVATION, { ...TERMS, requestHash: 'unknown' }],
  ]) await assert.rejects(saveX402Pending(db, observation, terms, 1000), /x402-pending-invalid/);
  assert.equal(await getX402Pending(db, TX), null);
  assert.equal(await claimX402Pending(db, OTHER_TX, 1000), null);
  assert.equal(await getX402Pending({ prepare() { assert.fail('query for malformed hash'); } }, 'bad hash'), null);
});

test('claims once, holds a cooldown after release, and fences stale lease holders', async (context) => {
  const { db } = setup(context);
  await saveX402Pending(db, OBSERVATION, TERMS, 1000);
  const [first, contended] = await Promise.all([
    claimX402Pending(db, TX, 2000),
    claimX402Pending(db, TX, 2000),
  ]);
  assert.equal(first.record.retryAt, 2000 + X402_PENDING_LEASE_MS);
  assert.equal(first.record.updatedAt, 2000);
  assert.equal(contended, null);
  assert.equal(await releaseX402Pending(db, TX, 'a different holder', 3000), false);
  assert.equal(await releaseX402Pending(db, TX, first.token, 3000), true);
  const cooldownEnd = 3000 + X402_PENDING_COOLDOWN_MS;
  assert.equal((await getX402Pending(db, TX)).retryAt, cooldownEnd);
  assert.equal(await claimX402Pending(db, TX, cooldownEnd - 1), null);
  const second = await claimX402Pending(db, TX, cooldownEnd);
  const expiry = second.record.retryAt;
  assert.equal(await releaseX402Pending(db, TX, second.token, expiry), false);
  const third = await claimX402Pending(db, TX, expiry);
  assert.notEqual(third.token, second.token);
  assert.equal(await releaseX402Pending(db, TX, second.token, expiry + 1), false);
  const { receipt, publicKey } = await signedReceipt();
  assert.equal(await completeX402Pending(db, TX, second.token, receipt, expiry + 1, publicKey), false);
  assert.equal(await completeX402Pending(db, TX, third.token, receipt, expiry + 1, publicKey), true);
});

test('persists one verified standalone receipt and rejects wrong terms, signers, and extra payload material', async (context) => {
  const { db, sqlite } = setup(context);
  await saveX402Pending(db, OBSERVATION, TERMS, 1000);
  const claim = await claimX402Pending(db, TX, 2000);
  for (const [settlement, receiptFields] of [
    [{ payer: OTHER_ADDRESS }, {}],
    [{ amount_units: '20000' }, {}],
    [{ asset: OTHER_ADDRESS }, {}],
    [{ pay_to: OTHER_ADDRESS }, {}],
    [{ facilitator: 'https://elsewhere.test' }, {}],
    [{ tx: OTHER_TX }, {}],
    [{}, { request_hash: 'ef'.repeat(32) }],
    [{}, { action: 'cabinet_collect' }],
    [{}, { paymentSignature: 'never store' }],
    [{}, { verify: { endpoint: { authorization: 'never store' } } }],
  ]) {
    const { receipt, publicKey } = await signedReceipt(settlement, receiptFields);
    assert.equal(await completeX402Pending(db, TX, claim.token, receipt, 3000, publicKey), false);
  }
  const { receipt, publicKey } = await signedReceipt();
  assert.equal(await completeX402Pending(db, TX, claim.token, receipt, 3000), false);
  assert.equal((await getX402Pending(db, TX)).receipt, null);
  assert.equal(await completeX402Pending(db, TX, claim.token, receipt, claim.record.retryAt, publicKey), false);
  const completions = await Promise.all([
    completeX402Pending(db, TX, claim.token, receipt, 3000, publicKey),
    completeX402Pending(db, TX, claim.token, receipt, 3000, publicKey),
  ]);
  assert.deepEqual(completions.sort(), [false, true]);
  assert.deepEqual((await getX402Pending(db, TX)).receipt, receipt);
  assert.equal((await getX402Pending(db, TX)).retryAt, 0);
  assert.equal(await claimX402Pending(db, TX, 4000), null);
  assert.equal(await releaseX402Pending(db, TX, claim.token, 4000), false);
  assert.throws(() => sqlite.exec('UPDATE x402_standalone_pending SET receipt_json = NULL'), /write-once/);
});
