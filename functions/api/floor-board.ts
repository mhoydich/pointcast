// /api/floor-board: the big board at officenoun.xyz/market/floor in the last hour, a day ago and a week ago.
// Each is {at, sol, pump, pools, coins}: when, the price of SOL and of PUMP then, which list of pool accounts was counted, and for
// each coin [SOL in its pools, dollars, PUMP, on paper, traded in a day, traded without bots]. The last three are in dollars, or
// null where Jupiter didn't say.
// GET ?hours=<up to 960> adds every hour's totals: [time, coins, on paper, money in, traded, without bots, which list].
import { ago, take, totals } from '../_lib/floor-board.mjs';

type Env = { AUTH_DB?: D1Database };
const HEAD = { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json; charset=utf-8', 'X-Content-Type-Options': 'nosniff' };
const json = (body: unknown, status = 200, cache = 'no-store') => new Response(JSON.stringify(body), { status, headers: { ...HEAD, 'Cache-Control': cache } });

export const onRequestGet: PagesFunction<Env> = async ({ request, env, waitUntil }) => {
  const db = env.AUTH_DB; if (!db) return json({ ok: false, why: 'slow' }, 503);
  const asked = Number(new URL(request.url).searchParams.get('hours') ?? 0), hours = Number.isInteger(asked) && asked > 0 ? Math.min(asked, 960) : 0, now = Date.now();
  const shelf = (globalThis as { caches?: { default?: Cache } }).caches?.default, key = new Request('https://pointcast.xyz/api/floor-board' + (hours ? '?hours=' + hours : ''));
  try {
    const kept = await shelf?.match(key); if (kept) return kept;
    const [last, day, week, line] = await Promise.all([ago(db, now, 0), ago(db, now, 24), ago(db, now, 168), hours ? totals(db, now, hours) : undefined]);
    const reply = json({ ok: true, now: last, day, week, ...(line ? { hours: line } : {}) }, 200, 'public, max-age=120');
    waitUntil(Promise.all([shelf?.put(key, reply.clone()), take(db, now)]).catch(() => {}));
    return reply;
  } catch { return json({ ok: false, why: 'slow' }, 503); }
};
