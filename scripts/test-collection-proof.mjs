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
  { id: 'gift-wrap', title: 'Gift Wrap', manifest: 'gift-wrap/manifest.json', receipt: 'gift-wrap/receipt.json',
    count: 8, first: 1, prefix: 'GW', block: 23083, sha256: '57a72c123f80293193a9f48a6d943c4453066beba3ac0f896eade9fc1238fa30',
    receiptHash: '39d93cb9bf6b4507b60ceb958e5108fb0bcfb9b4434cdb97dd968f476e1ef56c' },
  { id: 'storybook', title: 'Storybook', manifest: 'storybook/manifest.json', receipt: 'storybook/receipt.json',
    count: 8, first: 1, prefix: 'SB', block: 21369, sha256: '6a4324051ac32cb98edb7e9381b7a285815fd5b7ebe2f107ffec85b5cfa4ed2e',
    receiptHash: '2cde201c14f697612830949d7d5e296242ed020f3d59a8037eb351fbc85f9602' },
  { id: 'mash-100', title: 'Mash 100', manifest: 'mash-100/manifest.json', receipt: 'mash-100/receipt.json',
    count: 100, first: 1, prefix: 'MX', pad: 3, block: 21332, sha256: '1a77f65252f6b75f5a3e9adfa9ae4f9948257e415aaa6e771be5a16e55a60afe',
    receiptHash: '51afeac0242cc2e48065085546ffe526db175355f31a7acb2d776d0ada887b94' },
  { id: 'gem-city-ii', title: 'Gem City II', manifest: 'gem-city-ii/manifest.json', receipt: 'gem-city-ii/receipt.json',
    count: 8, first: 1, prefix: 'GD', block: 21328, sha256: '366ddbe55b5e0122d23b0eb5d2cbc5935863f891ca6bdbf8f4b554dc2644bdec',
    receiptHash: '9596fdd39aa526bcab96ea8a33f81be5a0f466b47e2c2449832431cb76fae37a' },
  { id: 'gem-city', title: 'Gem City', manifest: 'gem-city/manifest.json', receipt: 'gem-city/receipt.json',
    count: 8, first: 1, prefix: 'GC', block: 21254, sha256: '4f18ae5accd6939344d941eb18b4de0fd97f90acdd77d1763efbcdb5478ad34d',
    receiptHash: '4816c97cadea5e98c3b3f40ec546411119038db0fd3739d173f955a82673a1f1' },
  { id: 'casual-friday', title: 'Casual Friday', manifest: 'casual-friday/manifest.json', receipt: 'casual-friday/receipt.json',
    count: 8, first: 1, prefix: 'CF', block: 21013, sha256: '85b530326ace1b31e48bb23c20847192629fbd00d62d8af01d083b3104bf3fa0',
    receiptHash: '80a24c15635a4157e206fd983595dc6458d7ce6fcdd516ada407e2df1e5a5b38' },
  { id: 'skeleton-crew', title: 'Skeleton Crew', manifest: 'skeleton-crew/manifest.json', receipt: 'skeleton-crew/receipt.json',
    count: 8, first: 1, prefix: 'SK', block: 20671, sha256: 'e8c37ce51aa2b3edb6db1000c4b347299207e88b7699b5460396e43fdd008f94',
    receiptHash: '67444733e39fd787f560ccb7a75d5246234332987f7923d085ff977ed13097c4' },
  { id: 'paint-chips', title: 'Paint Chips', manifest: 'paint-chips/manifest.json', receipt: 'paint-chips/receipt.json',
    count: 8, first: 1, prefix: 'PC', block: 20483, sha256: '71a6519bc151c652d6e71212e0d7ac6d80259297a77c5c5289a52cff04ef9d16',
    receiptHash: '403675589a8b07702d0765eea6403efe65f48b6c885df3389f2da56892e69da3' },
  { id: 'mixtapes-2', title: 'Mixtapes Vol. 2', manifest: 'mixtapes-2/manifest.json', receipt: 'mixtapes-2/receipt.json',
    count: 7, first: 9, prefix: 'MX', block: 20401, sha256: '2b10354b57c67956557d6ba2c22d89b8ffe01d8cbccb45191950e7043b56c495',
    receiptHash: 'f98e6c8041252bd151eea909fea1a416e1b66bec721ee38f398f3bacfd476e95' },
  { id: 'mixtapes', title: 'Mixtapes', manifest: 'mixtapes/manifest.json', receipt: 'mixtapes/receipt.json',
    count: 8, first: 1, prefix: 'MX', block: 20375, sha256: '292090808a224d9a56348a5d77934b2cd38c04f0e9ba0c4c01d3d95af78cde30',
    receiptHash: 'cce17c4981a711505d3cde6640eebef9356c0fad6c9bba7237ee5a137ad0eb73' },
  { id: 'canyon-moon', title: 'Canyon Moon ’77', manifest: 'canyon-moon/manifest.json', receipt: 'canyon-moon/receipt.json',
    count: 12, first: 1, prefix: 'CM', block: 19851, sha256: '4cd9d854285999f999ca824166bc6bcb3be4038b54f2b11648a26087555a24e6',
    receiptHash: '6d4e23db394acb0f775ed226515d70eb51e78853b80a10d76cdfa8e30cdf8a78' },
  { id: 'long-shadow', title: 'Long Shadow ’73', manifest: 'long-shadow/manifest.json', receipt: 'long-shadow/receipt.json',
    count: 12, first: 1, prefix: 'LS', block: 19852, sha256: '5daa5d3f39ef788f5889937dd1a632dc2d31b34d4e56aa881de0c583dec5a020',
    receiptHash: '6d81ca4577fd999d839513d4d839bada9f873d355b3188e2e302e93e3a041a00' },
  { id: 'carnaby-66', title: 'Carnaby ’66', manifest: 'carnaby-66/manifest.json', receipt: 'carnaby-66/receipt.json',
    count: 12, first: 1, prefix: 'KR', block: 19848, sha256: '32bf9ad8e2ee034a0744ef756ceafc3409608440930ecac2cd0ab3584b87626d',
    receiptHash: '9c41dfff847b87235a2eea9205710066982505c56c999eeca33061b2801043e1' },
  { id: 'surf-wagon', title: 'Surf Wagon ’63', manifest: 'surf-wagon/manifest.json', receipt: 'surf-wagon/receipt.json',
    count: 12, first: 1, prefix: 'SW', block: 19849, sha256: 'a7856091a7505f75d25dc3fcf48ec6f597f3d29c771fd430244aee7fb3f02fa2',
    receiptHash: 'dad1bd159fb556aaf18f6c47e2d9111376e85f4caee756f42b11cebf776e2363' },
  { id: 'corner-signs', title: 'Corner Signs', manifest: 'corner-signs/manifest.json', receipt: 'corner-signs/receipt.json',
    count: 8, first: 1, prefix: 'CS', block: 19814, sha256: 'a175cf771de8c8449fd4103cd4e49b14c8bc242cdaf034a00566951041b37c73',
    receiptHash: 'bac4ee412e33759ed48560f0a5bc18215aa9e4f9d86f407951160b732fec769d' },
  { id: 'froggos-corner-signs', title: 'Froggos · Corner Signs', manifest: 'froggos-corner-signs/manifest.json', receipt: 'froggos-corner-signs/receipt.json',
    count: 8, first: 1, prefix: 'FS', block: 19815, sha256: '69230de90e105ac2d1131fdfe295088d6cc763e2bc8c00fe01c5fe9464d6bea9',
    receiptHash: '601ece48061c0f24c6720be0cdb66375850924599a72d67dc16116eafc3c02d5' },
  { id: 'town-blessings', title: 'Town Blessings', manifest: 'town-blessings/manifest.json', receipt: 'town-blessings/receipt.json',
    count: 8, first: 1, prefix: 'TB', block: 19265, sha256: '081007034a022eadc8fbcb52683e913e54087e5fbc10d423feae2b12a7a5f080',
    receiptHash: '6b79eebfcb33ab92c9713940590bbce73159818060bff20bacb45abbaab9be2c' },
  { id: 'froggos', title: 'Froggos · DDB ’60s', manifest: 'froggos/manifest.json', receipt: 'froggos/receipt.json',
    count: 8, first: 1, prefix: 'F', block: 19258, sha256: '7584fd40221584bfb5c3595d856d150083f09146e859ff1979e311ff69e05d47',
    receiptHash: 'f256df021df24ee0b785fd4e708e1518a6be0b95ae9b1cb30a4eb9ea99d4440b' },
  { id: 'borrowed-light', title: 'Borrowed Light', manifest: 'borrowed-light/manifest.json', receipt: 'borrowed-light/receipt.json',
    count: 8, first: 1, prefix: 'L', block: 19245, sha256: '2cdc9100506c896985d8d4be4db2ae2debb84d0e723017f4290e1ce506c01743',
    receiptHash: '93516365bf5901224faea7ecfda370006b488135a5ac627e51f871196ffed0cc' },
  { id: 'pocket-prayers', title: 'Pocket Prayers', manifest: 'pocket-prayers/manifest.json', receipt: 'pocket-prayers/receipt.json',
    count: 8, first: 1, prefix: 'PP', block: 19246, sha256: '55f9aa26d1ca13c4cf696a7ff688077c1a7519c313b40f0e1dbba7c1ae0f9df7',
    receiptHash: '11500cf16b130d3f2429cfdebdbcebe1651c93348e52c30bd2e95445fb233ef3' },
  { id: 'sunny-side', title: 'Sunny Side', manifest: 'sunny-side/manifest.json', receipt: 'sunny-side/receipt.json',
    count: 8, first: 1, prefix: 'S', block: 19229, sha256: '77a2b4c0e06eac0cc3d1cb93454d7f8d78932d4a456a0874625cf2f00b978320',
    receiptHash: 'e103266e5242bd5e0eb9c13c407bc936c407e58e2c77e2d754832997134674d7' },
  { id: 'fine-print', title: 'The Fine Print', manifest: 'fine-print/manifest.json', receipt: 'fine-print/receipt.json',
    count: 8, first: 1, prefix: 'fp-', block: 19220, sha256: 'faf0b4875dd2a9fa8d07ddd88bc8e5928e5700a9d04daf16a66be31d159ae625',
    receiptHash: '6c0d9ee3004fdc9bf41a77a515cebdea1f4bb42bfe6e7b082dee339d9d8ea07e' },
  { id: 'big-type', title: 'Big Type', manifest: 'big-type/manifest.json', receipt: 'big-type/receipt.json',
    count: 8, first: 41, prefix: 'B', block: 19225, sha256: '3a079cd0fd506f235c3d117363e85d872a4b89572a9d483c3f6ec97de35f62b2',
    receiptHash: '6b65e1cacf3261a959f5834656c7a31ac444b3b49978e3bda2dd386b5cd9c9da' },
  { id: 'painted-notes', title: 'Painted Notes', manifest: 'painted-notes.json', receipt: 'painted-notes-receipt.json',
    count: 8, first: 49, block: 19226, sha256: '86a070f511a960c715304d305e39b98c3d0ad1a77b0eb9f283e62fa8c34b37a9',
    receiptHash: '6b40c49b4312d1a80cf2acd029694aab8ae8c12a6c7d7fe727fa235f93695ff1' },
  { id: 'small-ads', title: 'Small Ads', manifest: 'small-ads.json', receipt: 'small-ads-receipt.json',
    count: 8, first: 41, block: 19218, sha256: '7f42dc7801c3f59a69047cdf16abb0aeeb1720876dc96976c7b6bd81e53d93c0',
    receiptHash: '9a23ff3bdc519b4bc150c6bb42d75bc21a041775515411b2920885ea7e4f71e9' },
  { id: 'original', title: 'Originals', manifest: 'manifest.json', receipt: 'receipt.json',
    count: 40, first: 1, block: 18986, sha256: 'a21a79958bb39b4e8149041ced5c901ad0614a8bfa3aded24b5cfd15adc24c7e',
    receiptHash: '59b4cbc7471e6d751443b5248a0a6df1e16980f498ea063fdf641dea1a5ef64c' },
];

