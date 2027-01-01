import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { MH } from '../public/sparrow-stations/pins.js';
import { bookmark, continuity, MAX_PACKET, parsePacket, readStation } from '../public/sparrow-stations/protocol.js';
import { atom, feed, info } from '../src/lib/mh-edition.mjs';

const packet = parsePacket(await readFile('public/mh/station.json', 'utf8'));
const verifier = await readFile('public/chain/yard/verifier/pointcast_chain.wasm');
const first = { ...packet, shows: packet.shows.slice(0, 1), blocks: packet.blocks.slice(0, 3) };

test('MH verifies every signed show and extends the original checkpoint', async () => {
  const before = await readStation(first, verifier);
  const now = await readStation(packet, verifier);
  assert.deepEqual(bookmark(before), MH);
  assert.equal(continuity(null, before), 'first');
  assert.equal(continuity(MH, now), 'extended');
  assert.equal(continuity(bookmark(now), now), 'same');
  assert.throws(() => continuity(bookmark(now), before), /older/);
  assert.throws(() => continuity({ ...MH, owner: 'other' }, now), /different key/);
  assert.throws(() => continuity({ ...MH, genesis: '0'.repeat(64) }, now), /different key/);
  assert.throws(() => continuity({ ...MH, tip_hash: 'a'.repeat(64) }, now), /conflicts/);
  assert.equal(2 * now.shows.length + 1, now.height);
  assert.equal(now.posts.length, new Set(now.posts).size);
});

test('invalid files, edits to any old show and untrusted verifier bytes fail closed', async () => {
  for (const input of ['', '[', ' '.repeat(MAX_PACKET + 1), '{"code":"A","code":"B"}']) {
    assert.throws(() => parsePacket(input));
  }
  const changes = [
    p => { p.shows[0].note += ' changed'; },
    p => { p.shows[0].created++; },
    p => { p.shows[0].source = 'office'; },
    p => { p.shows[0].title = '\u202e'; },
    p => { p.shows[0].source = '__proto__'; },
    p => { p.blocks[1].txs[0].signature = '0'.repeat(128); },
    p => { p.blocks[2].txs[0].public_key.bytes = 'f'.repeat(64); },
    p => { p.blocks.at(-1).header.sequencer_sig = '0'.repeat(128); },
    p => { p.blocks.pop(); },
    p => { p.shows[0].script = 'invalid'; },
  ];
  for (const change of changes) {
    const altered = structuredClone(packet);
    change(altered);
    await assert.rejects(readStation(altered, verifier), String(change));
  }
  await assert.rejects(readStation(packet, new Uint8Array(5)), /does not match/);
});

test('Sparrow, Atom and the signed station retain exact post IDs and permalinks', async () => {
  const now = await readStation(packet, verifier);
  assert.equal(info.owner, MH.owner);
  assert.equal(info.tip_hash, now.tip_hash);
  assert.equal(feed.total, now.shows.length);
  assert.equal(feed.blocks.length, Math.min(24, feed.total));
  assert.equal(feed.signed_file, 'https://pointcast.xyz/mh/station.json');
  assert.equal(feed.updated_at, feed.blocks[0].timestamp);
  assert.equal(feed.blocks[0].id, info.pinned_post);
  for (const [i, block] of feed.blocks.entries()) {
    const show = now.shows.at(-1 - i);
    assert.equal(block.id, now.posts.at(-1 - i));
    assert.equal(block.url, '/mh/#post-' + block.id);
    assert.equal(block.channel, 'MH');
    assert.equal(block.title, show.title);
    assert.equal(block.dek, show.note);
    assert.equal(block.timestamp, new Date(show.created).toISOString());
    assert.ok(atom().includes('<id>' + feed.origin + block.url + '</id>'));
  }
  assert.equal((atom().match(/<entry>/g) ?? []).length, feed.blocks.length);
});
