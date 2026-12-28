// Server-side pure-JS verifier, continuity rules, and feed/Atom builders
// for hosted personal broadcast stations (pointcast.home/station/v1).
//
// Cloudflare Pages Functions cannot run runtime WebAssembly.compile(bytes).
// This module checks every field, Ed25519 owner signature, dev-sequencer seal,
// Merkle tx_root, header hash chain, and exact v3 state_root — bit-for-bit
// equivalent to the pinned Rust verifier WASM (pointcast_chain.wasm).
import {
  DEV_SEQUENCER_KEY, accountLeaf, blake2b, blockHeaderHash, bodyHash, bytesToHex,
  domainOf, hexToBytes, isWeakEd25519Key, merkleRoot, paramsHash, sealDigest,
  signingHash, tezosAddress, txHash, txRoot, verifyEd25519,
} from '../../public/chain/sdk/pointcast-chain.js';

export const FORMAT = 'pointcast.home/station/v1';
export const PUBLISH_PROOF_TAG = 'pointcast.home/publish/v1';
export const MAX_SHOWS = 64;
export const MAX_PACKET = 384 * 1024;
export const PROOF_WINDOW_MS = 5 * 60 * 1000;
export const SITE_ORIGIN = 'https://pointcast.xyz';

// Reserved codes that have dedicated first-party routes or avoid path ambiguity.
export const RESERVED_CODES = new Set([
  'MH',
  'API',
  'ADMIN',
  'AUTH',
  'MAGPIE',
  'SPARROW',
  'STATIONS',
  'INDEX',
]);

export const SOURCES = Object.freeze({
  office: { name: 'The Office', url: 'https://officenoun.xyz/live/' },
  walls: { name: 'The Walls', url: 'https://officenoun.xyz/live/#walls' },
  town: { name: 'PointCast', url: 'https://pointcast.xyz/' },
  bulletin: { name: 'My bulletin', url: null },
});

const encoder = new TextEncoder();
const EMPTY_MERKLE_ROOT = hexToBytes(merkleRoot([]));

export class StationError extends Error {
  constructor(code, message, status = 400) {
    super(message);
    this.name = 'StationError';
    this.code = code;
    this.status = status;
  }
}

const byteLen = (s) => encoder.encode(s).length;
const isHash64 = (s) => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s);
const isSig128 = (s) => typeof s === 'string' && /^[0-9a-f]{128}$/.test(s);
const isTime = (t) => Number.isSafeInteger(t) && t >= 0 && t < 253402300799999;

function requireThat(ok, code, why, status = 400) {
  if (!ok) throw new StationError(code, why, status);
}

function only(obj, names) {
  requireThat(
    obj && typeof obj === 'object' && !Array.isArray(obj) &&
      Object.keys(obj).length === names.length &&
      names.every((k) => Object.hasOwn(obj, k)),
    'bad-shape',
    'Unexpected fields in a station file.',
  );
}

