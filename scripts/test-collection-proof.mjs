// Offline by default. Optional live verification, GET only:
// node scripts/test-collection-proof.mjs --live  (every published edition)
// node scripts/test-collection-proof.mjs manifest.json notary-receipt.json
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { makeReceipt, readReceipt, stampBody } from '../public/chain/apps/notary.js';
import { pcc } from '../public/chain/apps/chain-kit.js';
import { readCollection, verifyFile, verifyStamp } from '../public/chain/apps/collection-proof.js';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const encode = value => Buffer.from(JSON.stringify(value));
const file = Buffer.from([231, 112, 5, 64]);
const item = { id: '01', path: 'art/01.png', sha256: digest(file), bytes: file.length };
const data = { schema: 'pointcast.art-collection/v1', title: 'Test edition', items: [item] };
const raw = encode(data);
const sha256 = digest(raw);
const receipt = makeReceipt({
  chainId: 'pointcast-devnet-2', genesis: 'a720735b473383057ee11e885b2d32e1565470612364f13c0265c1a1c66f4280',
  api: 'https://pointcast-devnet.mhoydich.workers.dev',
  height: 2, txHash: 'a'.repeat(64), bodyHash: 'b'.repeat(64),
  sha256, bytes: raw.length,
});

test('hashes original bytes, including whitespace and the bounds of views', async () => {
  const view = Buffer.concat([Buffer.of(0), raw]).subarray(1);
  const parsed = await readCollection(view, sha256);
  assert.deepEqual(parsed, data);
  assert.deepEqual(await readCollection(Uint8Array.from(raw).buffer, sha256), data);
  assert.throws(() => { parsed.items[0].bytes = 0; }, TypeError);
  await assert.rejects(readCollection(raw, ''), /digest/i);
  await assert.rejects(readCollection(Buffer.concat([raw, Buffer.of(10)]), sha256), /mismatch/i);
});

test('rejects malformed, ambiguous or unsafe collections', async () => {
  const invalid = [
    { ...data, schema: 'v0' }, { ...data, title: ' ' }, { ...data, items: [] },
    { ...data, items: [item, { ...item, path: 'art/02.png' }] },
    { ...data, items: [item, { ...item, id: '02' }] },
  ];
  for (const path of ['../file', '/art/a', 'a/../b', 'a//b', '%2e%2e/file', 'https://other.test/file',
    'a?x', 'a#b', 'a\\b', '//other.test', 'data:x', 'a\n']) {
    invalid.push({ ...data, items: [{ ...item, path }] });
  }
  for (const bad of [{ bytes: -1 }, { bytes: 3.1 }, { id: 1 }, { sha256: 'g'.repeat(64) }]) {
    invalid.push({ ...data, items: [{ ...item, ...bad }] });
  }
  for (const obj of invalid) {
    const bytes = encode(obj);
    await assert.rejects(readCollection(bytes, digest(bytes)));
  }
});

test('local bytes and File inputs must match both digest and size', async () => {
  assert.equal(await verifyFile(new Blob([file]), item), true);
  assert.equal(await verifyFile(file, item), true);
  assert.equal(await verifyFile(file.subarray(1), item), false);
  assert.equal(await verifyFile(Buffer.of(231, 112, 5, 65), item), false);
  assert.equal(await verifyFile(file, { ...item, bytes: 3 }), false);
});

test('refuses wrong pins, altered bytes and network failures without trusting the receipt', async t => {
  const calls = t.mock.method(globalThis, 'fetch', async () => { throw new Error('offline'); });
  for (const bad of [
    null, '{', { ...receipt, file: { ...receipt.file, bytes: raw.length + 1 } },
    { ...receipt, devnet: { ...receipt.devnet, api: 'https://other.test' } },
    { ...receipt, devnet: { ...receipt.devnet, genesis: 'a'.repeat(64) } },
  ]) assert.equal((await verifyStamp(raw, bad)).ok, false);
  assert.equal((await verifyStamp(Buffer.alloc(raw.length), receipt)).ok, false);
  assert.equal(calls.mock.callCount(), 0);
  assert.equal((await verifyStamp(raw, JSON.stringify(receipt))).ok, false);
  assert.ok(calls.mock.callCount() > 0);
  for (const { arguments: [url, options] } of calls.mock.calls) {
    assert.equal(new URL(url).origin, receipt.devnet.api);
    assert.equal(options.method ?? 'GET', 'GET');
    assert.equal(options.body, undefined);
  }
});

const base = new URL('../public/chain/posters/', import.meta.url);
const editions = [
  { id: 'painted-notes', title: 'Painted Notes', manifest: 'painted-notes.json', receipt: 'painted-notes-receipt.json', count: 8, first: 49 },
  { id: 'small-ads', title: 'Small Ads', manifest: 'small-ads.json', receipt: 'small-ads-receipt.json', count: 8, first: 41 },
  { id: 'original', title: 'Originals', manifest: 'manifest.json', receipt: 'receipt.json', count: 40, first: 1 },
];

