/**
 * /api/spotted: "spotted" (officenoun.xyz/spotted/). Print a sheet and it gets a
 * number. Whoever sees it on a wall says where, in a few words of their own.
 * No account, no cookies, no coin and nothing to win, so CORS is open.
 * Rules in _lib/spotted.mjs, D1 (AUTH_DB) in _lib/spotted-store.mjs.
 * Nothing is logged, nobody's location is asked for, and the ip is only ever hashed with a salt that lasts a day.
 */
import { KINDS, MAX_BODY, parseSheet, readSpot } from '../_lib/spotted.mjs';
import * as store from '../_lib/spotted-store.mjs';

type Env = { AUTH_DB?: D1Database };

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};
const STATUS: Record<string, number> = { sheet: 404, place: 400, exact: 400, name: 400, words: 400, kind: 400, do: 400, number: 400, slow: 429, full: 503 };
const json = (body: unknown, status = 200, cache = 'no-store') => new Response(JSON.stringify(body), {
  status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' },
});
const no = (why: string, status = STATUS[why]) => json({ ok: false, why }, status);

async function read(request: Request, env: Env, waitUntil?: (p: Promise<unknown>) => void) {
  const asked = new URL(request.url).searchParams.get('n');
  const n = asked === null ? null : parseSheet(asked);
  if (asked !== null && n === null) return no('number');
  if (!env.AUTH_DB) return no('full');
  if (n !== null) {
    await store.ensureSchema(env.AUTH_DB);
    const one = await store.one(env.AUTH_DB, n);
    return one ? json({ ok: true, ...one }) : no('sheet');
  }
  const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
  const key = new Request('https://pointcast.xyz/api/spotted');
  const hit = await cache?.match(key).catch(() => undefined);
  if (hit) return hit;
  await store.ensureSchema(env.AUTH_DB);
  const res = json({ ok: true, ...await store.all(env.AUTH_DB) }, 200, 'public, max-age=10, s-maxage=10');
  if (cache) {
    const kept = cache.put(key, res.clone()).catch(() => {});
    waitUntil ? waitUntil(kept) : await kept;
  }
  return res;
}

async function write(request: Request, env: Env) {
  if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) return no('type', 415);
  if (Number(request.headers.get('content-length')) > MAX_BODY) return no('size', 413);
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength > MAX_BODY) return no('size', 413);
  let body: Record<string, unknown>;
  try { body = JSON.parse(new TextDecoder().decode(bytes)); } catch { return no('do'); }
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown', db = env.AUTH_DB;

  if (body?.do === 'report') {
    if (db && Number.isInteger(body.id) && (body.id as number) > 0) {
      try { await store.ensureSchema(db); await store.report(db, ip, body.id as number); } catch { /* always 200 */ }
    }
    return json({ ok: true });
  }
  if (body?.do === 'print') {
    if (!KINDS.includes(body.kind as string)) return no('kind');
    if (!db) return no('full');
    await store.ensureSchema(db);
    const done = await store.sheet(db, ip, body.kind);
    return done.why ? no(done.why) : json({ ok: true, n: done.n }, 201);
  }
  if (body?.do === 'spot') {
    const n = parseSheet(body.n);
    if (n === null) return no('number');
    const seen = readSpot(body);
    if (!seen.ok) return no((seen as { why: string }).why);
    if (!db) return no('full');
    await store.ensureSchema(db);
    const done = await store.spot(db, ip, n, seen);
    return done.why ? no(done.why) : json({ ok: true, id: done.id }, done.again ? 200 : 201);
  }
  return no('do');
}

export const onRequest = async ({ request, env, waitUntil }: { request: Request; env: Env; waitUntil?: (p: Promise<unknown>) => void }) => {
  try {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (request.method === 'GET' || request.method === 'HEAD') return await read(request, env, waitUntil);
    if (request.method === 'POST') return await write(request, env);
    return no('method', 405);
  } catch {
    return no('full');
  }
};
