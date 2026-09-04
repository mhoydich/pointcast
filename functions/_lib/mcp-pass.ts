/**
 * PointCast MCP day pass.
 *
 * An MCP client proves its purchase by sending the signed PointCast x402
 * receipt in `X-PointCast-Receipt`. The receipt is the caller identity: its
 * settled EVM payer address becomes the pass id stored in VISITS.
 */
import {
  X402_TREASURY_AGENT_ID,
  X402_TREASURY_PUBLIC_KEY,
  buildCanonicalReceiptPayload,
  decodeBase64Json,
  isJsonRecord,
  verifyCanonicalPayload,
  type JsonRecord,
} from '../../src/lib/x402.ts';

export const MCP_PASS_HEADER = 'X-PointCast-Receipt';
export const MCP_PASS_PREFIX = 'mcp:pass:';
export const MCP_PASS_TTL_SECONDS = 60 * 60 * 24;

const MAX_RECEIPT_HEADER_B64 = 131_072;
const PAYER_RE = /^0x[0-9a-fA-F]{40}$/;

type McpPassEnv = Pick<Cloudflare.Env, 'VISITS'>;

interface StoredMcpPass {
  version: 1;
  payer: string;
  activatedAt: string;
  expiresAt: string;
  receiptId: string | null;
  receiptTx: string | null;
}

export interface McpPassStatus {
  active: boolean;
  payer: string | null;
  expiresAt: string | null;
  reason?: 'receipt-required' | 'invalid-receipt' | 'pass-store-unavailable';
}

function passKey(payer: string) {
  return `${MCP_PASS_PREFIX}${payer.toLowerCase()}`;
}

function validStoredPass(value: unknown, now: number): value is StoredMcpPass {
  if (!isJsonRecord(value)
    || value.version !== 1
    || typeof value.payer !== 'string'
    || !PAYER_RE.test(value.payer)
    || typeof value.expiresAt !== 'string') {
    return false;
  }
  return Number.isFinite(Date.parse(value.expiresAt)) && Date.parse(value.expiresAt) > now;
}

/** Verify the countersigned receipt before trusting its payer field. */
export async function verifyMcpPassReceipt(
  value: unknown,
  publicKeyBase64 = X402_TREASURY_PUBLIC_KEY,
): Promise<{ receipt: JsonRecord; payer: string } | null> {
  if (!isJsonRecord(value)) return null;
  const signature = isJsonRecord(value.receipt_signature) ? value.receipt_signature : {};
  const settlement = isJsonRecord(value.settlement) ? value.settlement : {};
  const payer = settlement.payer;
  const canonicalPayload = buildCanonicalReceiptPayload(value);

  if (value.type !== 'RECEIPT'
    || value.receipt_payload !== canonicalPayload
    || signature.kid !== X402_TREASURY_AGENT_ID
    || signature.alg !== 'EdDSA'
    || typeof signature.value !== 'string'
    || typeof payer !== 'string'
    || !PAYER_RE.test(payer)) {
    return null;
  }
  const valid = await verifyCanonicalPayload(canonicalPayload, signature.value, publicKeyBase64);
  return valid ? { receipt: value, payer: payer.toLowerCase() } : null;
}

/**
 * Create (or read) the 24-hour pass for a verified receipt. A live pass keeps
 * its original expiry, so resending the receipt authorizes the caller without
 * turning the pass into a sliding window.
 */
export async function activateMcpPass(
  receipt: unknown,
  env: McpPassEnv,
  options: { now?: number; publicKeyBase64?: string } = {},
): Promise<McpPassStatus> {
  const verified = await verifyMcpPassReceipt(receipt, options.publicKeyBase64);
  if (!verified) return { active: false, payer: null, expiresAt: null, reason: 'invalid-receipt' };
  if (!env.VISITS) {
    return { active: false, payer: verified.payer, expiresAt: null, reason: 'pass-store-unavailable' };
  }

  const now = options.now ?? Date.now();
  const key = passKey(verified.payer);
  try {
    const current = await env.VISITS.get(key, 'json');
    if (validStoredPass(current, now)) {
      return { active: true, payer: current.payer, expiresAt: current.expiresAt };
    }

    const settlement = isJsonRecord(verified.receipt.settlement) ? verified.receipt.settlement : {};
    const pass: StoredMcpPass = {
      version: 1,
      payer: verified.payer,
      activatedAt: new Date(now).toISOString(),
      expiresAt: new Date(now + MCP_PASS_TTL_SECONDS * 1000).toISOString(),
      receiptId: typeof verified.receipt.id === 'string' ? verified.receipt.id : null,
      receiptTx: typeof settlement.tx === 'string' ? settlement.tx : null,
    };
    await env.VISITS.put(key, JSON.stringify(pass), { expirationTtl: MCP_PASS_TTL_SECONDS });
    return { active: true, payer: pass.payer, expiresAt: pass.expiresAt };
  } catch {
    return { active: false, payer: verified.payer, expiresAt: null, reason: 'pass-store-unavailable' };
  }
}

/** Read and verify the receipt header used by the MCP transport. */
export async function activateMcpPassFromRequest(
  request: Request,
  env: McpPassEnv,
  options: { now?: number; publicKeyBase64?: string } = {},
): Promise<McpPassStatus> {
  const header = request.headers.get(MCP_PASS_HEADER);
  if (!header) return { active: false, payer: null, expiresAt: null, reason: 'receipt-required' };
  if (header.length > MAX_RECEIPT_HEADER_B64) {
    return { active: false, payer: null, expiresAt: null, reason: 'invalid-receipt' };
  }
  try {
    const receipt = decodeBase64Json(header);
    return activateMcpPass(receipt, env, options);
  } catch {
    return { active: false, payer: null, expiresAt: null, reason: 'invalid-receipt' };
  }
}