function plain(text, max, field, empty = false) {
  requireThat(
    typeof text === 'string' && (empty || text.length > 0) && text.trim() === text &&
      !/[\p{Cc}\p{Cs}\u061c\u200b\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/u.test(text),
    'bad-text',
    'Use plain, trimmed text for ' + field + '.',
  );
  requireThat(byteLen(text) <= max, 'too-long', 'Keep ' + field + ' within ' + max + ' UTF-8 bytes.');
}

export function normalizeCode(raw) {
  if (typeof raw !== 'string') return null;
  const code = raw.trim().toUpperCase();
  return /^[A-Z0-9]{1,16}$/.test(code) ? code : null;
}

export function isReservedCode(code) {
  return RESERVED_CODES.has(String(code || '').toUpperCase());
}

export function homeParams(owner) {
  return {
    chain_id: 'pointcast-home-local',
    sequencer: { scheme: 'ed25519', bytes: DEV_SEQUENCER_KEY },
    genesis_treasury: owner, genesis_treasury_amount: 0, max_supply: 0,
    tap_reward: 0, tap_window_blocks: 20, taps_per_window: 5,
    drum_reward_per_10s: 0, drum_session_cap_per_player: 100, drum_max_duration_secs: 3600,
    drum_max_players: 8, drum_attest_policy: 'cosign', drum_attest_max_age_ms: 3600000,
    drum_clock_skew_ms: 30000, drum_attestor_admin: owner, drum_attestors_genesis: [],
    epoch_blocks: 28800, account_epoch_cap: 0, block_issuance_cap: 0,
    max_drop_supply: 10000, max_agents_per_owner: 16, max_txs_per_block: 1, anchor_interval: 100,
    launch: {
      stations: {
        house_codes: [], max_unopened: 32, max_delay_blocks: 10512000,
        max_stations: 1, max_capsules: 8192, max_account_stations: 1,
      },
    },
  };
}

function concat(...parts) {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.length;
  }
  return out;
}
function u32be(n) {
  const b = new Uint8Array(4);
  new DataView(b.buffer).setUint32(0, n, false);
  return b;
}
function u64be(n) {
  const b = new Uint8Array(8);
  new DataView(b.buffer).setBigUint64(0, BigInt(n), false);
  return b;
}
function encStr(s) {
  const b = encoder.encode(s);
  return concat(u32be(b.length), b);
}
function merkleLeaf(data) {
  return blake2b(concat(Uint8Array.of(0), data));
}

export function homeStateRoot(owner, code, nonce, posts, pinned) {
  const acct = {
    address: owner,
    kind: { type: 'human' },
    balance: 0,
    nonce,
    posts,
    drum_sessions: 0,
    taps: 0,
    agents: 0,
    tap_window: 0,
    taps_in_window: 0,
    epoch: 0,
    issued_in_epoch: 0,
    drum_until_ms: 0,
    drops: {},
  };
  const accountsRoot = hexToBytes(accountLeaf(acct));
  const stationBytes = concat(
    encStr(code),
    encStr(owner),
    encStr(code),
    Uint8Array.of(1),
    u32be(0),
    pinned ? concat(Uint8Array.of(1), hexToBytes(pinned)) : Uint8Array.of(0),
    Uint8Array.of(0),
    Uint8Array.of(2), encStr(owner),
    u64be(1),
  );
  const stationRoot = merkleLeaf(stationBytes);
  const extRoot = merkleLeaf(concat(Uint8Array.of(5), stationRoot));
  return bytesToHex(blake2b(concat(
    encoder.encode('pointcast-chain/state/v3'),
    accountsRoot,
    EMPTY_MERKLE_ROOT,
    EMPTY_MERKLE_ROOT,
    extRoot,
    u64be(0),
  )));
}

function validateShow(show) {
  only(show, ['title', 'source', 'note', 'created', 'slot', 'reference']);
  plain(show.title, 200, 'the title');
  plain(show.note, 640, 'the note', true);
  requireThat(typeof show.source === 'string' && Object.hasOwn(SOURCES, show.source), 'bad-source', 'Unknown source.');
  requireThat(isTime(show.created) && show.created > 0, 'bad-time', 'Invalid signing time.');
  if (show.slot !== null) {
    only(show.slot, ['start', 'end']);
    const { start, end } = show.slot;
    requireThat(
      ['office', 'walls'].includes(show.source) && isTime(start) && isTime(end) &&
        start < end && end - start <= 86400000,
      'bad-slot',
      'Invalid Office Noun time slot.',
    );
  }
  if (show.reference !== null) {
    only(show.reference, ['height', 'tip_hash', 'state_root']);
    const r = show.reference;
    requireThat(
      Number.isSafeInteger(r.height) && r.height > 0 && isHash64(r.tip_hash) && isHash64(r.state_root),
      'bad-reference',
      'Invalid public block reference.',
    );
  }
}

