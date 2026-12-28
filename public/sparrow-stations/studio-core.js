// Browser & CLI studio engine for personal broadcast stations (pointcast.home/station/v1).
// Generates canonical blocks sealed with the public dev-sequencer fixture,
// then independently replays every block through the pinned Rust WASM verifier
// before returning a signed station file. Private keys never leave the device.
import {
  DEV_SEQUENCER_KEY, accountLeaf, blake2b, blockHeaderHash, bodyHash, bytesToHex,
  devicePass, domainOf, hexToBytes, merkleRoot, paramsHash, sealDigest, signingHash,
  tezosAddress, txHash, txRoot,
} from "../chain/sdk/pointcast-chain.js";
import {
  FORMAT, MAX_PACKET, MAX_SHOWS, SOURCES, bookmark, continuity, encodePacket,
  homeParams, parsePacket, readStation, reference, validateShow,
} from "./protocol.js";

export {
  FORMAT, MAX_PACKET, MAX_SHOWS, SOURCES, bookmark, continuity, encodePacket,
  homeParams, parsePacket, readStation, reference, validateShow,
};

export const PUBLISH_PROOF_TAG = "pointcast.home/publish/v1";
export const GUIDE_URL = "https://officenoun.pages.dev/guide.xml";

const encoder = new TextEncoder();
const PKCS8_ED25519_PREFIX = hexToBytes("302e020100300506032b657004220420");
const EMPTY_MERKLE_ROOT = hexToBytes(merkleRoot([]));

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
    kind: { type: "human" },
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
    Uint8Array.of(1), // StationMode::Crew
    u32be(0), // crew len = 0
    pinned ? concat(Uint8Array.of(1), hexToBytes(pinned)) : Uint8Array.of(0),
    Uint8Array.of(0), // offer = None
    Uint8Array.of(2), encStr(owner), // Holder::Account(owner)
    u64be(1), // claimed_at = height 1
  );
  const stationRoot = merkleLeaf(stationBytes);
  const extRoot = merkleLeaf(concat(Uint8Array.of(5), stationRoot));
  return bytesToHex(blake2b(concat(
    encoder.encode("pointcast-chain/state/v3"),
    accountsRoot,
    EMPTY_MERKLE_ROOT,
    EMPTY_MERKLE_ROOT,
    extRoot,
    u64be(0),
  )));
}

let devSequencerKeyPromise = null;
async function devSequencerKey() {
  if (!devSequencerKeyPromise) {
    devSequencerKeyPromise = (async () => {
      // Public --dev sequencer fixture (pointcast-chain). Authority comes strictly
      // from the station owner's Ed25519 signatures, never from this seal.
      const seed = blake2b(encoder.encode("pointcast-dev/sequencer"));
      const pkcs8 = concat(PKCS8_ED25519_PREFIX, seed);
      return crypto.subtle.importKey("pkcs8", pkcs8, { name: "Ed25519" }, false, ["sign"]);
    })().catch(err => {
      devSequencerKeyPromise = null;
      throw err;
    });
  }
  return devSequencerKeyPromise;
}

function codeOK(code) {
  if (typeof code !== "string" || !/^[A-Z0-9]{1,16}$/.test(code)) {
    throw new Error("Use 1–16 A–Z letters or digits for your station code.");
  }
}

function showHash(show, previous) {
  const { title, source, note, created, slot, reference: ref } = show;
  return bodyHash(JSON.stringify({
    format: "pointcast.home/show/v1",
    previous,
    title,
    source,
    note,
    created,
    slot: slot && { start: slot.start, end: slot.end },
    reference: ref && reference(ref),
  }));
}

export async function studioKey(existing) {
  if (existing && (!existing.privateKey || existing.privateKey.extractable !== false ||
      !/^[0-9a-f]{64}$/.test(existing.publicKeyHex))) {
    throw new Error("The saved station key is unreadable.");
  }
  let record = existing ?? null;
  const signer = await devicePass({
    name: "magpie-studio",
    store: {
      get: () => record,
      put: (_, value) => { record = value; },
    },
  });
  return { signer, record };
}

