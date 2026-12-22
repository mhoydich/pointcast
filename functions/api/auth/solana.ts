/**
 * /api/auth/solana
 *
 * Sign in with a Solana wallet. The browser half (loginWithPhantom in
 * src/lib/auth/client.ts) asks the wallet to sign a short sentence; this checks
 * it and links a `phantom` identity. Nothing here builds, asks for or accepts a
 * transaction.
 *
 * Same rules as /api/auth/tezos: our origin, five minutes, one use per nonce.
 * A Solana address is the Ed25519 public key itself, so the address in the
 * signed text is the key the signature is checked against.
 */

import type { AuthIdentity } from '../../../src/lib/auth/types';
import {
  IdentityConflictError,
  authJson,
  hasAuthStorage,
  issueSession,
  readAuthState,
  readSessionFromRequest,
  upsertUserForIdentity,
  withSessionCookie,
  writeAuthState,
  type AuthEnv,
} from './session.ts';

interface SolanaAuthBody {
  address?: unknown;
  message?: unknown;
  signature?: unknown;
}

const LOGIN_PREFIX = 'PointCast Solana Login';
const MESSAGE_TTL_MS = 5 * 60 * 1000;
const MAX_MESSAGE_LENGTH = 1000;
const NONCE_PREFIX = 'auth-nonce:solana:';
const BASE58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

/** Base58 to exactly 32 bytes, or null. */
function decodeAddress(address: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)) return null;
  let value = 0n;
  for (const character of address) value = value * 58n + BigInt(BASE58.indexOf(character));
  const bytes: number[] = [];
  while (value > 0n) {
    bytes.unshift(Number(value & 255n));
    value >>= 8n;
  }
  for (const character of address) {
    if (character !== '1') break;
    bytes.unshift(0);
  }
  return bytes.length === 32 ? Uint8Array.from(bytes) : null;
}

function decodeSignature(signature: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[A-Za-z0-9+/]{86}==$/.test(signature)) return null;
  return Uint8Array.from(atob(signature), (character) => character.charCodeAt(0));
}

function parseSignedMessage(message: string): Record<string, string> | null {
  const lines = message.split('\n');
  if (lines[0] !== LOGIN_PREFIX) return null;
  const fields: Record<string, string> = Object.create(null);
  for (const line of lines.slice(1)) {
    const separatorIndex = line.indexOf(': ');
    if (separatorIndex <= 0) return null;
    const key = line.slice(0, separatorIndex);
    // A repeated field would let the wallet show one value and us read another.
    if (key in fields) return null;
    fields[key] = line.slice(separatorIndex + 2);
  }
  return fields;
}

async function signatureIsValid(
  key: Uint8Array<ArrayBuffer>,
  signature: Uint8Array<ArrayBuffer>,
  message: string,
): Promise<boolean> {
  try {
    const publicKey = await crypto.subtle.importKey('raw', key, { name: 'Ed25519' }, false, ['verify']);
    return await crypto.subtle.verify({ name: 'Ed25519' }, publicKey, signature, new TextEncoder().encode(message));
  } catch {
    return false;
  }
}

export const onRequestPost: PagesFunction<AuthEnv> = async ({ request, env }) => {
  if (!hasAuthStorage(env)) return authJson({ ok: false, reason: 'kv-not-bound' }, { status: 500 });

  let body: SolanaAuthBody | null;
  try {
    body = (await request.json()) as SolanaAuthBody | null;
  } catch {
    return authJson({ ok: false, reason: 'bad-body' }, { status: 400 });
  }

  const address = typeof body?.address === 'string' ? body.address : '';
  const message = typeof body?.message === 'string' ? body.message : '';
  const signatureText = typeof body?.signature === 'string' ? body.signature : '';
  if (!address || !message || !signatureText) {
    return authJson({ ok: false, reason: 'missing-fields' }, { status: 400 });
  }

  const key = decodeAddress(address);
  if (!key) return authJson({ ok: false, reason: 'bad-address' }, { status: 400 });
  const signature = decodeSignature(signatureText);
  if (!signature) return authJson({ ok: false, reason: 'bad-signature' }, { status: 400 });

  const fields = message.length <= MAX_MESSAGE_LENGTH ? parseSignedMessage(message) : null;
  if (!fields) return authJson({ ok: false, reason: 'bad-message-format' }, { status: 400 });
  if (fields.Address !== address || fields.Origin !== new URL(request.url).origin) {
    return authJson({ ok: false, reason: 'message-mismatch' }, { status: 400 });
  }

  const issuedAt = Date.parse(fields['Issued At'] ?? '');
  if (!Number.isFinite(issuedAt) || Math.abs(Date.now() - issuedAt) > MESSAGE_TTL_MS) {
    return authJson({ ok: false, reason: 'stale-message' }, { status: 400 });
  }

  const nonce = fields.Nonce ?? '';
  if (!/^[a-zA-Z0-9-]{16,128}$/.test(nonce)) {
    return authJson({ ok: false, reason: 'bad-nonce' }, { status: 400 });
  }

  // Checked before any storage is touched, so unsigned requests can't fill it.
  if (!(await signatureIsValid(key, signature, message))) {
    return authJson({ ok: false, reason: 'invalid-signature' }, { status: 401 });
  }

  const nonceKey = `${NONCE_PREFIX}${nonce}`;
  if (await readAuthState<string>(env, nonceKey)) {
    return authJson({ ok: false, reason: 'replayed-message' }, { status: 409 });
  }
  // Issued At may sit up to five minutes ahead, so remember it for twice that.
  await writeAuthState(env, nonceKey, address, Math.ceil((2 * MESSAGE_TTL_MS) / 1000));

  const current = await readSessionFromRequest(request, env);
  const identity: AuthIdentity = {
    provider: 'phantom',
    id: address,
    name: `${address.slice(0, 4)}…${address.slice(-4)}`,
    verifiedAt: new Date().toISOString(),
  };

  try {
    const user = await upsertUserForIdentity(env, identity, { currentUserId: current?.user.userId ?? null });
    const session = await issueSession(env, user.userId);
    return withSessionCookie(authJson({ ok: true, user, session }), session);
  } catch (error) {
    if (error instanceof IdentityConflictError) {
      return authJson({ ok: false, reason: 'identity-already-linked' }, { status: 409 });
    }
    throw error;
  }
};