function showHash(show, previous) {
  const { title, source, note, created, slot, reference: ref } = show;
  return bodyHash(JSON.stringify({
    format: 'pointcast.home/show/v1',
    previous,
    title,
    source,
    note,
    created,
    slot: slot && { start: slot.start, end: slot.end },
    reference: ref && { height: ref.height, tip_hash: ref.tip_hash, state_root: ref.state_root },
  }));
}

export function parseCompactPacket(rawText) {
  requireThat(typeof rawText === 'string' && rawText.length > 0 && byteLen(rawText) <= MAX_PACKET,
    'too-large', 'Expected a station file up to 384 KiB.', 413);
  const trimmed = rawText.trim();
  let packet;
  try { packet = JSON.parse(trimmed); } catch {
    throw new StationError('bad-json', 'This payload is not valid station JSON.');
  }
  const canonical = JSON.stringify(packet);
  requireThat(byteLen(canonical) <= MAX_PACKET, 'too-large', 'The station file exceeds 384 KiB.', 413);
  requireThat(canonical === trimmed, 'non-canonical', 'Use the original, unmodified compact station JSON.');
  return { packet, raw: canonical };
}

export async function verifyStationPacket(rawText) {
  const { packet, raw } = parseCompactPacket(rawText);
  only(packet, ['format', 'code', 'shows', 'blocks']);
  const { format, code, shows, blocks } = packet;
  requireThat(format === FORMAT, 'bad-format', 'Choose a PointCast home station file.');
  requireThat(typeof code === 'string' && /^[A-Z0-9]{1,16}$/.test(code),
    'bad-code', 'Use 1–16 A–Z letters or digits for your station code.');
  requireThat(
    Array.isArray(shows) && shows.length >= 1 && shows.length <= MAX_SHOWS &&
      Array.isArray(blocks) && blocks.length === 1 + 2 * shows.length,
    'incomplete-history',
    'Incomplete station history.',
  );

  const pubkey = blocks[0]?.txs?.[0]?.public_key?.bytes;
  requireThat(isHash64(pubkey), 'bad-key', 'Missing station public key.');
  requireThat(!isWeakEd25519Key(hexToBytes(pubkey)), 'weak-key', 'Station signing key is invalid.');

  const owner = tezosAddress({ scheme: 'ed25519', bytes: pubkey });
  const params = homeParams(owner);
  const genesis = paramsHash(params);
  const domain = domainOf(params.chain_id, genesis);

  const hashes = [];
  const posts = [];
  let expectedPrev = genesis;
  let postsCount = 0;
  let currentPin = null;

  async function verifyBlock(index, expectedFields, expectedTimestamp, nextPostsCount, nextPin) {
    const block = blocks[index];
    only(block, ['header', 'txs']);
    const h = block.header;
    only(h, ['height', 'prev_hash', 'timestamp', 'tx_root', 'state_root', 'sequencer_sig']);
    requireThat(
      h.height === index + 1 &&
        h.prev_hash === expectedPrev &&
        h.timestamp === expectedTimestamp &&
        isHash64(h.tx_root) &&
        isHash64(h.state_root) &&
        isSig128(h.sequencer_sig) &&
        Array.isArray(block.txs) &&
        block.txs.length === 1,
      'bad-block',
      'Invalid local block ' + (index + 1) + '.',
    );

    const signed = block.txs[0];
    only(signed, ['public_key', 'tx', 'signature']);
    only(signed.public_key, ['scheme', 'bytes']);
    requireThat(
      signed.public_key.scheme === 'ed25519' &&
        signed.public_key.bytes === pubkey &&
        isSig128(signed.signature),
      'bad-signature',
      'The station signing key changed or a signature is missing.',
    );

    const expectedTx = { sender: owner, nonce: index, ...expectedFields };
    only(signed.tx, Object.keys(expectedTx));
    for (const k of Object.keys(expectedTx)) {
      requireThat(
        JSON.stringify(signed.tx[k]) === JSON.stringify(expectedTx[k]),
        'tx-mismatch',
        'The program, owner or pin differs from the signed record in block ' + (index + 1) + '.',
      );
    }

    const computedTxRoot = txRoot([signed]);
    requireThat(h.tx_root === computedTxRoot, 'bad-tx-root', 'Transaction root mismatch at block ' + (index + 1) + '.');

    const computedStateRoot = homeStateRoot(owner, code, index + 1, nextPostsCount, nextPin);
    requireThat(h.state_root === computedStateRoot, 'bad-state-root', 'State root mismatch at block ' + (index + 1) + '.');

    const ownerSigOk = await verifyEd25519(pubkey, hexToBytes(signingHash(signed.tx, domain)), signed.signature);
    requireThat(ownerSigOk === true, 'bad-owner-sig', 'Owner signature rejected at block ' + (index + 1) + '.');

    const sealOk = await verifyEd25519(DEV_SEQUENCER_KEY, hexToBytes(sealDigest(h, genesis)), h.sequencer_sig);
    requireThat(sealOk === true, 'bad-seal', 'Block seal rejected at block ' + (index + 1) + '.');

    const headerHash = blockHeaderHash(h);
    hashes.push(headerHash);
    expectedPrev = headerHash;
    postsCount = nextPostsCount;
    currentPin = nextPin;
    return txHash(signed);
  }

  await verifyBlock(0, { type: 'claim_station', code, name: code, mode: 'crew', pid: null }, 0, 0, null);

  let previousTime = 0;
  for (let index = 0; index < shows.length; index++) {
    const show = shows[index];
    validateShow(show);
    requireThat(show.created > previousTime, 'clock-backwards', 'The station clock moved backwards.');
    const postIndex = 2 * index + 1;
    const prevHashForShow = hashes[postIndex - 1];
    const postId = await verifyBlock(
      postIndex,
      {
        type: 'publish_block',
        channel: code,
        title: show.title,
        body_hash: showHash(show, prevHashForShow),
        media_uri: SOURCES[show.source].url,
      },
      show.created,
      postsCount + 1,
      currentPin,
    );
    await verifyBlock(
      postIndex + 1,
      { type: 'set_station', code, crew: [], pinned: postId, owner_to: null },
      show.created + 1,
      postsCount,
      postId,
    );
    posts.push(postId);
    previousTime = show.created + 1;
  }

  return {
    code,
    owner,
    pubkey,
    genesis,
    posts,
    height: blocks.length,
    tip_hash: hashes.at(-1),
    state_root: blocks.at(-1).header.state_root,
    pinned_post: posts.at(-1),
    shows,
    hashes,
    raw,
  };
}