// Keep edition-local file IDs distinct from printed numbers and captions.
const posterId = ({ prefix = '', first, pad = 2 }, n) => prefix + String(first + n).padStart(pad, '0');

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

for (const edition of editions) {
  test(`${edition.title} manifest and receipt remain byte-for-byte identical`, async () => {
    const bytes = await readFile(new URL(edition.manifest, base));
    const proof = await readFile(new URL(edition.receipt, base));
    const release = await readCollection(bytes, edition.sha256);
    assert.equal(digest(proof), edition.receiptHash);
    assert.equal(readReceipt(proof.toString()).height, edition.block);
    assert.equal(release.items.length, edition.count);
  });
}

async function checkPNG(item, manifestURL, width, height) {
  assert.deepEqual([item.width, item.height, item.mediaType], [width, height, 'image/png']);
  const png = await readFile(new URL(item.path, manifestURL));
  assert.equal(await verifyFile(png, item), true, item.path);
  assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a', item.path);
  assert.equal(png.readUInt32BE(16), width, item.path);
  assert.equal(png.readUInt32BE(20), height, item.path);
}

const posterCount = editions.reduce((sum, edition) => sum + edition.count, 0);

test('all editions have distinct IDs, matching receipts, originals and previews', async () => {
  const index = JSON.parse(await readFile(new URL('editions.json', base), 'utf8'));
  assert.equal(index.schema, 'pointcast.poster-editions/v1');
  assert.equal(index.editions.length, editions.length);
  const ids = new Set(), hashes = new Set(), nouns = new Set();
  for (const [i, edition] of editions.entries()) {
    const row = index.editions[i];
    for (const key of ['id', 'title', 'manifest', 'receipt', 'count']) {
      assert.equal(row[key], edition[key], `${edition.id}: ${key}`);
    }
    assert.equal(row.block, edition.block);
    assert.equal(row.sha256, edition.sha256);
    assert.equal(row.url, `https://pointcast.xyz/chain/posters/?edition=${row.id}`);
    const manifestURL = new URL(row.manifest, base);
    const bytes = await readFile(manifestURL);
    const release = await readCollection(bytes, row.sha256);
    const ref = readReceipt(await readFile(new URL(row.receipt, base), 'utf8'));
    assert.equal(ref.height, row.block);
    // These stamps omitted the optional filename.
    assert.equal(ref.name, ['painted-notes', 'town-blessings'].includes(row.id) ? '' : row.manifest.split('/').at(-1));
    assert.equal(ref.genesis, receipt.devnet.genesis);
    assert.equal(ref.chainId, receipt.devnet.chain_id);
    assert.equal(ref.api, receipt.devnet.api);
    assert.equal(ref.sha256, digest(bytes));
    assert.equal(ref.bytes, bytes.length);
    assert.equal(ref.bodyHash, pcc.bodyHash(stampBody(ref)));
    assert.equal(release.items.length, row.count);
    const expectedIds = new Set(Array.from({ length: row.count }, (_, n) => posterId(edition, n)));
    if (row.id !== 'original') assert.equal(release.url, row.url);
    assert.equal(release.license, 'CC0-1.0');
    assert.equal(release.notice, 'Art note, no cash value, CC0.');
    assert.equal(new Set(release.items.map(p => p.collection)).size, 8);
    if (row.id === 'pocket-prayers') {
      assert.equal(release.reader, 'https://pointcast.xyz/chain/posters/pocket-prayers/');
      assert.deepEqual(release.prints.map(p => p.path), ['posters.pdf', 'notes.pdf']);
      for (const print of release.prints) {
        const pdf = await readFile(new URL(print.path, manifestURL));
        assert.equal(pdf.toString('ascii', 0, 5), '%PDF-');
        assert.equal(await verifyFile(pdf, print), true, print.path);
      }
    }
    for (const item of release.items) {
      assert.ok(expectedIds.has(item.id), `Unexpected poster ${item.id} in ${row.id}`);
      assert.ok(!ids.has(item.id), `Duplicate poster ${item.id}`);
      ids.add(item.id);
      hashes.add(item.sha256);
      assert.equal(item.collectionStatus, item.collection === 'Good for Nothing' ? 'founding' : 'concept');
      if (row.id.startsWith('froggos') || item.froggo) {
        assert.equal(item.froggo?.chain, 'tezos');
        assert.equal(item.froggo?.contract, 'KT1QqTVamPvqEHMCKkzvYN8mxsxCCYjQKsdD');
        assert.ok(Number.isInteger(item.froggo?.tokenId) && item.froggo.tokenId > 0);
        nouns.add(`froggo:${item.froggo.tokenId}`);
      } else if (item.tezDozen) {
        assert.equal(item.tezDozen.chain, 'tezos');
        assert.equal(item.tezDozen.contract, 'KT1Xphnv7A1sUgRwZsecmAGFWm7WNxJz76ax');
        assert.ok(Number.isInteger(item.tezDozen.tokenId) && item.tezDozen.tokenId > 0);
        nouns.add(`tezdozen:${item.tezDozen.tokenId}`);
      } else {
        nouns.add(JSON.stringify(item.traits));
        assert.deepEqual(item.traits.map(t => t.split('-')[0]), ['body', 'accessory', 'head', 'glasses']);
        assert.ok(['#d5d7e1', '#e1d7d5'].includes(item.background));
      }
      for (const key of ['title', 'collection']) assert.ok(item[key].trim(), key);
      if (row.id !== 'original') {
        assert.equal(item.series, row.title);
        if (row.id === 'town-blessings') {
          assert.match(item.title, /^May .+\.$/);
          assert.ok(item.setting.trim());
        } else {
          assert.ok([item.copy].flat().join('').trim());
        }
      }
      if (row.id === 'fine-print') assert.ok(item.description.trim());
      if (row.id === 'big-type') assert.equal(item.id, 'B' + item.printedNumber);
      assert.equal(item.path, `art/${item.id}.png`);
      if (row.id === 'pocket-prayers') {
        await checkPNG(item, manifestURL, 1440, 1800);
        assert.equal(item.reader, release.reader + '#' + item.id.slice(2));
        assert.equal(item.note.path, `note/${item.id}.png`);
        await checkPNG(item.note, manifestURL, 1920, 960);
      } else {
        await checkPNG(item, manifestURL, 1080, 1350);
        if (row.id === 'town-blessings') {
          assert.equal(item.note.path, `note/${item.id}.png`);
          await checkPNG(item.note, manifestURL, 1600, 800);
        }
      }
      const preview = await readFile(new URL(`thumb/${item.id}.webp`, manifestURL));
      assert.equal(preview.toString('ascii', 0, 4), 'RIFF', item.id);
      assert.equal(preview.readUInt32LE(4), preview.length - 8, item.id);
      assert.match(preview.toString('ascii', 8, 16), /^WEBPVP8[ LX]$/, item.id);
    }
  }
  assert.equal(ids.size, posterCount);
  assert.equal(hashes.size, posterCount);
  assert.equal(nouns.size, posterCount);
});

