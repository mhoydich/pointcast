import assert from 'node:assert/strict';
import { createHash, generateKeyPairSync } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';

import { decodeBase64Json, encodeBase64Json, verifyX402Receipt } from '../src/lib/x402.ts';
import { handleStandaloneReceipt } from '../functions/api/x402/receipt.ts';
import { handleReceiptByTransaction, reconcilePendingReceipt } from '../functions/api/x402/receipt/[txHash].ts';

const migration = readFileSync(new URL('../migrations/auth/0036_x402_standalone_pending.sql', import.meta.url), 'utf8');
const ENDPOINT = 'https://pointcast.xyz/api/x402/receipt';
const NETWORK = 'eip155:42793';
const TX = '0x' + '1a'.repeat(32);
const BLOCK = '0x' + '2a'.repeat(32);
const PAYER = '0x' + '3a'.repeat(20);
const PROXY = '0xB6FD384A0626BfeF85f3dBaf5223Dd964684B09E';
const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';

function setup(context, { migrated = true } = {}) {
  const sqlite = new DatabaseSync(':memory:');
  context.after(() => sqlite.close());
  if (migrated) sqlite.exec(migration);
  sqlite.exec('CREATE TABLE nouns_battler_records (tx_hash TEXT, status TEXT, result_json TEXT)');
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const expectedKey = publicKey.export({ type: 'spki', format: 'der' }).subarray(-32).toString('base64');
  const env = {
    X402_RECEIPT_SK: privateKey.export({ type: 'pkcs8', format: 'der' }).toString('base64'),
    AUTH_DB: {
      prepare(sql) {
        const sqliteStatement = sqlite.prepare(sql);
        function bind(...values) {
          return {
            bind,
            async first() { return sqliteStatement.get(...values) ?? null; },
            async all() { return { success: true, results: sqliteStatement.all(...values) }; },
            async run() {
              return { success: true, meta: { changes: sqliteStatement.run(...values).changes } };
            },
          };
        }
        return bind();
      },
    },
  };
  return { env, expectedKey };
}

async function paymentRequest(env, expectedKey, endpoint = ENDPOINT) {
  const response = await handleStandaloneReceipt(new Request(endpoint), env, expectedKey);
  assert.equal(response.status, 402);
  const challenge = decodeBase64Json(response.headers.get('Payment-Required'));
  const terms = challenge.accepts[0];
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    x402Version: challenge.x402Version,
    accepted: terms,
    resource: challenge.resource,
    extensions: challenge.extensions,
    payload: {
      signature: '0x' + 'abc1'.repeat(32) + '1b',
      permit2Authorization: {
        from: PAYER,
        permitted: { token: terms.asset, amount: terms.amount },
        spender: PROXY,
        nonce: '991',
        deadline: String(now + 30),
        witness: { to: terms.payTo, validAfter: String(now), extra: '0x' },
      },
    },
  };
  return {
    request: new Request(endpoint, { headers: { 'Payment-Signature': encodeBase64Json(payload) } }),
    terms,
  };
}

const facilitatorPending = () => Response.json({
  success: false, transaction: TX, network: NETWORK, payer: PAYER, amount: '10000', errorReason: 'settlement_pending',
}, { status: 202 });

const topic = (address) => '0x' + address.slice(2).toLowerCase().padStart(64, '0');

function rpcResponse(body, terms) {
  const { id, method, params } = body;
  let result;
  if (method === 'eth_chainId') result = '0xa729';
  else if (method === 'eth_getTransactionReceipt') {
    assert.deepEqual(params, [TX]);
    result = {
      transactionHash: TX, transactionIndex: '0x0', status: '0x1', blockHash: BLOCK, blockNumber: '0xa',
      logs: [{
        transactionHash: TX, transactionIndex: '0x0', blockHash: BLOCK, blockNumber: '0xa', logIndex: '0x0',
        removed: false, address: terms.asset, topics: [TRANSFER, topic(PAYER), topic(terms.payTo)],
        data: '0x' + BigInt(terms.amount).toString(16).padStart(64, '0'),
      }],
    };
  } else {
    assert.equal(method, 'eth_getBlockByNumber');
    assert.equal(params[1], false);
    assert.match(params[0], /^(?:finalized|0xa)$/u);
    result = { number: '0xa', hash: BLOCK, transactions: [TX] };
  }
  return Response.json({ jsonrpc: '2.0', id, result });
}

test('the live standalone route refuses settlement without the pending journal migration', async (context) => {
  const { env, expectedKey } = setup(context, { migrated: false });
  const { request } = await paymentRequest(env, expectedKey);
  const fetch = context.mock.method(globalThis, 'fetch', async () => assert.fail('unexpected outbound request'));
  const response = await handleStandaloneReceipt(request, env, expectedKey);
  assert.equal(response.status, 503);
  assert.equal((await response.json()).settlement, 'not-submitted');
  assert.equal(fetch.mock.callCount(), 0);
});

test('known pending settlement becomes one durable, independently verified receipt after finality', async (context) => {
  const { env, expectedKey } = setup(context);
  const { request, terms } = await paymentRequest(env, expectedKey, ENDPOINT + '/');
  let allowRpc;
  let rpcStarted;
  const rpcPause = new Promise((resolve) => { allowRpc = resolve; });
  const requestedRpc = new Promise((resolve) => { rpcStarted = resolve; });
  let settlements = 0;
  let rpcCount = 0;
  context.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(init.redirect, 'manual');
    if (url === 'https://exp-faci.bubbletez.com/settle') {
      settlements += 1;
      return facilitatorPending();
    }
    assert.equal(url, 'https://node.mainnet.etherlink.com');
    if (++rpcCount === 1) {
      rpcStarted();
      await rpcPause;
    }
    return rpcResponse(JSON.parse(init.body), terms);
  });

  const pending = await handleStandaloneReceipt(request, env, expectedKey);
  assert.equal(pending.status, 202);
  assert.equal((await pending.json()).transaction, TX);
  assert.equal((await handleReceiptByTransaction(env, TX)).status, 404);
  assert.equal(rpcCount, 0, 'GET remains read-only');
  const unknown = await reconcilePendingReceipt(env, '0x' + '0b'.repeat(32), expectedKey);
  assert.equal(unknown.status, 404);
  assert.equal(rpcCount, 0, 'arbitrary hashes never cause RPC calls');

  const first = reconcilePendingReceipt(env, TX, expectedKey);
  await Promise.race([requestedRpc, first.then(() => assert.fail('no read-only proof was requested'))]);
  const concurrent = await reconcilePendingReceipt(env, TX, expectedKey);
  assert.equal(concurrent.status, 202);
  assert.equal(rpcCount, 1);
  allowRpc();

  const completed = await first;
  assert.equal(completed.status, 200);
  const { receipt } = await completed.json();
  assert.equal(receipt.resource_id, TX);
  assert.equal(receipt.request_hash, createHash('sha256').update('GET\n/api/x402/receipt\n').digest('hex'));
  assert.equal(receipt.spend.mode, 'live');
  assert.equal((await verifyX402Receipt(receipt, expectedKey)).valid, true);
  assert.deepEqual((await (await handleReceiptByTransaction(env, TX)).json()).receipt, receipt);
  assert.deepEqual((await (await reconcilePendingReceipt(env, TX, expectedKey)).json()).receipt, receipt);
  assert.equal(settlements, 1);
  assert.equal(rpcCount, 4);
});