async function checkLive(manifestPath, receiptPath) {
  const manifest = await readFile(manifestPath);
  const proof = JSON.parse(await readFile(receiptPath, 'utf8'));
  const result = await verifyStamp(manifest, proof);
  assert.equal(result.ok, true, result.reason);
  assert.equal(result.stamp.txHash, proof.stamp.tx);
}

if (process.argv[2] === '--live') {
  for (const edition of editions) {
    test(`${edition.title} stamp verifies on the pinned devnet`, () =>
      checkLive(new URL(edition.manifest, base), new URL(edition.receipt, base)));
  }
} else if (process.argv.length === 4) {
  test('checks the supplied release against the pinned devnet', () => checkLive(process.argv[2], process.argv[3]));
}

test('the original manifest and receipt remain byte-for-byte identical', async () => {
  const bytes = await readFile(new URL('manifest.json', base));
  const proof = await readFile(new URL('receipt.json', base));
  const release = await readCollection(bytes, 'a21a79958bb39b4e8149041ced5c901ad0614a8bfa3aded24b5cfd15adc24c7e');
  assert.equal(digest(proof), '59b4cbc7471e6d751443b5248a0a6df1e16980f498ea063fdf641dea1a5ef64c');
  assert.equal(readReceipt(proof.toString()).height, 18986);
  assert.equal(release.items.length, 40);
});

test('every edition has distinct IDs, matching receipts, originals and previews', async () => {
  const index = JSON.parse(await readFile(new URL('editions.json', base), 'utf8'));
  assert.equal(index.schema, 'pointcast.poster-editions/v1');
  assert.equal(index.editions.length, editions.length);
  const ids = new Set();
  for (const [i, { first, ...expected }] of editions.entries()) {
    const row = index.editions[i];
    for (const [key, value] of Object.entries(expected)) assert.equal(row[key], value, key);
    const bytes = await readFile(new URL(row.manifest, base));
    const release = await readCollection(bytes, row.sha256);
    const ref = readReceipt(await readFile(new URL(row.receipt, base), 'utf8'));
    assert.equal(ref.genesis, receipt.devnet.genesis);
    assert.equal(ref.chainId, receipt.devnet.chain_id);
    assert.equal(ref.api, receipt.devnet.api);
    assert.equal(ref.sha256, digest(bytes));
    assert.equal(ref.bytes, bytes.length);
    assert.equal(ref.bodyHash, pcc.bodyHash(stampBody(ref)));
    assert.equal(release.items.length, row.count);
    const expectedIds = new Set(Array.from({ length: row.count }, (_, n) => String(first + n).padStart(2, '0')));
    for (const item of release.items) {
      assert.ok(expectedIds.has(item.id), `Unexpected poster ${item.id} in ${row.id}`);
      assert.ok(!ids.has(item.id), `Duplicate poster ${item.id}`);
      ids.add(item.id);
      assert.equal(item.path, `art/${item.id}.png`);
      const png = await readFile(new URL(item.path, base));
      assert.equal(await verifyFile(png, item), true, item.path);
      assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a', item.path);
      assert.equal(png.readUInt32BE(16), item.width);
      assert.equal(png.readUInt32BE(20), item.height);
      const preview = await readFile(new URL(`thumb/${item.id}.webp`, base));
      assert.equal(preview.toString('ascii', 0, 4), 'RIFF', item.id);
      assert.equal(preview.readUInt32LE(4), preview.length - 8, item.id);
      assert.match(preview.toString('ascii', 8, 16), /^WEBPVP8[ LX]$/, item.id);
    }
  }
  assert.equal(ids.size, 56);
});

test('all 56 gallery links open their own original and display the corresponding preview', async () => {
  const html = await readFile(new URL('index.html', base), 'utf8');
  const attr = (tag, name) => tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, 'i'))?.[1];
  const remaining = new Set(Array.from({ length: 56 }, (_, i) => String(i + 1).padStart(2, '0')));
  for (const [, tag, content] of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    if (!attr(tag, 'class')?.split(/\s+/).includes('print')) continue;
    const id = attr(tag, 'data-id');
    assert.ok(remaining.delete(id), `Unexpected or duplicate gallery ID ${id}`);
    assert.equal(attr(tag, 'href'), `art/${id}.png`);
    const img = content.match(/<img\b([^>]*)>/i);
    assert.ok(img, `Missing preview for ${id}`);
    assert.equal(attr(img[1], 'src'), `thumb/${id}.webp`);
  }
  assert.deepEqual([...remaining], [], 'Missing gallery IDs');
});
