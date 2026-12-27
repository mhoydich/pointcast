// /api/floor-notes: notes on the trading floor at officenoun.xyz/market/floor, signed by wallets that hold the coin.
// GET reads the latest three hundred on every coin, which is what the page does, so we never see which coin somebody
// looked up. GET ?coin=<mint> reads one coin's. POST { wallet, coin, note, time, signature } puts one up.
// POST { wallet, down: <id>, time, signature } takes your own down. A wallet only ever signs words here.
import { LEAST, WINDOW, amount, downWords, fault, idOf, isKey, list, lookAgain, noteWords, price, put, room, show, signed, takeDown } from '../_lib/floor-notes.mjs';

type Env = { AUTH_DB?: D1Database };

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' };
const json = (body: unknown, status = 200, cache = 'no-store') => new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' } });
const no = (why: string, status: number) => json({ ok: false, why }, status);
// Stops reading as soon as it's too long, so nobody can make us hold a large one.
async function upTo(request: Request, most: number) {
  const reader = request.body?.getReader(), parts: Uint8Array[] = []; let n = 0; if (!reader) return '';
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    n += value.byteLength; if (n > most) { await reader.cancel(); return null; }
    parts.push(value);
  }
  const all = new Uint8Array(n); let at = 0; for (const p of parts) { all.set(p, at); at += p.byteLength; }
  return new TextDecoder().decode(all);
}
// A dozen tries a minute from one place, counted in memory and forgotten. It keeps one caller from using up Jupiter for everybody.
const tries = new Map<string, number>(); let minute = 0;
function often(request: Request, now: number) {
  const m = Math.floor(now / 60000); if (m !== minute) { minute = m; tries.clear(); }
  const who = request.headers.get('cf-connecting-ip') ?? '', n = (tries.get(who) ?? 0) + 1; if (who) tries.set(who, n);
  return n > 12;
}

export const onRequest: PagesFunction<Env> = async ({ request, env, waitUntil }) => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  const db = env.AUTH_DB; if (!db) return no('slow', 503);
  const now = Date.now();
  try {
    if (request.method === 'GET' || request.method === 'HEAD') {
      const coin = new URL(request.url).searchParams.get('coin'); if (coin !== null && !isKey(coin)) return no('coin', 400);
      const shelf = (globalThis as { caches?: { default?: Cache } }).caches?.default, key = new Request(`https://pointcast.xyz/api/floor-notes${coin ? `?coin=${coin}` : ''}`), kept = await shelf?.match(key); if (kept) return kept;
      const rows = await list(db, coin), reply = json({ ok: true, notes: rows.map(show) }, 200, 'public, max-age=10');
      waitUntil(Promise.all([shelf?.put(key, reply.clone()), lookAgain(db, rows, now)]).catch(() => {}));
      return reply;
    }
    if (request.method !== 'POST') return no('method', 405);
    if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) return no('type', 415);
    if (often(request, now)) return no('slow', 429);
    const text = await upTo(request, 4000); if (text === null) return no('long', 413);
    let b: Record<string, unknown> = {}; try { b = JSON.parse(text) ?? {}; } catch { return no('words', 400); }
    const { wallet, coin, note, time, signature, down } = b as Record<string, string>;
    if (!isKey(wallet) || typeof time !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(time)) return no('words', 400);
    if (!(Math.abs(now - Date.parse(time)) <= WINDOW)) return no('late', 400);
    if (down !== undefined) {
      if (typeof down !== 'string' || !/^[0-9a-f]{18}$/.test(down)) return no('words', 400);
      if (!(await signed(wallet, signature, downWords({ id: down, wallet, time })))) return no('signature', 401);
      return (await takeDown(db, down, wallet)) ? json({ ok: true }) : no('gone', 404);
    }
    if (!isKey(coin)) return no('coin', 400);
    const wrong = fault(note); if (wrong) return no(wrong, 400);
    if (!(await signed(wallet, signature, noteWords({ coin, note, wallet, time })))) return no('signature', 401);
    if (!(await room(db, wallet, coin, now))) return no('day', 429);
    const [had, worth] = await Promise.all([amount(wallet, coin), price(coin)]);
    if (had === null || worth === null) return no('slow', 503);
    if (had * worth < LEAST) return no('hold', 403);
    const up = await put(db, { id: await idOf(signature), coin, wallet, note, at: now, had, price: worth });
    return up ? json({ ok: true, note: up }) : no('day', 429);
  } catch {
    return no('slow', 503);
  }
};