test('all gallery links open their own original and display the corresponding preview', async () => {
  const html = await readFile(new URL('index.html', base), 'utf8');
  const attr = (tag, name) => tag.match(new RegExp(`\\s${name}=["']([^"']*)["']`, 'i'))?.[1];
  const remaining = new Map();
  for (const edition of editions) {
    for (let n = 0; n < edition.count; n++) {
      remaining.set(posterId(edition, n), edition);
    }
  }
  for (const [, tag, content] of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    if (!attr(tag, 'class')?.split(/\s+/).includes('print')) continue;
    const id = attr(tag, 'data-id');
    const expected = remaining.get(id);
    assert.ok(remaining.delete(id), `Unexpected or duplicate gallery ID ${id}`);
    assert.equal(attr(tag, 'data-edition'), expected.id, id);
    if (expected.id === 'fine-print') assert.equal(attr(tag, 'data-number'), String(56 + Number(id.slice(3))), id);
    const prefix = expected.manifest.slice(0, expected.manifest.lastIndexOf('/') + 1);
    assert.equal(attr(tag, 'href'), `${prefix}art/${id}.png`);
    const img = content.match(/<img\b([^>]*)>/i);
    assert.ok(img, `Missing preview for ${id}`);
    assert.equal(attr(img[1], 'src'), `${prefix}thumb/${id}.webp`);
  }
  assert.deepEqual([...remaining.keys()], [], 'Missing gallery IDs');
});
