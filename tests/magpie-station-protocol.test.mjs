import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
  appendShow, bookmark, continuity, encodePacket, parsePacket, readStation,
  renderOfflineEdition, signPublishProof, studioKey,
} from '../public/sparrow-stations/studio-core.js';
import {
  buildStationAtom, buildStationFeed, checkContinuity, hydrateStoredPacket,
  verifyPublishProof, verifyStationPacket,
} from '../functions/_lib/station-protocol.mjs';

const verifier = await readFile('public/chain/yard/verifier/pointcast_chain.wasm');
const mhRaw = await readFile('public/mh/station.json', 'utf8');

test('pure-JS server verifier matches Rust WASM bit-for-bit on real PointCast MH', async () => {
  const wasmStation = await readStation(parsePacket(mhRaw), verifier);
  const serverStation = await verifyStationPacket(mhRaw);
  assert.equal(serverStation.code, wasmStation.code);
  assert.equal(serverStation.owner, wasmStation.owner);
  assert.equal(serverStation.genesis, wasmStation.genesis);
  assert.equal(serverStation.height, wasmStation.height);
  assert.equal(serverStation.tip_hash, wasmStation.tip_hash);
  assert.equal(serverStation.state_root, wasmStation.state_root);
  assert.deepEqual(serverStation.posts, wasmStation.posts);
  assert.deepEqual(serverStation.hashes, wasmStation.hashes);
});

test('browser studio signs, seals, and extends stations that pass both Rust WASM and server verifier', async () => {
  const { signer, record } = await studioKey(null);
  assert.equal(record.privateKey.extractable, false);

  const now = 1_800_000_000_000;
  const s1 = await appendShow({
    code: 'DESK8',
    show: { title: 'Morning test', note: 'First note from Magpie.', source: 'bulletin', created: now, slot: null, reference: null },
    signer,
    verifierBytes: verifier,
  });
  const srv1 = await verifyStationPacket(s1.text);
  assert.equal(srv1.code, 'DESK8');
  assert.equal(srv1.owner, s1.station.owner);
  assert.equal(srv1.height, 3);
  assert.equal(srv1.tip_hash, s1.station.tip_hash);
  assert.equal(srv1.state_root, s1.station.state_root);

  const s2 = await appendShow({
    prior: s1.packet,
    code: 'DESK8',
    show: {
      title: 'Office watch',
      note: 'Check https://officenoun.xyz/live/',
      source: 'office',
      created: now + 60_000,
      slot: { start: now + 120_000, end: now + 3_720_000 },
      reference: null,
    },
    signer,
    verifierBytes: verifier,
  });
  const srv2 = await verifyStationPacket(s2.text);
  assert.equal(srv2.height, 5);
  assert.equal(srv2.tip_hash, s2.station.tip_hash);
  assert.equal(continuity(bookmark(s1.station), s2.station), 'extended');
  assert.equal(checkContinuity(srv1, srv2), 'extended');
  assert.equal(checkContinuity(srv2, srv2), 'same');

  const hydrated = hydrateStoredPacket(s2.text, srv2);
  assert.equal(hydrated.tip_hash, srv2.tip_hash);
  assert.deepEqual(hydrated.posts, srv2.posts);

  const feed = buildStationFeed(srv2, { origin: 'https://pointcast.xyz', basePath: '/s/DESK8/' });
  assert.equal(feed.total, 2);
  assert.equal(feed.blocks[0].id, srv2.pinned_post);
  assert.equal(feed.blocks[0].url, '/s/DESK8/#post-' + srv2.pinned_post);
  assert.equal(feed.signed_file, 'https://pointcast.xyz/s/DESK8/station.json');
  const atom = buildStationAtom(feed, { basePath: '/s/DESK8/' });
  assert.ok(atom.includes('<id>https://pointcast.xyz/s/DESK8/</id>'));
  assert.equal((atom.match(/<entry>/g) ?? []).length, 2);
});

test('server verifier rejects every tampered field, forged state_root, bad seal, and non-canonical JSON', async () => {
  const { signer } = await studioKey(null);
  const built = await appendShow({
    code: 'TAMPER1',
    show: { title: 'Clean', note: 'Original', source: 'town', created: 1_800_000_000_000, slot: null, reference: null },
    signer,
    verifierBytes: verifier,
  });

  // Non-canonical JSON spacing must fail closed.
  await assert.rejects(verifyStationPacket(JSON.stringify(built.packet, null, 2)), /unmodified/);

  const mutations = [
    (p) => { p.shows[0].note = 'Altered'; },
    (p) => { p.shows[0].title = 'Altered'; },
    (p) => { p.shows[0].source = 'office'; },
    (p) => { p.shows[0].created += 1; },
    (p) => { p.blocks[1].header.state_root = '0'.repeat(64); },
    (p) => { p.blocks[1].header.tx_root = '0'.repeat(64); },
    (p) => { p.blocks[1].header.prev_hash = '0'.repeat(64); },
    (p) => { p.blocks[1].header.sequencer_sig = '0'.repeat(128); },
    (p) => { p.blocks[1].txs[0].signature = '0'.repeat(128); },
    (p) => { p.blocks[2].txs[0].tx.pinned = '0'.repeat(64); },
    (p) => { p.blocks.pop(); },
    (p) => { p.extra = true; },
  ];
  for (const mutate of mutations) {
    const copy = structuredClone(built.packet);
    mutate(copy);
    await assert.rejects(verifyStationPacket(encodePacket(copy)), String(mutate));
  }
});

test('publish proofs enforce live key ownership, exact origin, tip binding, and freshness', async () => {
  const { signer } = await studioKey(null);
  const { signer: other } = await studioKey(null);
  const now = 1_800_000_100_000;
  const fields = {
    origin: 'https://pointcast.xyz',
    code: 'PROOF1',
    tip_hash: 'a'.repeat(64),
    height: 3,
    timestamp: now,
  };
  const proof = await signPublishProof(signer, fields);
  await verifyPublishProof({ ...proof, pubkey: signer.publicKey.bytes, now });

  await assert.rejects(verifyPublishProof({ ...proof, pubkey: other.publicKey.bytes, now }), /does not match/);
  await assert.rejects(verifyPublishProof({ ...proof, pubkey: signer.publicKey.bytes, origin: 'https://evil.example', now }), /does not match/);
  await assert.rejects(verifyPublishProof({ ...proof, pubkey: signer.publicKey.bytes, tip_hash: 'b'.repeat(64), now }), /does not match/);
  await assert.rejects(verifyPublishProof({ ...proof, pubkey: signer.publicKey.bytes, code: 'PROOF2', now }), /does not match/);
  await assert.rejects(verifyPublishProof({ ...proof, pubkey: signer.publicKey.bytes, now: now + 10 * 60 * 1000 }), /expired/);
});

test('offline reader HTML escapes markup and locks CSP', async () => {
  const { signer } = await studioKey(null);
  const built = await appendShow({
    code: 'SAFE1',
    show: {
      title: '<b>Title</b>',
      note: '<img src=x onerror=alert(1)> & "quotes"',
      source: 'bulletin',
      created: 1_800_000_000_000,
      slot: null,
      reference: null,
    },
    signer,
    verifierBytes: verifier,
  });
  const html = renderOfflineEdition(built.station, { hostedUrl: 'https://pointcast.xyz/s/SAFE1/' });
  assert.ok(html.includes("default-src 'none'"));
  assert.ok(html.includes('&lt;b&gt;Title&lt;/b&gt;'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(!html.includes('<img src=x'));
});
