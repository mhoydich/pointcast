/**
 * /api/desks: "a billion desks" (officenoun.xyz/desks/). Pick a number, sit
 * down, the lamp stays on. Or leave one on for somebody else (`lamp`), and send
 * them the link (`got`). No account, no cookies, so CORS is open and bots are welcome. Rules in _lib/desks.mjs, D1 (AUTH_DB) in _lib/desks-store.mjs.
 * `?sky` is every light in the building at once, for the map at officenoun.xyz/sky/.
 * Nothing is logged, and the ip is only ever hashed with a salt that lasts a day.
 */
import { LAMPS_ASKED, MAX_BODY, TOTAL, beside, isKept, parseNumber, readDesk, readLamp } from '../_lib/desks.mjs';
import * as store from '../_lib/desks-store.mjs';

type Env = { AUTH_DB?: D1Database };

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};
const STATUS: Record<string, number> = { number: 400, name: 400, line: 400, thing: 400, by: 400, because: 400, words: 400, do: 400, key: 403, taken: 409, kept: 409, slow: 429, full: 503 };

const json = (body: unknown, status = 200, cache = 'no-store') => new Response(JSON.stringify(body), {
  status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' },
});
const no = (why: string, status = STATUS[why]) => json({ ok: false, why }, status);

async function read(request: Request, env: Env, waitUntil?: (p: Promise<unknown>) => void) {
  const q = new URL(request.url).searchParams;
  const one = q.get('n'), level = q.get('floor'), asked = q.get('lamps'), sky = one === null && level === null && q.has('sky');
  const n = one === null ? null : parseNumber(one);
  const f = one !== null || level === null ? null : parseNumber(level);
  if (one !== null ? n === null : level !== null && (f === null || f > TOTAL / 1_000_000)) return no('number');
  const db = env.AUTH_DB;
  if (!db) return no('full');

  if (asked !== null && one === null && level === null) {
    const list = [...new Set(asked.split(',').map(parseNumber))].filter((m): m is number => m !== null).slice(0, LAMPS_ASKED);
    await store.ensureSchema(db);
    return json({ ok: true, lamps: await store.lampsAt(db, list) });
  }

  if (n !== null) {
    await store.ensureSchema(db);
    const a = await store.around(db, n);
    const sides = beside(n);
    const side = (m: number | null, d: { name: string } | null) => (d ? { n: m, name: d.name } : null);
    const waved = a.desk && !isKept(n) ? await store.waves(db, n) : { n: 0, latest: [] };
    return json({ ok: true, n, desk: a.desk, left: side(sides.left, a.left), right: side(sides.right, a.right), waves: waved, ...(a.lamp ? { lamp: a.lamp } : {}) });
  }

  const cache = (globalThis as { caches?: { default?: Cache } }).caches?.default;
  const key = new Request(`https://pointcast.xyz/api/desks${sky ? '?sky' : f === null ? '' : `?floor=${f}`}`);
  const hit = await cache?.match(key).catch(() => undefined);
  if (hit) return hit;
  await store.ensureSchema(db);
  const age = sky ? 60 : f === null ? 20 : 12;
  const body = sky ? await store.sky(db) : f === null ? await store.totals(db) : await store.floor(db, f);
  const res = json({ ok: true, ...body }, 200, `public, max-age=${age}, s-maxage=${age}`);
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
  const act = body?.do;
  if (!['sit', 'change', 'move', 'leave', 'in', 'report', 'wave', 'lamp', 'got'].includes(act as string)) return no('do');

  const n = parseNumber(body.n);
  const db = env.AUTH_DB;
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';

  if (act === 'report') {
    if (db && n !== null) {
      try { await store.ensureSchema(db); await store.report(db, ip, n); } catch { /* always 200 */ }
    }
    return json({ ok: true });
  }

  if (n === null || (n === 0 && act !== 'sit')) return no('number');
  let desk: ReturnType<typeof readDesk> | null = null;
  if (act === 'sit' || act === 'change') {
    desk = readDesk(body);
    if (!desk.ok) return no(desk.why as string);
  }
  if (act === 'lamp') {
    desk = readLamp(body);
    if (!desk.ok) return no(desk.why as string);
  }
  if (act === 'sit' || act === 'lamp') {
    const why = await store.spokenFor(n);
    if (why) return no(why);
  }
  let to: number | null = null;
  if (act === 'move' || act === 'wave') {
    to = parseNumber(body.to);
    if (to === null) return no('number');
  }
  if (!db) return no('full');
  await store.ensureSchema(db);

  if (act === 'sit') {
    const done = await store.sit(db, ip, n, desk, body.kind === 'bot' ? 'bot' : 'person');
    return done.why ? no(done.why) : json({ ok: true, n, key: done.key }, 201);
  }

  if (act === 'lamp') {
    const done = await store.lamp(db, ip, n, desk);
    return done.why ? no(done.why) : json({ ok: true, n, key: done.key, pass: done.pass }, 201);
  }
  if (act === 'got') {
    const done = await store.got(db, n, body.pass, body.sit === true);
    return done.why ? no(done.why) : json({ ok: true, n, ...(done.key ? { key: done.key } : {}) });
  }

  const hash = await store.holds(db, n, body.key);
  if (!hash) return no('key');
  let refused: { why: string } | null = null;
  if (act === 'change') refused = await store.change(db, ip, n, hash, desk);
  else if (act === 'leave') refused = await store.leave(db, n, hash);
  else if (act === 'in') {
    await store.seen(db, n, hash);
    return json({ ok: true, n, waves: await store.waves(db, n) });
  }
  else if (act === 'wave') {
    const no_ = await store.wave(db, ip, n, to!);
    return no_ ? no(no_.why) : json({ ok: true, n, to });
  }
  else if (to !== n) {
    const why = await store.spokenFor(to!);
    if (why) return no(why);
    refused = await store.move(db, ip, n, hash, to);
  }
  return refused ? no(refused.why) : json({ ok: true, n: to ?? n });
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
