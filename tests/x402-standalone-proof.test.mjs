import assert from 'node:assert/strict';
import test from 'node:test';
import { verifyStandaloneTransfer } from '../functions/_lib/x402-standalone-proof.ts';

const tx = '0x' + '11'.repeat(32);
const otherTx = '0x' + '22'.repeat(32);
const blockHash = '0x' + '33'.repeat(32);
const otherBlockHash = '0x' + '44'.repeat(32);
const payer = '0x' + 'aa'.repeat(20);
const payTo = '0x' + 'bb'.repeat(20);
const asset = '0x796Ea11Fa2dD751eD01b53C372fFDB4AAa8F00F9';
const terms = { tx, payer, payTo, asset, amountUnits: '27301' };
const addressTopic = (address) => '0x' + address.slice(2).padStart(64, '0');
const dataWord = (amount) => '0x' + BigInt(amount).toString(16).padStart(64, '0');
const transfer = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';

function proofFixture() {
  const log = {
    removed: false, transactionHash: tx, transactionIndex: '0x1', blockHash, blockNumber: '0xa0',
    logIndex: '0x3', address: asset.toLowerCase(), data: dataWord(terms.amountUnits),
    topics: [transfer, addressTopic(payer), addressTopic(payTo)],
  };
  const receipt = {
    status: '0x1', transactionHash: tx, transactionIndex: '0x1', blockHash, blockNumber: '0xa0', logs: [log],
  };
  return {
    chain: '0xa729', receipt, log,
    finalized: { number: '0xa1', hash: otherBlockHash, transactions: [] },
    canonical: { number: '0xa0', hash: blockHash, transactions: [otherTx, tx] },
  };
}

function transport(fixture) {
  const calls = [];
  const fetcher = async (url, options) => {
    const request = JSON.parse(options.body);
    calls.push({ url, options, request });
    const result = [fixture.chain, fixture.receipt, fixture.finalized, fixture.canonical][calls.length - 1];
    return Response.json({ jsonrpc: '2.0', id: request.id, result });
  };
  return { calls, fetcher };
}

test('proves only the ordered read-only Etherlink RPC exchange for exact journal terms', async () => {
  const fixture = proofFixture();
  fixture.receipt.logs.unshift({ ...fixture.log, logIndex: '0x2', data: dataWord('1') });
  const { calls, fetcher } = transport(fixture);
  assert.equal(await verifyStandaloneTransfer(terms, fetcher), true);
  assert.deepEqual(calls.map(({ request }) => [request.id, request.method, request.params]), [
    [1, 'eth_chainId', []], [2, 'eth_getTransactionReceipt', [tx]],
    [3, 'eth_getBlockByNumber', ['finalized', false]], [4, 'eth_getBlockByNumber', ['0xa0', false]],
  ]);
  for (const { url, options } of calls) {
    assert.equal(url, 'https://node.mainnet.etherlink.com');
    assert.equal(options.method, 'POST');
    assert.equal(options.redirect, 'manual');
    assert.deepEqual([...new Headers(options.headers)], [['content-type', 'application/json']]);
    assert.deepEqual(options.headers, { 'Content-Type': 'application/json' });
    assert.ok(options.signal instanceof AbortSignal);
    assert.equal(options.signal, calls[0].options.signal);
  }

  const atFinalizedHeight = proofFixture();
  atFinalizedHeight.finalized = atFinalizedHeight.canonical;
  assert.equal(await verifyStandaloneTransfer(terms, transport(atFinalizedHeight).fetcher), true);
});

test('fails closed for unsettled, reverted, mismatched, or ambiguous transfers', async (t) => {
  const cases = {
    'not Etherlink mainnet': (f) => { f.chain = '0x1'; },
    'receipt not mined': (f) => { f.receipt = null; },
    'reverted transaction': (f) => { f.receipt.status = '0x0'; },
    'different transaction receipt': (f) => { f.receipt.transactionHash = otherTx; },
    'noncanonical receipt height': (f) => { f.receipt.blockNumber = '0x0a0'; },
    'finality unavailable': (f) => { f.finalized = null; },
    'still awaiting finality': (f) => { f.finalized.number = '0x9f'; },
    'different finalized hash at same height': (f) => { f.finalized.number = '0xa0'; },
    'different canonical height': (f) => { f.canonical.number = '0xa1'; },
    'different canonical hash': (f) => { f.canonical.hash = otherBlockHash; },
    'different transaction at the canonical index': (f) => { f.canonical.transactions = [tx, otherTx]; },
    'removed transfer': (f) => { f.log.removed = true; },
    'different transfer block': (f) => { f.log.blockHash = otherBlockHash; },
    'different transfer height': (f) => { f.log.blockNumber = '0xa1'; },
    'different transfer index': (f) => { f.log.transactionIndex = '0x0'; },
    'different transfer hash': (f) => { f.log.transactionHash = otherTx; },
    'different asset': (f) => { f.log.address = payer; },
    'different payer': (f) => { f.log.topics[1] = addressTopic(payTo); },
    'different recipient': (f) => { f.log.topics[2] = addressTopic(payer); },
    'different amount': (f) => { f.log.data = dataWord('27300'); },
    'two exact transfers': (f) => { f.receipt.logs.push({ ...f.log, logIndex: '0x4' }); },
  };
  for (const [name, change] of Object.entries(cases)) await t.test(name, async () => {
    const fixture = proofFixture();
    change(fixture);
    assert.equal(await verifyStandaloneTransfer(terms, transport(fixture).fetcher), false);
  });
});

test('invalid journal fields and unavailable, redirected, or oversized RPC responses stay unproven', async () => {
  let fetches = 0;
  const shouldNotFetch = async () => { fetches += 1; };
  for (const wrong of [
    { tx: '0x123' }, { payer: 'not-an-address' }, { payTo: '0x' + '0'.repeat(40) }, { asset: 'https://example.invalid' },
    { amountUnits: '0' }, { amountUnits: '027301' }, { amountUnits: (1n << 256n).toString() },
  ]) {
    assert.equal(await verifyStandaloneTransfer({ ...terms, ...wrong }, shouldNotFetch), false);
  }
  assert.equal(fetches, 0);

  const valid = JSON.stringify({ jsonrpc: '2.0', id: 1, result: '0xa729' });
  for (const response of [
    new Response(valid, { status: 302, headers: { Location: 'https://example.invalid' } }),
    new Response(valid, { status: 500 }),
    new Response(valid, { headers: { 'Content-Length': '131073' } }),
    new Response(' '.repeat(131_072) + valid),
    Response.json({ jsonrpc: '2.0', id: 2, result: '0xa729' }),
    Response.json({ jsonrpc: '2.0', id: 1, error: { code: -32000 }, result: '0xa729' }),
  ]) {
    let attempts = 0;
    const fetcher = async () => { attempts += 1; return response; };
    assert.equal(await verifyStandaloneTransfer(terms, fetcher), false);
    assert.equal(attempts, 1);
  }
  assert.equal(await verifyStandaloneTransfer(terms, async () => { throw new DOMException('Timed out', 'TimeoutError'); }), false);
});
