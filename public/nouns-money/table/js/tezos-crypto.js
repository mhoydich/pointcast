/**
 * PointCast Signal — Pure-JS Tezos Cryptography (Ed25519 + Blake2b-160 + Base58Check)
 *
 * Produces real, protocol-valid Tezos `tz1...` addresses, `edpk...` public keys,
 * `edsig...` signatures, and canonical SHA-256 receipts compatible with TzStamp
 * and TZIP-21 / FA2 Passport Stamps.
 *
 * Zero external dependencies — runs identically in modern mobile browsers & Node 20+.
 */

// Tezos Base58Check prefixes (from Octez / Tezos protocol)
const PREFIX_TZ1 = new Uint8Array([6, 161, 159]); // tz1 (length 36)
const PREFIX_EDPK = new Uint8Array([13, 15, 37, 217]); // edpk (length 54)
const PREFIX_EDSIG = new Uint8Array([9, 245, 205, 134, 18]); // edsig (length 99)

const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const BASE58_MAP = new Int8Array(128).fill(-1);
for (let i = 0; i < BASE58_ALPHABET.length; i++) {
  BASE58_MAP[BASE58_ALPHABET.charCodeAt(i)] = i;
}

// ============================================================================
// Pure-JS RFC 7693 Blake2b (64-bit via BigInt for exactness and simplicity)
// ============================================================================

const BLAKE2B_IV = [
  0x6a09e667f3bcc908n, 0xbb67ae8584caa73bn,
  0x3c6ef372fe94f82bn, 0xa54ff53a5f1d36f1n,
  0x510e527fade682d1n, 0x9b05688c2b3e6c1fn,
  0x1f83d9abfb41bd6bn, 0x5be0cd19137e2179n,
];

const BLAKE2B_SIGMA = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  [14, 10, 4, 8, 9, 15, 13, 6, 1, 12, 0, 2, 11, 7, 5, 3],
  [11, 8, 12, 0, 5, 2, 15, 13, 10, 14, 3, 6, 7, 1, 9, 4],
  [7, 9, 3, 1, 13, 12, 11, 14, 2, 6, 5, 10, 4, 0, 15, 8],
  [9, 0, 5, 7, 2, 4, 10, 15, 14, 1, 11, 12, 6, 8, 3, 13],
  [2, 12, 6, 10, 0, 11, 8, 3, 4, 13, 7, 5, 15, 14, 1, 9],
  [12, 5, 1, 15, 14, 13, 4, 10, 0, 7, 6, 3, 9, 2, 8, 11],
  [13, 11, 7, 14, 12, 1, 3, 9, 5, 0, 15, 4, 8, 6, 2, 10],
  [6, 15, 14, 9, 11, 3, 0, 8, 12, 2, 13, 7, 1, 4, 10, 5],
  [10, 2, 8, 4, 7, 6, 1, 5, 15, 11, 9, 14, 3, 12, 13, 0],
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
  [14, 10, 4, 8, 9, 15, 13, 6, 1, 12, 0, 2, 11, 7, 5, 3],
];

const MASK64 = 0xffffffffffffffffn;

function rotr64(x, n) {
  return ((x >> BigInt(n)) | (x << BigInt(64 - n))) & MASK64;
}

