// /api/floor-notes: notes on the trading floor at officenoun.xyz/market/floor, signed by wallets that hold the coin.
// GET reads the latest three hundred on every coin, which is what the page does, so we never see which coin somebody
// looked up. GET ?coin=<mint> reads one coin's. POST { wallet, coin, note, time, signature } puts one up.
// POST { wallet, down: <id>, time, signature } takes your own down. A wallet only ever signs words here.
import { LEAST, WINDOW, amount, downWords, fault, idOf, isKey, list, lookAgain, noteWords, price, put, room, show, signed, takeDown } from '../_lib/floor-notes.mjs';

type Env = { AUTH_DB?: D1Database };

const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' };
const json = (body: unknown, status = 200, cache = 'no-store') => new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' } });
const no = (why: string, status: number) => json({ ok: false, why }, status);

export const onRequest: PagesFunction<Env> = async ({ request, env, waitUntil }) => {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  const db = env.AUTH_DB; if (!db) return no('slow', 503);
  const now = Date.now();
  try {
    if (request.method === 'GET' || request.method === 'HEAD') {
      const coin = new URL(request.url).searchParams.get('coin'); if (coin !== null && !isKey(coin)) return no('coin', 400);
      const rows = await list(db, coin);
      waitUntil(lookAgain(db, rows, now).catch(() => {}));
      return json({ ok: true, notes: rows.map(show) }, 200, 'public, max-age=5, s-maxage=5');
    }
    if (request.method !== 'POST') return no('method', 405);
    if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) return no('type', 415);
    const text = await request.text(); if (text.length > 2400) return no('long', 413);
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
    const full = await room(db, wallet, coin, now); if (full) return no(full, 429);
    const [had, worth] = await Promise.all([amount(wallet, coin), price(coin)]);
    if (had === null || worth === null) return no('slow', 503);
    if (had * worth < LEAST) return no('hold', 403);
    return json({ ok: true, note: await put(db, { id: await idOf(signature), coin, wallet, note, at: now, had, price: worth }) });
  } catch {
    return no('slow', 503);
  }
};
