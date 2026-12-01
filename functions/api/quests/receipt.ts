/**
 * POST /api/quests/receipt
 * Stores an unverified quest receipt in VISITS KV (key quests:receipts:v1).
 * GET returns how many filings are on file. Nothing is checked against the work.
 *
 * KV: existing VISITS binding. New key prefix. See the PR R3 note.
 */
import { rateLimit, rateLimitResponse } from '../../_rate-limit.ts';
import { AGENT_QUESTS } from '../../../src/lib/play-layer.ts';
// @ts-ignore plain module shared with the tests
import { fileQuestReceipt, listQuestReceipts } from '../../_lib/quest-receipts.mjs';

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};

type Env = { VISITS?: KVNamespace; PC_RATES_KV?: KVNamespace };

const ALLOWED = Object.fromEntries(AGENT_QUESTS.map((quest) => [quest.id, quest.receiptShape]));

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body, null, 2), { status, headers: HEADERS });
}

export const onRequestOptions: PagesFunction<Env> = () =>
  new Response(null, { status: 204, headers: { ...HEADERS, 'Access-Control-Max-Age': '86400' } });

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const board = await listQuestReceipts(env.VISITS);
  return json(board, board.status || 200);
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const limited = await rateLimit(request, env, { bucket: 'quests:receipt', windowSec: 600, maxRequests: 20 });
  if (!limited.allowed) return rateLimitResponse(limited, 'twenty receipts every ten minutes');
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'invalid json' }, 400);
  }
  const result = await fileQuestReceipt(env.VISITS, body, ALLOWED);
  return json(result, result.status || (result.ok ? 201 : 400));
};
