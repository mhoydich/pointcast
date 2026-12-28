// Reader subset of pointcast-chain/tools/broadcaster/home.mjs, pointcast.home/station/v1.
// Only station owners sign the program and the previous block. A public
// test sequencer seal alone is never authority to change a show.
import {
  DEV_SEQUENCER_KEY, tezosAddress, paramsHash, txHash, bodyHash, blockHeaderHash,
} from "../chain/sdk/pointcast-chain.js";
import { PointcastVerifier, sha256Hex } from "../chain/yard/verifier/verify.js";

export const VERIFIER_SHA = "b8b761a757865f1dfa4a4dd986cc178be350c5cff46909d83eaa8f4763495877";
async function verifier(bytes) {
  requireThat(await sha256Hex(bytes) === VERIFIER_SHA, "This PointCast verifier does not match its pin.");
  return PointcastVerifier.load(bytes);
}

export const FORMAT = "pointcast.home/station/v1";
export const MAX_SHOWS = 64, MAX_PACKET = 384 * 1024;
export const SOURCES = Object.freeze({
  office: { name: "The Office", url: "https://officenoun.xyz/live/" },
  walls: { name: "The Walls", url: "https://officenoun.xyz/live/#walls" },
  town: { name: "PointCast", url: "https://pointcast.xyz/" },
  bulletin: { name: "My bulletin", url: null },
});
const encoder = new TextEncoder();
const bytes = s => encoder.encode(s).length;
const hash = s => typeof s === "string" && /^[0-9a-f]{64}$/.test(s);
const time = t => Number.isSafeInteger(t) && t >= 0 && t < 253402300799999;
function requireThat(ok, why) { if (!ok) throw new Error(why); }
function only(obj, names) {
  requireThat(obj && typeof obj === "object" && !Array.isArray(obj) &&
    Object.keys(obj).length === names.length && names.every(k => Object.hasOwn(obj, k)),
    "Unexpected fields in a station file.");
}
function plain(text, max, field, empty = false) {
  requireThat(typeof text === "string" && (empty || text.length > 0) && text.trim() === text &&
    !/[\p{Cc}\p{Cs}\u061c\u200b\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/u.test(text),
    "Use plain, trimmed text for " + field + ".");
  requireThat(bytes(text) <= max, "Keep " + field + " within " + max + " UTF-8 bytes.");
}

function codeOK(code) {
  requireThat(typeof code === "string" && /^[A-Z0-9]{1,16}$/.test(code),
    "Use 1–16 A–Z letters or digits for your station code.");
}

export function homeParams(owner) {
  return {
    chain_id: "pointcast-home-local",
    sequencer: { scheme: "ed25519", bytes: DEV_SEQUENCER_KEY },
    genesis_treasury: owner, genesis_treasury_amount: 0, max_supply: 0,
    tap_reward: 0, tap_window_blocks: 20, taps_per_window: 5,
    drum_reward_per_10s: 0, drum_session_cap_per_player: 100, drum_max_duration_secs: 3600,
    drum_max_players: 8, drum_attest_policy: "cosign", drum_attest_max_age_ms: 3600000,
    drum_clock_skew_ms: 30000, drum_attestor_admin: owner, drum_attestors_genesis: [],
    epoch_blocks: 28800, account_epoch_cap: 0, block_issuance_cap: 0,
    max_drop_supply: 10000, max_agents_per_owner: 16, max_txs_per_block: 1, anchor_interval: 100,
    launch: { stations: { house_codes: [], max_unopened: 32, max_delay_blocks: 10512000,
      max_stations: 1, max_capsules: 8192, max_account_stations: 1 } },
  };
}

// A signed reference to a public block is optional. Its inclusion on devnet-2
// can be checked separately. It doesn't put a home broadcast on that network.
export function reference(report) {
  return { height: report.height, tip_hash: report.tip_hash, state_root: report.state_root };
}

export function validateShow(show) {
  only(show, ["title", "source", "note", "created", "slot", "reference"]);
  plain(show.title, 200, "the title");
  plain(show.note, 640, "the note", true);
  requireThat(typeof show.source === "string" && Object.hasOwn(SOURCES, show.source), "Unknown source.");
  requireThat(time(show.created) && show.created > 0, "Invalid signing time.");
  if (show.slot !== null) {
    only(show.slot, ["start", "end"]);
    const { start, end } = show.slot;
    requireThat(["office", "walls"].includes(show.source) && time(start) && time(end) &&
      start < end && end - start <= 86400000, "Invalid Office Noun time slot.");
  }
  if (show.reference !== null) {
    only(show.reference, ["height", "tip_hash", "state_root"]);
    const r = show.reference;
    requireThat(Number.isSafeInteger(r.height) && r.height > 0 && hash(r.tip_hash) && hash(r.state_root),
      "Invalid public block reference.");
  }
}

// All fields shown by the receiver are committed by the owner. The previous
// block hash is inside the signed body too, since the dev sealer is public.
function showHash(show, previous) {
  const { title, source, note, created, slot, reference: ref } = show;
  return bodyHash(JSON.stringify({ format: "pointcast.home/show/v1", previous, title, source, note, created,
    slot: slot && { start: slot.start, end: slot.end }, reference: ref && reference(ref) }));
}
function claim(code) {
  return { type: "claim_station", code, name: code, mode: "crew", pid: null };
}
function post(code, show, previous) {
  return { type: "publish_block", channel: code, title: show.title,
    body_hash: showHash(show, previous), media_uri: SOURCES[show.source].url };
}
function pin(code, id) { return { type: "set_station", code, crew: [], pinned: id, owner_to: null }; }

export function encodePacket(packet) {
  const text = JSON.stringify(packet);
  requireThat(bytes(text) <= MAX_PACKET, "The station file is too large.");
  return text;
}
export function parsePacket(text) {
  requireThat(typeof text === "string" && bytes(text) <= MAX_PACKET, "Expected a small station file.");
  let packet;
  try { packet = JSON.parse(text); } catch { throw new Error("This file is not station JSON."); }
  // Own compact wire format only. Refuse duplicate members, rounded numbers
  // and alternate encodings before either a human or the verifier sees them.
  requireThat(encodePacket(packet) === text.trim(), "Use the original, unmodified station file.");
  return packet;
}
function inspectBlock(block, i, ownerKey, tx, timestamp) {
  only(block, ["header", "txs"]);
  const h = block.header;
  only(h, ["height", "prev_hash", "timestamp", "tx_root", "state_root", "sequencer_sig"]);
  requireThat(h.height === i + 1 && h.timestamp === timestamp && hash(h.prev_hash) && hash(h.tx_root) &&
    hash(h.state_root) && typeof h.sequencer_sig === "string" && /^[0-9a-f]{128}$/.test(h.sequencer_sig) &&
    Array.isArray(block.txs) && block.txs.length === 1, "Invalid local block " + (i + 1) + ".");
  const signed = block.txs[0];
  only(signed, ["public_key", "tx", "signature"]);
  only(signed.public_key, ["scheme", "bytes"]);
  requireThat(signed.public_key.scheme === "ed25519" && signed.public_key.bytes === ownerKey &&
    typeof signed.signature === "string" && /^[0-9a-f]{128}$/.test(signed.signature),
    "The station signing key changed or a signature is missing.");
  only(signed.tx, Object.keys(tx));
  for (const k of Object.keys(tx)) {
    requireThat(JSON.stringify(signed.tx[k]) === JSON.stringify(tx[k]),
      "The program, owner or pin differs from the signed record in block " + (i + 1) + ".");
  }
  return txHash(signed);
}

export async function readStation(packet, verifierBytes) {
  only(packet, ["format", "code", "shows", "blocks"]);
  const { format, code, shows, blocks } = packet;
  requireThat(format === FORMAT, "Choose a PointCast home station file.");
  codeOK(code);
  requireThat(Array.isArray(shows) && shows.length >= 1 && shows.length <= MAX_SHOWS &&
    Array.isArray(blocks) && blocks.length === 1 + 2 * shows.length, "Incomplete station history.");
  const key = blocks[0]?.txs?.[0]?.public_key?.bytes;
  requireThat(hash(key), "Missing station public key.");
  const owner = tezosAddress({ scheme: "ed25519", bytes: key });
  const params = homeParams(owner), genesis = paramsHash(params);
  function check(index, fields, timestamp) {
    return inspectBlock(blocks[index], index, key, { sender: owner, nonce: index, ...fields }, timestamp);
  }
  check(0, claim(code), 0);
  const posts = [];
  let previousTime = 0;
  for (const [index, show] of shows.entries()) {
    validateShow(show);
    requireThat(show.created > previousTime, "The station clock moved backwards.");
    const i = 2 * index + 1;
    const id = check(i, post(code, show, blockHeaderHash(blocks[i - 1].header)), show.created);
    check(i + 1, pin(code, id), show.created + 1);
    posts.push(id);
    previousTime = show.created + 1;
  }
  const v = await verifier(verifierBytes);
  v.call("verifier.new", { params, genesis });
  const result = v.call("verifier.push", { blocks });
  requireThat(!result.fault && result.height === blocks.length && result.blocks.length === blocks.length &&
    result.block_hash === blockHeaderHash(blocks.at(-1).header) &&
    result.blocks.at(-1).txs[0].payload.pinned === posts.at(-1),
    "The PointCast verifier rejected the signed history.");
  return { code, owner, genesis, posts, height: result.height, tip_hash: result.block_hash,
    state_root: result.state_root, shows, hashes: result.checkpoints.map(c => c.block_hash) };
}

export function bookmark(station) {
  return { code: station.code, owner: station.owner, genesis: station.genesis,
    height: station.height, tip_hash: station.tip_hash };
}
export function continuity(saved, station) {
  if (!saved) return "first";
  requireThat(saved.code === station.code && saved.owner === station.owner && saved.genesis === station.genesis,
    "A different key is using this station code. Your saved station is unchanged.");
  requireThat(Number.isSafeInteger(saved.height) && saved.height > 0 && station.height >= saved.height,
    "This file is older than the station you saved.");
  requireThat(station.hashes[saved.height - 1] === saved.tip_hash, "The file conflicts with your saved history.");
  return saved.height === station.height ? "same" : "extended";
}
