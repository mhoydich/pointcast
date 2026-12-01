/**
 * /api/front-desk — the Agent Front Desk book.
 *
 * GET  ?date=YYYY-MM-DD → who is in town that Pacific day. Default is today.
 *      Side-effect free. Unbound VISITS returns an empty board.
 * POST { name, operator, purpose } or { passport } checks an agent in.
 *      { handle, kind: "human" } checks a person in.
 *      company is a honeypot and must be empty.
 *      201 returns a provenance stamp and an Agent Receipt.
 *      After the D1 cutover, POST {names,operator,purpose} admits up to 100 agents together.
 *
 * KV: VISITS, prefix front-desk:. Records expire after 8 days.
 */
// @ts-ignore — plain module shared with the tests
import { admitDesk, deskBoard } from '../_lib/front-desk-admission.mjs';

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};

type DeskEnv = { VISITS?: KVNamespace; PC_RATES_KV?: KVNamespace; AUTH_DB?: D1Database; FRONT_DESK_D1_FROM?: string };

function json(body: unknown, status = 200, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body, null, 2), { status, headers: { ...HEADERS, ...extra } });
}

export const onRequestOptions: PagesFunction<DeskEnv> = () =>
  new Response(null, { status: 204, headers: { ...HEADERS, 'Access-Control-Max-Age': '86400' } });

export const onRequestGet: PagesFunction<DeskEnv> = async ({ request, env }) => {
  const query = new URL(request.url).searchParams;
  const board = await deskBoard(env, query.get('date'), query.get('before'));
  return json(board, board.status || 200);
};

export const onRequestPost: PagesFunction<DeskEnv> = async ({ request, env }) => {
  // An existing 20,000-character passport can require four UTF-8 bytes per character.
  const maxBytes = 80_000;
  if (Number(request.headers.get('content-length')) > maxBytes) return json({ ok: false, error: 'too large' }, 413);
  const reader = request.body?.getReader();
  if (!reader) return json({ ok: false, error: 'invalid json' }, 400);
  let body: unknown;
  try {
    const decoder = new TextDecoder();
    let size = 0;
    let text = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return json({ ok: false, error: 'too large' }, 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(text + decoder.decode());
  } catch {
    return json({ ok: false, error: 'invalid json' }, 400);
  }
  const result = await admitDesk(request, env, body);
  const rate = result.rateLimit;
  return json(result, result.status, rate ? {
    'Retry-After': String(rate.retryAfterSec), 'X-RateLimit-Limit': String(rate.limit),
    'X-RateLimit-Remaining': '0', 'X-RateLimit-Reset': String(Math.ceil(Date.now() / 1000) + rate.retryAfterSec),
  } : {});
};
