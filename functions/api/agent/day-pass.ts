import {
  PAID_ACTION_HEADERS,
  PAID_TOWN_PRICE_UNITS,
  paidJson,
} from '../../_lib/paid-town-actions.ts';
import { activateMcpPass } from '../../_lib/mcp-pass.ts';
import { withX402 } from '../../_lib/x402-gate.ts';

type AgentDayPassEnv = Cloudflare.Env & { AUTH_DB?: D1Database; VISITS?: KVNamespace };

/**
 * Settle a PointCast MCP day pass and put its receipt in the paid-town split
 * ledger. MCP itself also accepts any valid PointCast receipt in its header;
 * this route is the ledgered checkout product exposed in paid-town discovery.
 */
export async function handleAgentDayPass(
  request: Request,
  env: AgentDayPassEnv,
  options: { expectedPublicKey?: string } = {},
): Promise<Response> {
  if (!env.VISITS) {
    return paidJson({ ok: false, error: 'The MCP pass store is unavailable; no payment was submitted.' }, 503);
  }
  if (!env.AUTH_DB) {
    return paidJson({ ok: false, error: 'The split ledger is unavailable; no payment was submitted.' }, 503);
  }

  const gate = await withX402(request, env, {
    action: 'mcp-pass',
    priceUnits: PAID_TOWN_PRICE_UNITS,
    maker: 'town',
    expectedPublicKey: options.expectedPublicKey,
    resourceDescription: 'PointCast MCP day pass — write tools and higher limits for 24 hours.',
    merchantUrl: 'https://pointcast.xyz/api/mcp-v2',
    context: 'Paid town action: a 24-hour PointCast MCP day pass for write tools and higher limits.',
  });
  if (!gate.settled) return gate.response;

  const pass = await activateMcpPass(gate.receipt, env, { publicKeyBase64: options.expectedPublicKey });
  if (!pass.active) {
    return paidJson({
      ok: false,
      actionCompleted: false,
      error: 'Payment settled but the MCP pass could not be stored.',
      receipt: gate.receipt,
      split: gate.split,
    }, 502, gate.response.headers);
  }

  return paidJson({
    ok: true,
    action: 'mcp-pass',
    pass,
    receipt: gate.receipt,
    split: gate.split,
    use: 'Resend the receipt as X-PointCast-Receipt: <base64 receipt JSON> with MCP tools/call requests.',
  }, 200, gate.response.headers);
}

export const onRequestOptions = async () => new Response(null, { status: 204, headers: PAID_ACTION_HEADERS });

export const onRequestPost: PagesFunction<AgentDayPassEnv> = async ({ request, env }) =>
  handleAgentDayPass(request, env);
