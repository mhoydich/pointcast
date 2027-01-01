/**
 * /api/lunch: what everybody had for lunch (officenoun.xyz/lunch/).
 * GET ?d=2026-12-28 gives that date's board and the board since it opened.
 * POST { d: "2026-12-28", f: "soup" } adds one. The date is the one where the person is.
 * No account and no cookies, so CORS is open. Nothing is logged. Rules in _lib/lunch.mjs, D1 (AUTH_DB).
 */
import { add, board, readDay, readFood } from '../_lib/lunch.mjs';

type Env = { AUTH_DB?: D1Database };

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};
const json = (body: unknown, status = 200, cache = 'no-store') => new Response(JSON.stringify(body), {
  status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' },
});
const no = (why: string, status: number) => json({ ok: false, why }, status);

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  const db = env.AUTH_DB;
  if (!db) return no('closed', 503);
  try {
    if (request.method === 'GET' || request.method === 'HEAD') {
      const asked = new URL(request.url).searchParams.get('d');
      const day = asked === null ? new Date().toISOString().slice(0, 10) : readDay(asked);
      return day ? json({ ok: true, ...(await board(db, day)) }, 200, 'public, max-age=15, s-maxage=15') : no('day', 400);
    }
    if (request.method !== 'POST') return no('method', 405);
    if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) return no('type', 415);
    if (Number(request.headers.get('content-length')) > 200) return no('size', 413);
    const text = await request.text();
    if (text.length > 200) return no('size', 413);
    let day: string | null = null, food: string | null = null;
    try { const sent = JSON.parse(text); day = readDay(sent?.d); food = readFood(sent?.f); } catch { /* not json */ }
    if (!day) return no('day', 400);
    if (!food) return no('food', 400);
    const counted = await add(db, request.headers.get('CF-Connecting-IP') || 'unknown', day, food);
    return json({ ok: true, counted, ...(await board(db, day)) });
  } catch {
    return no('closed', 503);
  }
};
