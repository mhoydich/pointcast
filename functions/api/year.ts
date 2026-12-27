/**
 * /api/year: everybody's year, by Rembrandt (officenoun.xyz/year/).
 * GET gives how many sheets there are and the face picked most for each month.
 * POST { y: "twelve letters, a to p" } adds one sheet to the counts.
 * No account and no cookies, so CORS is open. Nothing is logged. Rules in _lib/year.mjs, D1 (AUTH_DB).
 */
import { add, readYear, tally } from '../_lib/year.mjs';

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
  if (!db) return no('full', 503);
  try {
    if (request.method === 'GET' || request.method === 'HEAD') return json({ ok: true, ...(await tally(db)) }, 200, 'public, max-age=20, s-maxage=20');
    if (request.method !== 'POST') return no('method', 405);
    if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) return no('type', 415);
    if (Number(request.headers.get('content-length')) > 200) return no('size', 413);
    const text = await request.text();
    if (text.length > 200) return no('size', 413);
    let year: string | null = null;
    try { year = readYear(JSON.parse(text)?.y); } catch { /* not json */ }
    if (!year) return no('year', 400);
    const counted = await add(db, request.headers.get('CF-Connecting-IP') || 'unknown', year);
    return json({ ok: true, counted, ...(await tally(db)) });
  } catch {
    return no('full', 503);
  }
};
