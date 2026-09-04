import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import test from 'node:test';
import { createServer } from 'vite';

import {
  X402_TREASURY_AGENT_ID,
  buildCanonicalReceiptPayload,
  encodeBase64Json,
  importReceiptPrivateKey,
  signCanonicalPayload,
} from '../src/lib/x402.ts';

const PAYER = '0x1111111111111111111111111111111111111111';

function testKeypair() {
  const { privateKey, publicKey } = generateKeyPairSync('ed25519');
  const pkcs8 = privateKey.export({ type: 'pkcs8', format: 'der' });
  const spki = publicKey.export({ type: 'spki', format: 'der' });
  return {
    privateKeyBase64: pkcs8.toString('base64'),
    publicKeyBase64: spki.subarray(spki.length - 32).toString('base64'),
  };
}

async function signedReceipt(pair) {
  const key = await importReceiptPrivateKey(pair.privateKeyBase64);
  const receipt = {
    id: 'x402-0123456789ab',
    timestamp: '2026-09-04T18:00:00.000Z',
    type: 'RECEIPT',
    spend: { agent: 'external', currency: 'usd', status: 'settled', credential_type: 'onchain-permit2' },
    settlement: {
      rail: 'x402',
      x402_version: 2,
      scheme: 'exact',
      network: 'eip155:42793',
      chain_id: 42793,
      asset: '0x796Ea11Fa2dD751eD01b53C372fFDB4AAa8f00F9',
      asset_symbol: 'USDC',
      amount_units: '10000',
      payer: PAYER,
      pay_to: '0x48e8479b4906d45fbe702a18ac2454f800238b37',
      tx: `0x${'ab'.repeat(32)}`,
      explorer: 'https://explorer.etherlink.com/',
      facilitator: 'https://exp-faci.bubbletez.com',
      gas_payer: 'facilitator',
    },
  };
  receipt.receipt_payload = buildCanonicalReceiptPayload(receipt);
  receipt.receipt_signature = {
    alg: 'EdDSA',
    key_type: 'OKP',
    crv: 'Ed25519',
    kid: X402_TREASURY_AGENT_ID,
    value: await signCanonicalPayload(receipt.receipt_payload, key),
  };
  return receipt;
}

class FakeKV {
  constructor() {
    this.values = new Map();
    this.puts = [];
  }

  async get(key, type) {
    const value = this.values.get(key) ?? null;
    return type === 'json' && value !== null ? JSON.parse(value) : value;
  }

  async put(key, value, options) {
    this.values.set(key, value);
    this.puts.push({ key, value, options });
  }
}

test('a countersigned PointCast receipt creates a payer-keyed 24-hour MCP pass', async (t) => {
  const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
  t.after(() => server.close());
  const pass = await server.ssrLoadModule('/functions/_lib/mcp-pass.ts');
  const pair = testKeypair();
  const receipt = await signedReceipt(pair);
  const kv = new FakeKV();
  const now = Date.parse('2026-09-04T20:00:00.000Z');

  const result = await pass.activateMcpPassFromRequest(
    new Request('https://pointcast.xyz/api/mcp', {
      headers: { 'X-PointCast-Receipt': encodeBase64Json(receipt) },
    }),
    { VISITS: kv },
    { now, publicKeyBase64: pair.publicKeyBase64 },
  );

  assert.deepEqual(result, {
    active: true,
    payer: PAYER,
    expiresAt: '2026-09-05T20:00:00.000Z',
  });
  assert.equal(kv.puts.length, 1);
  assert.equal(kv.puts[0].key, `mcp:pass:${PAYER}`);
  assert.equal(kv.puts[0].options.expirationTtl, 86_400);

  const sameReceipt = await pass.activateMcpPassFromRequest(
    new Request('https://pointcast.xyz/api/mcp-v2', {
      headers: { 'X-PointCast-Receipt': encodeBase64Json(receipt) },
    }),
    { VISITS: kv },
    { now: now + 3_600_000, publicKeyBase64: pair.publicKeyBase64 },
  );
  assert.equal(sameReceipt.expiresAt, result.expiresAt, 'resending a receipt does not extend the day pass');
  assert.equal(kv.puts.length, 1);
});

test('MCP write attempts return a JSON-RPC result with the day-pass purchase instructions', async (t) => {
  const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
  t.after(() => server.close());
  const [mcp, mcpV2] = await Promise.all([
    server.ssrLoadModule('/functions/api/mcp.ts'),
    server.ssrLoadModule('/functions/api/mcp-v2.ts'),
  ]);

  const request = () => new Request('https://pointcast.xyz/api/mcp', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name: 'drum_tap', arguments: {} },
    }),
  });
  for (const handler of [mcp.onRequestPost, mcpV2.onRequestPost]) {
    const response = await handler({ request: request(), env: { VISITS: new FakeKV() } });
    const body = await response.json();
    assert.equal(body.jsonrpc, '2.0');
    assert.equal(body.id, 1);
    assert.equal(body.result.isError, true);
    assert.match(body.result.content[0].text, /https:\/\/pointcast\.xyz\/api\/x402\/receipt/u);
    assert.match(body.result.content[0].text, /0\.01 USDC/u);
    assert.match(body.result.content[0].text, /X-PointCast-Receipt/u);
  }
});
