import assert from 'node:assert/strict';
import { createHash, generateKeyPairSync } from 'node:crypto';
import test from 'node:test';
import { handleReceiptRequest, signRecoveredX402Receipt } from '../functions/_lib/x402-gate.ts';
import { X402_NETWORK, X402_PROXY, decodeBase64Json, encodeBase64Json, verifyX402Receipt } from '../src/lib/x402.ts';

const endpoint = 'https://pointcast.xyz/api/x402/receipt';
const requestHash = createHash('sha256').update('GET\n/api/x402/receipt\n').digest('hex');
const terms = {
  asset: '0x' + 'aa'.repeat(20),
  payTo: '0x' + 'bb'.repeat(20),
  facilitator: 'https://facilitator.example/v2',
  mode: 'live',
  requestHash,
};
const observation = {
  schema: 'pointcast.x402-settlement-observation/v1',
  outcome: 'pending',
  transaction: '0x' + 'cc'.repeat(32),
  network: X402_NETWORK,
  payer: '0x' + 'dd'.repeat(20),
  amount: '2500000',
  errorReason: 'settlement_pending',
  facilitatorStatus: 202,
};

function signer() {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  return {
    env: { X402_RECEIPT_SK: privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64') },
    publicKey: publicKey.export({ type: 'spki', format: 'der' }).subarray(-32).toString('base64'),
  };
}

test('canonical pending callback captures frozen receipt terms before fallback recovery signs them', async (t) => {
  const { env, publicKey } = signer();
  const originalEnv = {
    ...env, X402_ASSET: terms.asset, X402_PAY_TO: terms.payTo,
    X402_PRICE_UNITS: observation.amount, X402_FACILITATOR_URL: terms.facilitator + '/',
  };
  const quote = await handleReceiptRequest(new Request(endpoint), originalEnv, publicKey);
  const required = decodeBase64Json(quote.headers.get('Payment-Required'));
  const accepted = required.accepts[0];
  const now = Math.floor(Date.now() / 1000);
  const payment = {
    x402Version: 2, accepted, resource: required.resource, extensions: required.extensions,
    payload: {
      signature: '0xab',
      permit2Authorization: {
        from: observation.payer, permitted: { token: terms.asset, amount: observation.amount },
        spender: X402_PROXY, nonce: '1', deadline: String(now + 45),
        witness: { to: terms.payTo, validAfter: String(now), extra: '0x' },
      },
    },
  };
  const settle = t.mock.method(globalThis, 'fetch', async () => Response.json({
    success: false, errorReason: observation.errorReason, transaction: observation.transaction,
    network: observation.network, payer: observation.payer, amount: observation.amount,
  }, { status: 202 }));
  let journal;
  const response = await handleReceiptRequest(new Request(endpoint, {
    headers: { 'Payment-Signature': encodeBase64Json(payment) },
  }), originalEnv, publicKey, {
    afterSettlementObserved: async (observed, snapshot) => {
      assert.ok(Object.isFrozen(snapshot));
      journal = { observed, snapshot };
    },
  });
  assert.equal(response.status, 202);
  assert.deepEqual(journal, { observed: observation, snapshot: terms });

  const receipt = await signRecoveredX402Receipt(env, journal.observed, journal.snapshot, publicKey);
  assert.equal(settle.mock.callCount(), 1, 'signing the archived terms never calls the facilitator');
  assert.equal(receipt.id, 'x402-' + observation.transaction.slice(2, 14));
  assert.equal(receipt.resource_id, observation.transaction);
  assert.equal(receipt.request_hash, requestHash);
  assert.deepEqual(receipt.action_result, { status: 'settled' });
  assert.equal(receipt.spend.mode, 'live');
  assert.equal(receipt.spend.amount_usd, 2.5);
  assert.equal(receipt.settlement.payer, observation.payer);
  assert.equal(receipt.settlement.amount_units, observation.amount);
  assert.equal(receipt.settlement.asset, terms.asset);
  assert.equal(receipt.settlement.pay_to, terms.payTo);
  assert.equal(receipt.settlement.facilitator, terms.facilitator);
  assert.equal((await verifyX402Receipt(receipt, publicKey)).valid, true);
});

test('recovery signing refuses a different resource, test mode, nonpending observation, or wrong treasury key', async () => {
  const { env, publicKey } = signer();
  await assert.rejects(signRecoveredX402Receipt(env, observation, { ...terms, requestHash: '0'.repeat(64) }, publicKey), /pending standalone/);
  await assert.rejects(signRecoveredX402Receipt(env, observation, { ...terms, mode: 'test' }, publicKey), /pending standalone/);
  await assert.rejects(signRecoveredX402Receipt({ ...env, X402_MODE: 'test' }, observation, terms, publicKey), /pending standalone/);
  await assert.rejects(signRecoveredX402Receipt(env, { ...observation, outcome: 'settled', errorReason: null }, terms, publicKey), /pending standalone/);
  await assert.rejects(signRecoveredX402Receipt(env, observation, terms, signer().publicKey), /public key/);
});
