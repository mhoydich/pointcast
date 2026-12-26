/**
 * /api/grand-pledges — the Grand Commons Fund pledge board (pointcast.xyz/grand-fund/).
 *
 * A pledge is a promise, not a payment: nothing is charged and no money moves.
 * We keep a first name or initials, a pledged amount, and the room they want. No email,
 * no phone, no wallet, no IP. Totals are public; single amounts are never shown.
 *
 * Storage in env.VISITS KV:
 *   - `gc:pledges`        → { people, dollars, rooms: {room: n}, recent: [{ name, room, tier, at }] (last 40) }
 *   - `gc:rl:<ip-hash>`   → 60 s marker so one visitor can't flood the board
 *
 * GET  → { people, dollars, rooms, recent }
 * POST { name, amount, room } → same, plus { tier }
 */
import type { Env } from './visit';

const HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};
const KEY = 'gc:pledges';
const ROOMS = ['grocery', 'reading', 'workshop', 'kitchen', 'kids', 'stage', 'market'] as const;
const MAX_PLEDGE = 1_000_000;
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: HEADERS });

type Recent = { name: string; room: string; tier: string; at: number };
type Board = { people: number; dollars: number; rooms: Record<string, number>; recent: Recent[] };

const empty = (): Board => ({ people: 0, dollars: 0, rooms: Object.fromEntries(ROOMS.map((r) => [r, 0])), recent: [] });

export function tierFor(amount: number): string {
  if (amount >= 10_000) return 'R3';
  if (amount >= 1_000) return 'R2';
  if (amount >= 100) return 'R1';
  return 'R0';
}

export function cleanName(v: unknown): string {
  return String(v ?? '')
    .replace(/[^\p{L}\p{N} .'-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 20);
}

async function load(env: Env): Promise<Board> {
  const raw = await env.VISITS?.get(KEY);
  if (!raw) return empty();
  try {
    const b = JSON.parse(raw) as Board;
    return { ...empty(), ...b, rooms: { ...empty().rooms, ...(b.rooms ?? {}) }, recent: Array.isArray(b.recent) ? b.recent : [] };
  } catch {
    return empty();
  }
}

async function ipHash(req: Request): Promise<string> {
  const ip = req.headers.get('CF-Connecting-IP') ?? 'unknown';
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('gc:' + ip));
  return Array.from(new Uint8Array(d).slice(0, 8), (b) => b.toString(16).padStart(2, '0')).join('');
}

export const onRequestOptions: PagesFunction<Env> = async () => new Response(null, { status: 204, headers: HEADERS });

export const onRequestGet: PagesFunction<Env> = async ({ env }) => json(await load(env));

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return json({ error: 'The pledge board is offline right now.' }, 503);
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }

  const name = cleanName(body.name);
  if (!name) return json({ error: 'Add a first name or initials.' }, 400);
  const room = String(body.room ?? '').toLowerCase();
  if (!(ROOMS as readonly string[]).includes(room)) return json({ error: 'Pick a room.' }, 400);
  const amount = Math.floor(Number(body.amount ?? 0));
  if (!Number.isFinite(amount) || amount < 0 || amount > MAX_PLEDGE) return json({ error: 'Pledge between $0 and $1,000,000.' }, 400);

  const rl = `gc:rl:${await ipHash(request)}`;
  if (await env.VISITS.get(rl)) return json({ error: 'One pledge a minute, please.' }, 429);
  await env.VISITS.put(rl, '1', { expirationTtl: 60 });

  const b = await load(env);
  const tier = tierFor(amount);
  b.people += 1;
  b.dollars += amount;
  b.rooms[room] = (b.rooms[room] ?? 0) + 1;
  b.recent = [{ name, room, tier, at: Date.now() }, ...b.recent].slice(0, 40);
  await env.VISITS.put(KEY, JSON.stringify(b));
  return json({ ...b, tier });
};
