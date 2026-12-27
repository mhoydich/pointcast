// /api/beat: anonymous daily totals. Page-view deduplication happens in the browser.
import { add, readEvent, tally } from '../_lib/beat.mjs';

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
    let event: string | null = null;
    try { event = readEvent(JSON.parse(text)?.event); } catch { /* not json */ }
    if (!event) return no('event', 400);
    await add(db, event);
    return json({ ok: true, counted: true });
  } catch {
    return no('full', 503);
  }
};
