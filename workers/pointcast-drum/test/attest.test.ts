// Run: node --test --experimental-strip-types test/attest.test.ts   (Node ≥ 22.6)
// Vector: pointcast-chain crates/chain-core/tests/drum_attest.rs
// (attestation_digests_and_signatures_match_independent_js_vectors).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blake2b } from '@noble/hashes/blake2b';
import { bytesToHex, importAttestor, parseClaim, roomDigest, sessionDigest } from '../src/attest.ts';

const beat = bytesToHex(blake2b(new TextEncoder().encode('demo-beat'), { dkLen: 32 }));
const claim = parseClaim({
  chain_id: 'pointcast-dev',
  genesis: '22'.repeat(32),
  sender: 'tz1c8PEDNfj6UxoQM2XCyfTHM5KbGGgoqDrH',
  nonce: 17,
  room: 'drum-hall',
  players: [
    'pca1Cs6Mg7h5Keyg5fJvNwhyKzfopxRWNceVU',
    'tz1c8PEDNfj6UxoQM2XCyfTHM5KbGGgoqDrH',
    'tz2UahS9YSVKUxvbsNGWcLnAG1P8MDBuk625',
  ],
  beat_hash: beat,
  duration: 120,
  ended_at_ms: '1790000000000',
});

test('session and room digests match pointcast-chain byte-exact', () => {
  assert.equal(bytesToHex(sessionDigest(claim)), '6b06d91e270a9d3d62cded90357c33d7fce646b217d3e7fe3d125e7d66ad1638');
  assert.equal(bytesToHex(roomDigest(claim)), 'b11314f7929f11cc89379697dcb3f1608838d9e0e5653a0e5f83cf3579b1744d');
});

test('WebCrypto Ed25519 room signature matches the chain vector (test seed 0x04…)', async () => {
  const a = await importAttestor('04'.repeat(32));
  const sig = await a.sign(roomDigest(claim));
  assert.equal(
    bytesToHex(sig),
    '06e49ae2bb804e7fae7389191ae14fa4e447b1ac8d9d338a83ac00b6be582629f22613d3166a826f01775705585440034d71f456c5ae30e88dc2472b24343b09',
  );
  assert.equal(a.publicKeyHex.length, 64);
});

test('rejects unsorted players and bad hex', () => {
  assert.throws(() => parseClaim({ ...JSON.parse(JSON.stringify({ ...claim, nonce: '17', ended_at_ms: '1' })), players: ['tz2b', 'tz1a'] }), /sorted/);
  assert.throws(() => parseClaim({ chain_id: 'x', genesis: 'zz', sender: 's', nonce: 1, room: 'r', players: ['a'], beat_hash: '00'.repeat(32), duration: 1, ended_at_ms: 1 }), /hex|bytes/);
});
