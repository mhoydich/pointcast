import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readReceipt, stampBody } from '../public/chain/apps/notary.js';
import { readCollection, verifyFile } from '../public/chain/apps/collection-proof.js';
import { bodyHash } from '../public/chain/sdk/pointcast-chain.js';
import { DEVNET } from '../src/data/chain-home.ts';

const art = 'public/chain/posters/town-blessings/';
const records = 'public/pray/town-blessings/record/';
const page = readFileSync(records + 'index.html', 'utf8');

async function record(file, receipt, height) {
  const ref = readReceipt(readFileSync(receipt, 'utf8'));
  assert.equal(ref.chainId, DEVNET.chainId);
  assert.equal(ref.genesis, DEVNET.genesis);
  assert.equal(ref.api, DEVNET.url);
  assert.equal(ref.height, height);
  assert.equal(bodyHash(stampBody(ref)), ref.bodyHash);
  assert.ok(page.includes('data-height="' + height + '" data-tx="' + ref.txHash + '"'));
  const bytes = readFileSync(file);
  assert.equal(await verifyFile(bytes, ref), true, file);
  return { bytes, ref };
}

test('the six records tie the published words, artwork and public activity together', async () => {
  const edition = await record(art + 'manifest.json', art + 'receipt.json', 19265);
  const { items } = await readCollection(edition.bytes, edition.ref.sha256);
  const snapshot = await record(records + 'activity.json', records + 'activity-receipt.json', 19266);
  const { prayer, chain, new_edition: issue } = JSON.parse(snapshot.bytes);
  assert.equal(issue.sha256, edition.ref.sha256);
  assert.deepEqual([items.length, issue.posters, issue.notes, issue.prayers.length], [8, 8, 8, 4]);
  assert.equal(Object.values(prayer.counts).reduce((sum, n) => sum + n, 0), prayer.station_events);
  assert.deepEqual([prayer.station_events, chain.height, chain.accounts, chain.bots], [115, 19257, 29, 6]);
  for (const [i, pair] of issue.prayers.entries()) {
    const path = records + 'pair-' + (i + 1);
    const { ref, bytes } = await record(path + '.txt', path + '-receipt.json', 19261 + i);
    assert.equal(ref.txHash, pair.tx);
    assert.equal(ref.height, pair.block);
    const lines = items.slice(i * 2, i * 2 + 2).map(item => item.title);
    assert.deepEqual(bytes.toString().trim().split('\n'), lines);
    assert.ok(ref.note.includes(lines.join(' ')));
  }
});

test('Town Blessings remains discoverable in the edition index, poster wall and chain page', () => {
  const { editions } = JSON.parse(readFileSync('public/chain/posters/editions.json'));
  const matches = editions.filter(row => row.id === 'town-blessings');
  assert.equal(matches.length, 1);
  assert.equal(matches[0].block, 19265);
  const wall = readFileSync('public/chain/posters/index.html', 'utf8');
  assert.equal(wall.split('data-edition="town-blessings"').length - 1, 8);
  assert.ok(wall.includes('data-view="town-blessings"'));
  for (const source of ['public/chain/posters/wall.js', 'src/pages/chain.astro', 'public/pray/index.html']) {
    assert.ok(readFileSync(source, 'utf8').includes('town-blessings'), source);
  }
});