export function publishProofMessage({ origin, code, tip_hash, height, timestamp }) {
  return `${PUBLISH_PROOF_TAG}\n${origin}\n${code}\n${tip_hash}\n${height}\n${timestamp}`;
}

export async function verifyPublishProof({ pubkey, origin, code, tip_hash, height, timestamp, signature, now = Date.now() }) {
  requireThat(
    Number.isSafeInteger(timestamp) && Math.abs(now - timestamp) <= PROOF_WINDOW_MS,
    'stale-proof',
    'Publish authorization timestamp is missing or expired. Check your clock and try again.',
    401,
  );
  requireThat(isSig128(signature), 'bad-proof', 'Missing or malformed publish signature.', 401);
  const digest = blake2b(encoder.encode(publishProofMessage({ origin, code, tip_hash, height, timestamp })));
  const ok = await verifyEd25519(pubkey, digest, signature);
  requireThat(ok === true, 'bad-proof', 'Publish signature does not match this station key.', 401);
}

export function checkContinuity(existing, incoming) {
  if (!existing) return 'created';
  if (existing.code !== incoming.code || existing.owner !== incoming.owner || existing.genesis !== incoming.genesis) {
    throw new StationError(
      'code-taken',
      `Station code ${incoming.code} already belongs to another station key.`,
      409,
    );
  }
  if (incoming.height === existing.height && incoming.tip_hash === existing.tip_hash) {
    return 'same';
  }
  if (incoming.height < existing.height) {
    throw new StationError(
      'rollback',
      'This copy is older than the live station history on PointCast.',
      409,
    );
  }
  if (incoming.height === existing.height || incoming.hashes[existing.height - 1] !== existing.tip_hash) {
    throw new StationError(
      'fork',
      'This copy conflicts with the live station history on PointCast.',
      409,
    );
  }
  return 'extended';
}

