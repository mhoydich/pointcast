import {
  X402_JSON_HEADERS,
  signRecoveredX402Receipt,
  getReceiptByTransaction,
  hashReceipt,
} from '../../../_lib/x402-gate.ts';
import { claimX402Pending, completeX402Pending, getX402Pending, releaseX402Pending } from '../../../_lib/x402-pending-store.ts';
import { verifyStandaloneTransfer } from '../../../_lib/x402-standalone-proof.ts';

type ReceiptLookupEnv = Cloudflare.Env & { VISITS?: KVNamespace; AUTH_DB?: D1Database };
const TX_HASH = /^0x[0-9a-fA-F]{64}$/u;
const retryHeaders = {
  'Retry-After': '15',
  'Access-Control-Expose-Headers': X402_JSON_HEADERS['Access-Control-Expose-Headers'] + ', Retry-After',
};

const json = (body: unknown, status = 200, headers?: Record<string, string>) => new Response(JSON.stringify(body, null, 2), {
  status,
  headers: { ...X402_JSON_HEADERS, ...headers },
});

export async function handleReceiptByTransaction(env: ReceiptLookupEnv, rawHash: unknown): Promise<Response> {
  if (!env.VISITS && !env.AUTH_DB) return json({ ok: false, error: 'receipt-store-unavailable' }, 503);
  if (typeof rawHash !== 'string' || !TX_HASH.test(rawHash)) return json({ ok: false, error: 'receipt-not-found' }, 404);
  if (env.AUTH_DB) {
    try {
      const pending = await getX402Pending(env.AUTH_DB, rawHash.toLowerCase());
      if (pending?.receipt) return json({ ok: true, receipt: pending.receipt });
    } catch {
      // Older schemas and unavailable pending records do not block existing signed receipt stores.
    }
  }
  const receipt = await getReceiptByTransaction(env, rawHash);
  // Cabinet payments retain their signed receipt in D1 with the immutable
  // intent, so lookup does not depend on best-effort KV retention.
  if (!receipt && env.AUTH_DB) {
    try {
      const row = await env.AUTH_DB.prepare(`
        SELECT payment_receipt_json, payment_receipt_hash, payment_evidence_json
        FROM agent_cabinet_intents
        WHERE payment_tx_hash = ?
           OR json_extract(payment_evidence_json, '$.transactionHash') = ?
        LIMIT 1
      `).bind(rawHash.toLowerCase(), rawHash.toLowerCase()).first<{
        payment_receipt_json: string | null;
        payment_receipt_hash: string | null;
        payment_evidence_json: string | null;
      }>();
      const evidence = row?.payment_evidence_json ? JSON.parse(row.payment_evidence_json) : null;
      const stored: unknown = row?.payment_receipt_json
        ? JSON.parse(row.payment_receipt_json)
        : evidence?.receipt || null;
      const storedHash = row?.payment_receipt_hash || evidence?.receiptHash;
      if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
        const candidate = stored as Record<string, unknown>;
        const settlement = candidate.settlement && typeof candidate.settlement === 'object' && !Array.isArray(candidate.settlement)
          ? candidate.settlement as Record<string, unknown>
          : null;
        if (candidate.action === 'cabinet_collect'
          && typeof settlement?.tx === 'string'
          && settlement.tx.toLowerCase() === rawHash.toLowerCase()
          && await hashReceipt(candidate) === storedHash) {
          return json({ ok: true, receipt: candidate });
        }
      }
    } catch {
      // A site revision without migration 0021 may still have KV or another
      // durable action fallback below. Missing/corrupt Cabinet data is not proof.
    }
  }
  // Nouns records retain the finalized proof atomically with the replay in D1.
  if ((!receipt || receipt.action === 'battler') && env.AUTH_DB) {
    const row = await env.AUTH_DB.prepare(`SELECT result_json FROM nouns_battler_records
      WHERE tx_hash = ? AND status = 'succeeded'`).bind(rawHash.toLowerCase()).first<{ result_json: string }>();
    const result = row?.result_json ? JSON.parse(row.result_json) : null;
    if (result?.receipt) return json({ ok: true, receipt: result.receipt });
  }
  return receipt ? json({ ok: true, receipt }) : json({ ok: false, error: 'receipt-not-found' }, 404);
}

// This route can only reconcile a transaction already journaled by the standalone
// settlement handler. It takes no payment authorization and never calls the facilitator.
export async function reconcilePendingReceipt(env: ReceiptLookupEnv, rawHash: unknown, expectedPublicKey?: string): Promise<Response> {
  if (typeof rawHash !== 'string' || !TX_HASH.test(rawHash)) return json({ ok: false, error: 'receipt-not-found' }, 404);
  const db = env.AUTH_DB;
  if (!db) return json({ ok: false, error: 'receipt-store-unavailable' }, 503);
  const tx = rawHash.toLowerCase();
  const unresolved = () => json({ ok: false, settlement: 'pending', transaction: tx }, 202, retryHeaders);

  try {
    const existing = await getX402Pending(db, tx);
    if (!existing) return json({ ok: false, error: 'receipt-not-found' }, 404);
    if (existing.receipt) return json({ ok: true, receipt: existing.receipt });

    const claim = await claimX402Pending(db, tx);
    if (!claim) return unresolved();
    let completed = false;
    try {
      const { observation, terms } = claim.record;
      const confirmed = await verifyStandaloneTransfer({
        tx,
        payer: observation.payer,
        payTo: terms.payTo,
        asset: terms.asset,
        amountUnits: observation.amount,
      });
      if (!confirmed) return unresolved();
      const receipt = await signRecoveredX402Receipt(env, observation, terms, expectedPublicKey);
      completed = await completeX402Pending(db, tx, claim.token, receipt, undefined, expectedPublicKey);
      if (completed) return json({ ok: true, receipt });
      // An expired lease cannot complete a receipt, even with valid chain evidence.
      return unresolved();
    } finally {
      if (!completed) await releaseX402Pending(db, tx, claim.token).catch(() => {
        // If storage is unavailable, the lease expires without issuing a receipt.
      });
    }
  } catch {
    return json({ ok: false, error: 'receipt-reconciliation-unavailable', transaction: tx }, 503, retryHeaders);
  }
}

export const onRequestOptions = async () => new Response(null, {
  status: 204,
  headers: { ...X402_JSON_HEADERS, 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' },
});
export const onRequestGet: PagesFunction<ReceiptLookupEnv> = async ({ env, params }) => (
  handleReceiptByTransaction(env, params.txHash)
);
export const onRequestPost: PagesFunction<ReceiptLookupEnv> = async ({ env, params }) => (
  reconcilePendingReceipt(env, params.txHash)
);