function blake2bCompress(h, block, t, last) {
  const v = new Array(16);
  for (let i = 0; i < 8; i++) {
    v[i] = h[i];
    v[i + 8] = BLAKE2B_IV[i];
  }
  v[12] ^= t & MASK64;
  v[13] ^= (t >> 64n) & MASK64;
  if (last) v[14] ^= MASK64;

  const m = new Array(16);
  const view = new DataView(block.buffer, block.byteOffset, 128);
  for (let i = 0; i < 16; i++) {
    m[i] = view.getBigUint64(i * 8, true);
  }

  const G = (a, b, c, d, x, y) => {
    v[a] = (v[a] + v[b] + x) & MASK64;
    v[d] = rotr64(v[d] ^ v[a], 32);
    v[c] = (v[c] + v[d]) & MASK64;
    v[b] = rotr64(v[b] ^ v[c], 24);
    v[a] = (v[a] + v[b] + y) & MASK64;
    v[d] = rotr64(v[d] ^ v[a], 16);
    v[c] = (v[c] + v[d]) & MASK64;
    v[b] = rotr64(v[b] ^ v[c], 63);
  };

  for (let r = 0; r < 12; r++) {
    const s = BLAKE2B_SIGMA[r];
    G(0, 4, 8, 12, m[s[0]], m[s[1]]);
    G(1, 5, 9, 13, m[s[2]], m[s[3]]);
    G(2, 6, 10, 14, m[s[4]], m[s[5]]);
    G(3, 7, 11, 15, m[s[6]], m[s[7]]);
    G(0, 5, 10, 15, m[s[8]], m[s[9]]);
    G(1, 6, 11, 12, m[s[10]], m[s[11]]);
    G(2, 7, 8, 13, m[s[12]], m[s[13]]);
    G(3, 4, 9, 14, m[s[14]], m[s[15]]);
  }

  for (let i = 0; i < 8; i++) {
    h[i] ^= v[i] ^ v[i + 8];
  }
}

export function blake2b(input, outLen = 32) {
  const bytes = input instanceof Uint8Array ? input : new TextEncoder().encode(String(input));
  if (outLen < 1 || outLen > 64) throw new Error('blake2b outLen must be 1..64');

  const h = BLAKE2B_IV.slice();
  h[0] ^= 0x01010000n ^ BigInt(outLen);

  let offset = 0;
  let t = 0n;
  const block = new Uint8Array(128);

  while (bytes.length - offset > 128) {
    block.set(bytes.subarray(offset, offset + 128));
    offset += 128;
    t += 128n;
    blake2bCompress(h, block, t, false);
  }

  block.fill(0);
  const rem = bytes.length - offset;
  block.set(bytes.subarray(offset));
  t += BigInt(rem);
  blake2bCompress(h, block, t, true);

  const out = new Uint8Array(outLen);
  const full = new Uint8Array(64);
  const view = new DataView(full.buffer);
  for (let i = 0; i < 8; i++) {
    view.setBigUint64(i * 8, h[i], true);
  }
  out.set(full.subarray(0, outLen));
  return out;
}

// ============================================================================
// Base58 & Base58Check
// ============================================================================

export function base58Encode(bytes) {
  let num = 0n;
  for (const b of bytes) {
    num = (num << 8n) + BigInt(b);
  }
  let encoded = '';
  while (num > 0n) {
    const rem = Number(num % 58n);
    num = num / 58n;
    encoded = BASE58_ALPHABET[rem] + encoded;
  }
  for (const b of bytes) {
    if (b === 0) encoded = '1' + encoded;
    else break;
  }
  return encoded || '1';
}

export function base58Decode(str) {
  let num = 0n;
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    const val = code < 128 ? BASE58_MAP[code] : -1;
    if (val < 0) throw new Error(`Invalid Base58 character: ${str[i]}`);
    num = num * 58n + BigInt(val);
  }
  const out = [];
  while (num > 0n) {
    out.push(Number(num & 0xffn));
    num >>= 8n;
  }
  out.reverse();
  let leadingZeros = 0;
  for (let i = 0; i < str.length && str[i] === '1'; i++) leadingZeros++;
  const result = new Uint8Array(leadingZeros + out.length);
  result.set(out, leadingZeros);
  return result;
}

export async function sha256(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new TextEncoder().encode(String(bytes));
  const buf = await globalThis.crypto.subtle.digest('SHA-256', data);
  return new Uint8Array(buf);
}

export async function sha256Hex(input) {
  const hash = await sha256(input);
  return bytesToHex(hash);
}

export async function base58CheckEncode(prefix, payload) {
  const combined = new Uint8Array(prefix.length + payload.length);
  combined.set(prefix, 0);
  combined.set(payload, prefix.length);
  const first = await sha256(combined);
  const second = await sha256(first);
  const full = new Uint8Array(combined.length + 4);
  full.set(combined, 0);
  full.set(second.subarray(0, 4), combined.length);
  return base58Encode(full);
}

