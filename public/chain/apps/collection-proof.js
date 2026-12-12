// A Notary stamp on one manifest commits to each file it lists. Verification
// reads only from the pinned public devnet. A reset can erase the stamp.
// A match establishes the bytes, not ownership, authorship or a Tezos mint.
import { isHex64, isObj, isWhole } from './chain-kit.js';
import { checkStamp, hashFile, readReceipt, LIMITS } from './notary.js';

const API = 'https://pointcast-devnet.mhoydich.workers.dev';
const GENESIS = 'a720735b473383057ee11e885b2d32e1565470612364f13c0265c1a1c66f4280';
const CHAIN = 'pointcast-devnet-2';
const ID = /^[a-zA-Z0-9_-]{1,100}$/;
const SEGMENT = /^[a-zA-Z0-9_-][a-zA-Z0-9._-]*$/;

function safePath(path) {
  // Canonical relative asset paths only. No dot segments, URL schemes,
  // encoded separators, query strings, fragments or external origins.
  return typeof path === 'string' && path.length <= 512 &&
    path.split('/').every(part => SEGMENT.test(part));
}

/** Authenticate the exact bytes before parsing or using any relative paths. */
export async function readCollection(rawBytes, expectedHex) {
  if (!isHex64(expectedHex)) throw new Error('Missing or invalid manifest digest.');
  if (!(rawBytes instanceof ArrayBuffer || rawBytes instanceof Uint8Array) ||
      rawBytes.byteLength > LIMITS.fileBytes) throw new Error('Invalid manifest bytes.');
  // Snapshot the bytes so a caller cannot change them while hashing.
  const bytes = rawBytes instanceof ArrayBuffer ? new Uint8Array(rawBytes.slice(0)) : new Uint8Array(rawBytes);
  if ((await hashFile(bytes)).sha256 !== expectedHex) throw new Error('Manifest digest mismatch.');
  const manifest = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  if (!isObj(manifest) || manifest.schema !== 'pointcast.art-collection/v1' ||
      typeof manifest.title !== 'string' || !manifest.title.trim() ||
      !Array.isArray(manifest.items) || !manifest.items.length) {
    throw new Error('Invalid collection manifest.');
  }
  const ids = new Set(), paths = new Set();
  for (const item of manifest.items) {
    if (!isObj(item) || typeof item.id !== 'string' || !ID.test(item.id) ||
        !safePath(item.path) || !isHex64(item.sha256) || !isWhole(item.bytes)) {
      throw new Error('Invalid collection item.');
    }
    if (ids.has(item.id) || paths.has(item.path)) throw new Error('Duplicate item ID or path.');
    ids.add(item.id);
    paths.add(item.path);
    Object.freeze(item);
  }
  Object.freeze(manifest.items);
  return Object.freeze(manifest);
}

/** Compare a local File, Blob, Uint8Array or ArrayBuffer with a checked item. */
export async function verifyFile(bytes, item) {
  if (!isObj(item) || !isHex64(item.sha256) || !isWhole(item.bytes)) return false;
  if ((bytes?.size ?? bytes?.byteLength) !== item.bytes) return false;
  const file = await hashFile(bytes);
  return file.bytes === item.bytes && file.sha256 === item.sha256;
}

const failure = (reason, verdict = 'UNVERIFIED') => ({ ok: false, reason, verdict, stamp: null });

/** Verify the manifest, then the receipt against the signed Notary post.
 * The receipt is a lookup hint. It cannot select a network or supply a body.
 */
export async function verifyStamp(rawBytes, receipt) {
  let ref;
  try {
    ref = readReceipt(receipt);
    if (ref.chainId !== CHAIN || ref.genesis !== GENESIS || ref.api !== API) {
      return failure('Receipt is for another network.');
    }
    if (ref.bytes !== rawBytes.byteLength) return failure('Manifest size mismatch.');
    await readCollection(rawBytes, ref.sha256);
  } catch {
    return failure('Invalid receipt or mismatched collection manifest.');
  }
  try {
    const result = await checkStamp({ api: API, genesis: GENESIS, pinSource: 'pinned', ref, sha256: ref.sha256 });
    if (result.verdict !== 'STAMPED') return failure('The devnet stamp could not be verified.', result.verdict);
    if (result.newest) return failure('Waiting for the next block. Try again shortly.', 'PENDING');
    // The link step computes the target header hash and, when available, the
    // previous header's hash. Only the target header is the expanded group.
    const link = result.report.steps.find(step => step.id === 'link');
    const blockHash = link?.groups.find(group => group.collapsed === false && isHex64(group.hash))?.hash;
    if (ref.blockHash && ref.blockHash !== blockHash) return failure('Receipt block hash mismatch.');
    const s = result.stamp;
    if (!s || s.sha256 !== ref.sha256 || s.bytes !== ref.bytes ||
        s.bodyHash !== ref.bodyHash || s.sender !== ref.sender ||
        s.name !== ref.name || s.note !== ref.note ||
        (ref.timeMs && ref.timeMs !== s.timeMs)) return failure('Receipt differs from the signed stamp.');
    return { ok: true, reason: '', verdict: result.verdict, stamp: s };
  } catch {
    return failure('Block data unavailable. The devnet may be offline or have reset.');
  }
}