export function hydrateStoredPacket(rawText, expected = null) {
  const { packet, raw } = parseCompactPacket(rawText);
  const { code, shows, blocks } = packet;
  const pubkey = blocks[0].txs[0].public_key.bytes;
  const owner = tezosAddress({ scheme: 'ed25519', bytes: pubkey });
  const genesis = paramsHash(homeParams(owner));
  const hashes = blocks.map((b) => blockHeaderHash(b.header));
  const posts = shows.map((_, i) => txHash(blocks[2 * i + 1].txs[0]));
  const tip_hash = hashes.at(-1);
  if (expected && (code !== expected.code || owner !== expected.owner || tip_hash !== expected.tip_hash)) {
    throw new StationError('stored-mismatch', 'Stored station record does not match its index.', 500);
  }
  return {
    code,
    owner,
    pubkey,
    genesis,
    posts,
    height: blocks.length,
    tip_hash,
    state_root: blocks.at(-1).header.state_root,
    pinned_post: posts.at(-1),
    shows,
    hashes,
    raw,
  };
}

export function buildStationFeed(station, { origin = SITE_ORIGIN, basePath = `/s/${station.code}/` } = {}) {
  const shows = station.shows.map((show, i) => ({
    ...show,
    id: station.posts[i],
    number: i + 1,
    sourceInfo: SOURCES[show.source],
    timestamp: new Date(show.created).toISOString(),
    url: `${basePath}#post-${station.posts[i]}`,
  })).reverse();

  const info = {
    code: station.code,
    owner: station.owner,
    genesis: station.genesis,
    height: station.height,
    tip_hash: station.tip_hash,
    state_root: station.state_root,
    scope: 'pointcast-home-local',
    shows: station.shows.length,
    pinned_post: station.pinned_post ?? station.posts.at(-1),
    public_references_checked: false,
  };

  return {
    total: shows.length,
    window: 24,
    updated_at: shows[0].timestamp,
    origin,
    station: info,
    signed_file: `${origin}${basePath}station.json`,
    blocks: shows.slice(0, 24).map((show) => ({
      id: show.id,
      title: show.title,
      dek: show.note,
      channel: info.code,
      timestamp: show.timestamp,
      url: show.url,
      source_url: show.sourceInfo.url,
      slot: show.slot,
      type: show.source === 'bulletin' ? 'NOTE' : show.source === 'town' ? 'LINK' : 'WATCH',
    })),
  };
}

const xmlEscape = (value) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

export function buildStationAtom(feed, { basePath = `/s/${feed.station.code}/` } = {}) {
  const origin = feed.origin || SITE_ORIGIN;
  const code = xmlEscape(feed.station.code);
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <id>${origin}${basePath}</id>
  <title>PointCast · ${code}</title>
  <author><name>${code}</name></author>
  <updated>${feed.updated_at}</updated>
  <link href="${origin}${basePath}feed.xml" rel="self" type="application/atom+xml"/>
  <link href="${origin}${basePath}" rel="alternate" type="text/html"/>
  <link href="${origin}${basePath}station.json" rel="related" type="application/json"/>
${feed.blocks.map((block) => `  <entry>
    <id>${origin}${block.url}</id>
    <title>${xmlEscape(block.title)}</title>
    <updated>${block.timestamp}</updated>
    <link href="${origin}${block.url}"/>
    <content type="text">${xmlEscape(block.dek || block.title)}</content>
  </entry>`).join('\n')}
</feed>\n`;
}