export async function base58CheckDecode(str, expectedPrefix) {
  const full = base58Decode(str);
  if (full.length < expectedPrefix.length + 4) {
    throw new Error('Base58Check string too short');
  }
  const data = full.subarray(0, full.length - 4);
  const checksum = full.subarray(full.length - 4);
  const first = await sha256(data);
  const second = await sha256(first);
  for (let i = 0; i < 4; i++) {
    if (checksum[i] !== second[i]) throw new Error('Invalid Base58Check checksum');
  }
  for (let i = 0; i < expectedPrefix.length; i++) {
    if (data[i] !== expectedPrefix[i]) throw new Error('Unexpected Base58Check prefix');
  }
  return data.subarray(expectedPrefix.length);
}

// ============================================================================
// Hex / Base64Url / Canonical JSON Helpers
// ============================================================================

export function bytesToHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function hexToBytes(hex) {
  const clean = hex.replace(/^0x/i, '');
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function bytesToBase64(bytes) {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

export function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** Deterministic sorted-key JSON serialization for cross-device signing */
export function canonicalJson(value) {
  if (value === null || typeof value !== 'object') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return '[' + value.map(canonicalJson).join(',') + ']';
  }
  const keys = Object.keys(value).filter((k) => value[k] !== undefined).sort();
  return '{' + keys.map((k) => JSON.stringify(k) + ':' + canonicalJson(value[k])).join(',') + '}';
}

// ============================================================================
// Tezos Identity (Ed25519 Ephemeral Session Key -> tz1 / edpk / edsig)
// ============================================================================

export async function deriveTz1FromPublicKey(rawPubKey32) {
  const pub = rawPubKey32 instanceof Uint8Array ? rawPubKey32 : new Uint8Array(rawPubKey32);
  if (pub.length !== 32) throw new Error('Ed25519 public key must be 32 bytes');
  const pkh = blake2b(pub, 20);
  return base58CheckEncode(PREFIX_TZ1, pkh);
}

export async function encodeEdpk(rawPubKey32) {
  return base58CheckEncode(PREFIX_EDPK, rawPubKey32);
}

export async function decodeEdpk(edpk) {
  return base58CheckDecode(edpk, PREFIX_EDPK);
}

export async function encodeEdsig(rawSig64) {
  return base58CheckEncode(PREFIX_EDSIG, rawSig64);
}

export async function decodeEdsig(edsig) {
  return base58CheckDecode(edsig, PREFIX_EDSIG);
}

export function shortTz(tz) {
  if (!tz || tz.length < 12) return tz || 'unknown';
  return `${tz.slice(0, 6)}…${tz.slice(-4)}`;
}

/**
 * Generates a fresh Ed25519 keypair with real Tezos tz1 & edpk encodings.
 */
export async function generateTezosIdentity(handle = '') {
  const keyPair = await globalThis.crypto.subtle.generateKey(
    { name: 'Ed25519' },
    true,
    ['sign', 'verify']
  );
  const rawPub = new Uint8Array(await globalThis.crypto.subtle.exportKey('raw', keyPair.publicKey));
  const pkcs8Priv = new Uint8Array(await globalThis.crypto.subtle.exportKey('pkcs8', keyPair.privateKey));
  const tz1 = await deriveTz1FromPublicKey(rawPub);
  const edpk = await encodeEdpk(rawPub);

  return {
    tz1,
    edpk,
    handle: handle || `node-${tz1.slice(-4).toLowerCase()}`,
    linkedTezDomain: '',
    linkedWalletTz: '',
    createdAt: new Date().toISOString(),
    privateKeyPkcs8B64: bytesToBase64(pkcs8Priv),
    publicKeyRawB64: bytesToBase64(rawPub),
    _privateKey: keyPair.privateKey,
    _publicKey: keyPair.publicKey,
  };
}

/**
 * Restores a serialized identity (from localStorage) into usable CryptoKey objects.
 */
export async function restoreTezosIdentity(serialized) {
  const pkcs8 = base64ToBytes(serialized.privateKeyPkcs8B64);
  const rawPub = base64ToBytes(serialized.publicKeyRawB64);
  const privateKey = await globalThis.crypto.subtle.importKey(
    'pkcs8',
    pkcs8,
    { name: 'Ed25519' },
    true,
    ['sign']
  );
  const publicKey = await globalThis.crypto.subtle.importKey(
    'raw',
    rawPub,
    { name: 'Ed25519' },
    true,
    ['verify']
  );
  return {
    ...serialized,
    _privateKey: privateKey,
    _publicKey: publicKey,
  };
}

/**
 * Signs an arbitrary JSON object (canonicalized) or string using the identity's Ed25519 key.
 * Returns { payloadHash, edsig, tz1, edpk }.
 */
export async function signPayload(identity, payload) {
  const canonical = typeof payload === 'string' ? payload : canonicalJson(payload);
  const msgBytes = new TextEncoder().encode(canonical);
  const sigBuf = await globalThis.crypto.subtle.sign('Ed25519', identity._privateKey, msgBytes);
  const rawSig = new Uint8Array(sigBuf);
  const edsig = await encodeEdsig(rawSig);
  const payloadHash = await sha256Hex(msgBytes);
  return {
    tz1: identity.tz1,
    edpk: identity.edpk,
    edsig,
    payloadHash,
  };
}

/**
 * Verifies an Ed25519 Tezos signature AND confirms that `edpk` actually derives `tz1`.
 */
export async function verifyPayloadSignature(payload, { tz1, edpk, edsig }) {
  try {
    const rawPub = await decodeEdpk(edpk);
    const derivedTz1 = await deriveTz1FromPublicKey(rawPub);
    if (tz1 && derivedTz1 !== tz1) {
      return { valid: false, reason: 'edpk does not match tz1 address' };
    }
    const rawSig = await decodeEdsig(edsig);
    const publicKey = await globalThis.crypto.subtle.importKey(
      'raw',
      rawPub,
      { name: 'Ed25519' },
      false,
      ['verify']
    );
    const canonical = typeof payload === 'string' ? payload : canonicalJson(payload);
    const msgBytes = new TextEncoder().encode(canonical);
    const ok = await globalThis.crypto.subtle.verify('Ed25519', publicKey, rawSig, msgBytes);
    return { valid: ok, derivedTz1, reason: ok ? null : 'signature mismatch' };
  } catch (err) {
    return { valid: false, reason: err.message };
  }
}

/**
 * Builds a Tezos TZIP-21 / TzStamp-compatible anchor receipt for any co-signed PointCast artifact.
 */
export async function buildTezosReceipt({ kind, title, roomCode, artifactData, witnesses = [] }) {
  const createdAt = new Date().toISOString();
  const body = {
    schema: 'pointcast.signal.receipt/v1',
    network: 'tezos:mainnet',
    kind,
    title,
    roomCode,
    createdAt,
    witnessCount: witnesses.length,
    witnesses: witnesses.map((w) => ({
      tz1: w.tz1,
      handle: w.handle || shortTz(w.tz1),
      edpk: w.edpk,
      edsig: w.edsig,
      linkedTez: w.linkedTezDomain || w.linkedWalletTz || null,
    })),
    artifactData,
  };
  const sha256Digest = await sha256Hex(canonicalJson(body));
  const blake2bDigest = bytesToHex(blake2b(canonicalJson(body), 32));

  return {
    id: `pc-${sha256Digest.slice(0, 12)}`,
    sha256: sha256Digest,
    blake2b256: blake2bDigest,
    tzStampUrl: `https://tzstamp.io/?hash=${sha256Digest}`,
    tzip21Metadata: {
      name: title,
      description: `PointCast Signal ${kind} co-signed locally in room ${roomCode} by ${witnesses.length} phone(s).`,
      creators: witnesses.map((w) => w.linkedTezDomain || w.linkedWalletTz || w.tz1),
      date: createdAt,
      tags: ['pointcast', 'signal', 'local-mesh', kind],
      attributes: [
        { name: 'Room', value: roomCode },
        { name: 'Witnesses', value: String(witnesses.length) },
        { name: 'Proof Hash (SHA-256)', value: sha256Digest },
        { name: 'Proof Hash (Blake2b)', value: blake2bDigest },
      ],
    },
    body,
  };
}
