/**
 * /api/paper-chain: "the paper chain" (officenoun.xyz/paper-chain/). Say something
 * small and it's glued to the one before it. No account, no cookies, no coin, so
 * CORS is open and bots are welcome. Rules in _lib/paper-chain.mjs, D1 (AUTH_DB) in _lib/paper-chain-store.mjs.
 * Nothing is logged, and the ip is only ever hashed with a salt that lasts a day.
 */
import { MAX_BODY, readStrip } from '../_lib/paper-chain.mjs';
import * as store from '../_lib/paper-chain-store.mjs';

type Env = { AUTH_DB?: D1Database };

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};
const STATUS: Record<string, number> = { name: 400, line: 400, words: 400, do: 400, number: 400, slow: 429, full: 503 };
const json = (body: unknown, status = 200, cache = 'no-store') => new Response(JSON.stringify(body), {
  status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' },
});
const no = (why: string, status = STATUS[why]) => json({ ok: false, why }, status);

async function read(request: Request, env: Env, waitUntil?: (p: Promise<unknown>) => void) {
  const asked = new URL(request.url).searchParams.get('before');
  if (asked !== null && !/^\d{1,9}$/.test(asked)) return no('number');
  if (!env.AUTH_DB) return no('full');
  const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
  const key = new Request(`https://pointcast.xyz/api/paper-chain${asked === null ? '' : `?before=${Number(asked)}`}`);
  const hit = await cache?.match(key).catch(() => undefined);
  if (hit) return hit;
  await store.ensureSchema(env.AUTH_DB);
  const age = asked === null ? 8 : 60;
  const res = json({ ok: true, ...await store.strips(env.AUTH_DB, asked === null ? null : Number(asked)) }, 200, `public, max-age=${age}, s-maxage=${age}`);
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
    if (db && Number.isInteger(body.n) && (body.n as number) > 0) {
      try { await store.ensureSchema(db); await store.report(db, ip, body.n as number); } catch { /* always 200 */ }
    }
    return json({ ok: true });
  }
  if (body?.do !== undefined && body.do !== 'glue') return no('do');
  const strip = readStrip(body);
  if (!strip.ok) return no(strip.why as string);
  if (!db) return no('full');
  await store.ensureSchema(db);
  const done = await store.glue(db, ip, strip as { name: string; line: string });
  return done.why ? no(done.why) : json({ ok: true, strip: done.strip }, done.again ? 200 : 201);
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