export async function appendShow({ prior = null, code, show, signer, verifierBytes }) {
  codeOK(code);
  validateShow(show);
  const owner = tezosAddress(signer.publicKey);
  let priorShowsCount = 0;
  let priorPinned = null;
  if (prior) {
    const last = await readStation(prior, verifierBytes);
    if (last.owner !== owner || last.code !== code) {
      throw new Error("This station belongs to a different key or code.");
    }
    if (last.shows.length >= MAX_SHOWS) {
      throw new Error("This station has reached 64 shows. Save its archive.");
    }
    if (show.created <= last.shows.at(-1).created + 1) {
      throw new Error("Check this device’s clock before signing again.");
    }
    priorShowsCount = last.shows.length;
    priorPinned = last.posts.at(-1) ?? null;
  }

  const params = homeParams(owner);
  const genesis = paramsHash(params);
  const domain = domainOf(params.chain_id, genesis);
  const seqKey = await devSequencerKey();
  const blocks = prior ? prior.blocks.slice() : [];

  async function addBlock(fields, timestamp, postsCount, pinned) {
    const height = blocks.length + 1;
    const prev_hash = blocks.length === 0 ? genesis : blockHeaderHash(blocks.at(-1).header);
    const tx = { sender: owner, nonce: blocks.length, ...fields };
    const signature = await signer.signDigest(signingHash(tx, domain));
    const signed = { tx, public_key: signer.publicKey, signature };
    const tx_root = txRoot([signed]);
    const state_root = homeStateRoot(owner, code, height, postsCount, pinned);
    const unsignedHeader = { height, prev_hash, timestamp, tx_root, state_root };
    const sealBytes = await crypto.subtle.sign(
      { name: "Ed25519" },
      seqKey,
      hexToBytes(sealDigest(unsignedHeader, genesis)),
    );
    const header = { ...unsignedHeader, sequencer_sig: bytesToHex(new Uint8Array(sealBytes)) };
    blocks.push({ header, txs: [signed] });
    return txHash(signed);
  }

  if (!prior) {
    await addBlock({ type: "claim_station", code, name: code, mode: "crew", pid: null }, 0, 0, null);
  }
  const prevHashForShow = blockHeaderHash(blocks.at(-1).header);
  const postId = await addBlock(
    {
      type: "publish_block",
      channel: code,
      title: show.title,
      body_hash: showHash(show, prevHashForShow),
      media_uri: SOURCES[show.source].url,
    },
    show.created,
    priorShowsCount + 1,
    priorPinned,
  );
  await addBlock(
    { type: "set_station", code, crew: [], pinned: postId, owner_to: null },
    show.created + 1,
    priorShowsCount + 1,
    postId,
  );

  const packet = { format: FORMAT, code, shows: [...(prior?.shows ?? []), show], blocks };
  const text = encodePacket(packet);
  // Independently replay the entire chain with the pinned Rust WASM verifier before returning.
  const station = await readStation(parsePacket(text), verifierBytes);
  return { packet, text, station, postId, devSequencer: DEV_SEQUENCER_KEY };
}

export function publishProofMessage({ origin, code, tip_hash, height, timestamp }) {
  return `${PUBLISH_PROOF_TAG}\n${origin}\n${code}\n${tip_hash}\n${height}\n${timestamp}`;
}

export function publishProofDigest(fields) {
  return bytesToHex(blake2b(encoder.encode(publishProofMessage(fields))));
}

export async function signPublishProof(signer, fields) {
  const signature = await signer.signDigest(publishProofDigest(fields));
  return { ...fields, signature };
}

