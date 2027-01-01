/**
 * /api/x402/receipt — PointCast's x402 quote, settlement, and signed receipt.
 *
 * Permit2 validation and receipt construction are shared with paid town
 * actions in functions/_lib/x402-gate.ts. This route remains the public,
 * standalone receipt product and public receipt-list surface.
 */
import {
  X402_JSON_HEADERS,
  X402_STANDALONE_REQUEST_HASH,
  X402PreSettlementError,
  handleReceiptRequest,
  type X402ReceiptProduct,
} from '../../_lib/x402-gate.ts';
import { assertPendingReceiptStore, saveX402Pending } from '../../_lib/x402-pending-store.ts';

export { handleReceiptRequest, type X402ReceiptProduct };

export const onRequestOptions = async () =>
  new Response(null, { status: 204, headers: X402_JSON_HEADERS });

type StandaloneReceiptEnv = Cloudflare.Env & { X402_MODE?: string };

export function handleStandaloneReceipt(request: Request, env: StandaloneReceiptEnv, expectedPublicKey?: string) {
  const requestHash = X402_STANDALONE_REQUEST_HASH;
  const db = env.AUTH_DB;
  return handleReceiptRequest(request, env, expectedPublicKey, env.X402_MODE === 'test' ? { requestHash } : {
    requestHash,
    beforeSettlement: async () => {
      try {
        await assertPendingReceiptStore(db);
      } catch {
        throw new X402PreSettlementError(503, { error: 'receipt-store-unavailable' });
      }
    },
    afterSettlementObserved: async (observation, terms) => {
      if (db && observation.outcome === 'pending') await saveX402Pending(db, observation, terms);
    },
  });
}

export const onRequestGet = async ({ request, env }: { request: Request; env: StandaloneReceiptEnv }) =>
  handleStandaloneReceipt(request, env);
