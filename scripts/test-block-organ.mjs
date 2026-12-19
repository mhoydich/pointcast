// Offline by default. Optional live verification, GET only:
// node scripts/test-block-organ.mjs --live
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { pcc } from '../public/chain/apps/chain-kit.js';
import { checkStamp, readReceipt, stampBody } from '../public/chain/apps/notary.js';

const GENESIS = 'a720735b473383057ee11e885b2d32e1565470612364f13c0265c1a1c66f4280';
const base = new URL('../public/chain/block-organ/', import.meta.url);
const htmlBytes = await readFile(new URL('index.html', base));
const html = htmlBytes.toString('utf8');
const receiptText = await readFile(new URL('receipt.json', base), 'utf8');
const ref = readReceipt(receiptText);

test('index.html matches its signed Notary receipt byte-for-byte', () => {
  const sha256 = createHash('sha256').update(htmlBytes).digest('hex');
  assert.equal(sha256, ref.sha256);
  assert.equal(htmlBytes.length, ref.bytes);
  assert.equal(ref.genesis, GENESIS);
  assert.equal(ref.chainId, 'pointcast-devnet-2');
  assert.equal(ref.height, 19248);
  assert.equal(ref.bodyHash, pcc.bodyHash(stampBody(ref)));
});

test('block-organ is self-contained, genesis-pinned, and avoids unsafe DOM sinks', () => {
  assert.ok(html.includes(GENESIS), 'must pin devnet-2 genesis hash');
  assert.doesNotMatch(html, /<script[^>]+src=/i, 'no external script dependencies');
  assert.doesNotMatch(html, /<link[^>]+href=["']https?:/i, 'no external stylesheet CDNs');
  assert.doesNotMatch(html, /\b(innerHTML|outerHTML|document\.write)\b/, 'no unsafe HTML sinks');
});

if (process.argv[2] === '--live') {
  test('Block Organ receipt verifies STAMPED live on pinned PointCast devnet-2', async () => {
    const sha256 = createHash('sha256').update(htmlBytes).digest('hex');
    const res = await checkStamp({ api: ref.api, genesis: ref.genesis, ref, sha256 });
    assert.equal(res.verdict, 'STAMPED', JSON.stringify(res.checks));
    assert.equal(res.stamp.height, 19248);
    assert.equal(res.stamp.txHash, ref.txHash);
  });
}