const escapeHtml = s => String(s ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");
const utcStamp = ms => new Date(ms).toISOString().slice(0, 16).replace("T", " ") + " UTC";
const pad2 = n => String(n).padStart(2, "0");

export function renderOfflineEdition(station, { hostedUrl = null } = {}) {
  const shows = station.shows.map((show, index) => ({
    ...show,
    number: index + 1,
    id: station.posts[index],
    sourceInfo: SOURCES[show.source],
    timestamp: new Date(show.created).toISOString(),
  }));
  const latest = shows.slice(-24).reverse();
  const entries = latest.map(s => {
    const slot = s.slot ? `<p class="slot">Guide slot · ${utcStamp(s.slot.start)} – ${utcStamp(s.slot.end)}</p>` : "";
    return `<article id="post-${s.id}">
    <a class="no" aria-label="Show ${s.number}" href="#post-${s.id}">${pad2(s.number)}</a>
    <div><div class="label">${escapeHtml(s.sourceInfo.name)} <time datetime="${s.timestamp}">${utcStamp(s.created)}</time></div>
    <h2 dir="auto">${escapeHtml(s.title)}</h2>
    ${s.note ? `<p dir="auto">${escapeHtml(s.note)}</p>` : ""}${slot}
    ${s.sourceInfo.url ? `<a class="visit" rel="noreferrer" href="${s.sourceInfo.url}">Open ${escapeHtml(s.sourceInfo.name)} ↗</a>` : ""}
    </div>
  </article>`;
  }).join("\n");
  const code = escapeHtml(station.code);
  const hostedNote = hostedUrl ? `<p>Hosted copy · <a rel="noreferrer" href="${escapeHtml(hostedUrl)}">${escapeHtml(hostedUrl)}</a></p>` : "";
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<title>${code} · Personal broadcast</title>
<style>
*{box-sizing:border-box} :root{color-scheme:light;--paper:#f7f2e5;--ink:#132f31;--mark:#ee5932;--dim:#455c57}
body{margin:0 auto;max-width:990px;padding:30px clamp(18px,5vw,60px);background:var(--paper);color:var(--ink);font:17px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}
a{color:inherit;text-underline-offset:.22em;text-decoration-thickness:1px}
a:hover{color:#973515}a:focus-visible,article:target{outline:3px solid #b03b1a;outline-offset:5px}
.mast,.label,.slot,.no,summary{font:650 12px/1.5 ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase}
.mast,.label{display:flex;justify-content:space-between;gap:6px 18px;flex-wrap:wrap}
.mast{border-block:2px solid;padding:9px 0}
h1,h2,p{margin:0}h1{font:900 clamp(38px,${Math.min(13, 121 / station.code.length)}vw,${Math.min(130, Math.floor(1060 / station.code.length))}px)/1 system-ui,sans-serif;letter-spacing:-.065em;margin:.16em 0 .04em}
article{display:grid;grid-template-columns:minmax(38px,10%) 1fr;gap:12px;border-top:2px solid;padding:27px 0 32px;scroll-margin:12px}
article>div{min-width:0}.no{color:#9d3519;align-self:start;font-size:20px;letter-spacing:0}
time,.slot,footer{color:var(--dim)}h2{font:normal clamp(30px,5vw,49px)/1.08 Georgia,serif;letter-spacing:-.035em;margin:10px 0}
p{max-width:62ch;margin-top:12px}.visit{display:inline-block;margin-top:17px;font-size:15px;font-weight:650}
footer{padding:9px 0 18px;font-size:14px;border-top:2px solid var(--ink)}summary{cursor:pointer;margin-top:19px}code{overflow-wrap:anywhere}
@media(max-width:550px){body{font-size:16px;padding-top:16px}.mast,.label{font-size:11px}article{padding:20px 0 24px;gap:3px}time{width:100%}.no{font-size:16px}}
</style>
<header>
  <div class="mast"><span>PointCast / Personal broadcast</span><span>${latest.length === shows.length ? pad2(shows.length) + (shows.length === 1 ? " show" : " shows") : "Latest " + latest.length + " of " + shows.length}</span></div>
  <h1>${code}</h1>
</header>
<main>${entries}</main>
<footer>
  <p>Times come from the broadcaster. Guide slots show the planned schedule. Source links open the channel as it is now.</p>
  <details><summary>Station details</summary>
  <p>This copy was made from a locally verified station file. To check a copy independently, ask the owner for the signed file and compare the address with one you trust.</p>
  <p>Owner · <code>${escapeHtml(station.owner)}</code><br>Local tip · <code>${escapeHtml(station.tip_hash)}</code></p>
  ${hostedNote}</details>
</footer>
</html>`;
}

// Office Noun XMLTV schedule parser (same safety rules as PointCast Broadcaster).
const DAY_MS = 24 * 60 * 60 * 1000;
function xmltvStamp(text) {
  const m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d) \+0000$/.exec(text || "");
  if (!m) return NaN;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
  return Number.isFinite(t) && new Date(t).toISOString().replace(/\D/g, "").slice(0, 14) === text.slice(0, 14) ? t : NaN;
}

export function parseGuide(xml, now = Date.now()) {
  if (typeof xml !== "string" || xml.length > 2_000_000 || /<!DOCTYPE|<!ENTITY|\0/i.test(xml)) {
    throw new Error("Invalid TV guide.");
  }
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const root = doc.documentElement;
  if (root?.localName !== "tv" || doc.querySelector("parsererror")) {
    throw new Error("The schedule is unreadable.");
  }
  const shows = { office: [], walls: [] };
  for (const el of root.children) {
    if (el.localName !== "programme") continue;
    const source = /^(office|walls)\.officenoun$/.exec(el.getAttribute("channel") || "")?.[1];
    if (!source) continue;
    const start = xmltvStamp(el.getAttribute("start"));
    const end = xmltvStamp(el.getAttribute("stop"));
    if (!(start < end && end - start <= DAY_MS && end > now && start < now + DAY_MS)) continue;
    const title = Array.from(el.children).find(c => c.localName === "title")?.textContent.trim();
    if (!title || /[\p{Cc}\u202a-\u202e\u2066-\u2069]/u.test(title) || encoder.encode(title).length > 200) continue;
    shows[source].push({ title, start, end });
  }
  for (const name of Object.keys(shows)) {
    let until = 0;
    shows[name] = shows[name]
      .sort((a, b) => a.start - b.start)
      .filter(s => {
        if (s.start < until) return false;
        until = s.end;
        return true;
      });
  }
  return shows;
}
