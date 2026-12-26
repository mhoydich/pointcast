/**
 * /api/town-pop — one shared board a day for /toys/town-pop/.
 *
 * Thirty-six tiles cover the day's froggo. Each visitor may pop up to six, so
 * it takes at least six people to uncover it. Days roll over at midnight in
 * America/Los_Angeles.
 *
 * Storage in env.VISITS KV:
 *   townpop:YYYY-MM-DD → { p: number[] (popped tiles), u: { pid: count } } · 3-day TTL
 *
 * GET  → { ok, day, tiles, limit, popped, people }
 * POST { i, sid } → the same, plus { mine } (how many this visitor has popped)
 *
 * No text from visitors is stored: only tile numbers and a hash of the
 * visitor's random session id. KV writes are last-write-wins, so two pops in
 * the same instant can lose one; the toy re-reads the board and carries on.
 */

import { sha256, type Env } from './visit';

const TILES = 36;
const LIMIT = 6;
const TTL_SECONDS = 3 * 24 * 60 * 60;

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

interface Board {
  p: number[];
  u: Record<string, number>;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function today(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
}

async function load(env: Env, day: string): Promise<Board> {
  const empty: Board = { p: [], u: {} };
  if (!env.VISITS) return empty;
  try {
    const raw = await env.VISITS.get('townpop:' + day);
    if (!raw) return empty;
    const b = JSON.parse(raw) as Board;
    const p = Array.isArray(b.p) ? [...new Set(b.p.filter((n) => Number.isInteger(n) && n >= 0 && n < TILES))] : [];
    const u = b.u && typeof b.u === 'object' ? b.u : {};
    return { p, u };
  } catch {
    return empty;
  }
}

function view(day: string, b: Board, mine?: number) {
  return {
    ok: true,
    day,
    tiles: TILES,
    limit: LIMIT,
    popped: b.p.slice().sort((x, y) => x - y),
    people: Object.keys(b.u).length,
    ...(mine === undefined ? {} : { mine }),
  };
}

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const day = today();
  return json(view(day, await load(env, day)));
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return json({ ok: false, reason: 'kv-not-bound' }, 503);

  let body: { i?: unknown; sid?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ ok: false, reason: 'bad-body' }, 400);
  }
  const i = typeof body.i === 'number' ? body.i : NaN;
  if (!Number.isInteger(i) || i < 0 || i >= TILES) return json({ ok: false, reason: 'bad-tile' }, 400);
  const sid = typeof body.sid === 'string' ? body.sid : '';
  if (!/^[\w-]{12,64}$/.test(sid)) return json({ ok: false, reason: 'bad-session' }, 400);

  const day = today();
  const pid = (await sha256(day + ':' + sid)).slice(0, 12);
  const board = await load(env, day);
  const mine = board.u[pid] || 0;

  if (board.p.includes(i)) return json({ ...view(day, board, mine), reason: 'already-popped' });
  if (mine >= LIMIT) return json({ ...view(day, board, mine), ok: false, reason: 'limit' }, 429);
  // A cap on distinct visitors keeps the stored record small.
  if (!board.u[pid] && Object.keys(board.u).length >= 500) return json({ ...view(day, board, mine), ok: false, reason: 'full' }, 429);

  board.p.push(i);
  board.u[pid] = mine + 1;
  await env.VISITS.put('townpop:' + day, JSON.stringify(board), { expirationTtl: TTL_SECONDS });
  return json(view(day, board, mine + 1));
};
