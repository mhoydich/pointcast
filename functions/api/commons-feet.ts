/**
 * /api/commons-feet — the town-wide square-foot count for Commons Slots
 * (pointcast.xyz/commons-slots/). Every pull lays one square foot of the
 * Grand Commons (220 E Grand, 17,710 sq ft); this adds them up across visitors.
 *
 * A toy counter. The page batches pulls and posts them at most every 30 s,
 * so one visitor makes few KV writes. Nothing about the visitor is stored.
 *
 * Storage in env.VISITS KV:
 *   - `cs:feet`         → total square feet laid (string integer)
 *   - `cs:rl:<ip-hash>` → 30 s marker
 *
 * GET  → { feet, goal }
 * POST { feet: 1..60 } → { feet, goal }
 */
import type { Env } from './visit';

const HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};
const KEY = 'cs:feet';
const GOAL = 17_710;
const MAX_BATCH = 60;
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: HEADERS });

async function read(env: Env): Promise<number> {
  const n = Number(await env.VISITS?.get(KEY));
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

async function ipHash(req: Request): Promise<string> {
  const ip = req.headers.get('CF-Connecting-IP') ?? 'unknown';
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('cs:' + ip));
  return Array.from(new Uint8Array(d).slice(0, 8), (b) => b.toString(16).padStart(2, '0')).join('');
}

export const onRequestOptions: PagesFunction<Env> = async () => new Response(null, { status: 204, headers: HEADERS });

export const onRequestGet: PagesFunction<Env> = async ({ env }) => json({ feet: await read(env), goal: GOAL });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return json({ feet: 0, goal: GOAL });
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }
  const add = Math.floor(Number(body.feet));
  if (!Number.isFinite(add) || add < 1 || add > MAX_BATCH) return json({ error: `Send 1 to ${MAX_BATCH} feet.` }, 400);

  const rl = `cs:rl:${await ipHash(request)}`;
  if (await env.VISITS.get(rl)) return json({ feet: await read(env), goal: GOAL, held: true }, 429);
  await env.VISITS.put(rl, '1', { expirationTtl: 60 });

  const feet = (await read(env)) + add;
  await env.VISITS.put(KEY, String(feet));
  return json({ feet, goal: GOAL });
};
