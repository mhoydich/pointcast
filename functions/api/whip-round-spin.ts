/**
 * /api/whip-round-spin — penny spins for /whip-round/spin/.
 *
 * A spin is one small pledge of SPIN_MUTEZ (0.05 tez, about one US cent on
 * 17 Dec 2026) into one round's hat. There is nothing to win: a spin only
 * picks or carries a hat, and nothing comes back. Like every Whip Round
 * pledge it is a show of hands. No money moves and no wallet connects.
 *
 * The rounds are the pledge board's rounds (ROUNDS in ./whip-round), so the
 * two endpoints share one id table.
 *
 * Storage in env.VISITS KV:
 *   whipspin:v1:<roundId>          → total spins for that round, an integer · no expiry
 *   whipspin:v1:day:<date>:<vid>   → this visitor's spins today, all rounds together · 2-day TTL
 *     vid  = sha256('spin:' + sid) cut to 12 characters (the pledge board's
 *            per-visitor id scheme, keyed for spins instead of for a round)
 *     date = the Los Angeles date
 *   whipspin:v1:net:<hash>         → new spinners today from one network · 2-day TTL
 *     hash is a salted sha256 of CF-Connecting-IP plus the Los Angeles date,
 *     made exactly as the pledge board makes it; the IP is never stored.
 *     Skipped when the header is missing.
 *
 * GET                  → { ok, spinMutez, spinTez, dailyLimit, rounds: { <id>: { spins, mutez, tez } }, all }
 * GET ?sid=<sid>       → the same, plus { today, left }
 * POST { id, sid, n }  → add n spins (1..20) to round id → { ok, id, spins, mutez, tez, today, left, ... }
 *
 * No free text is stored. KV writes are last-write-wins, so two bursts in the
 * same instant can lose one; the page re-reads and carries on.
 */

import { sha256, type Env as VisitEnv } from './visit';
import { ROUNDS } from './whip-round';

interface Env extends VisitEnv {
  /** The same optional salt the pledge board uses for its per-network hash. */
  WHIP_ROUND_SALT?: string;
}

/** One spin, in mutez: 0.05 tez. */
export const SPIN_MUTEZ = 50_000;
export const SPIN_PREFIX = 'whipspin:v1:';
export const DAILY_LIMIT = 200;          // 200 spins a day is 10 tez of pledges
const MAX_N = 20;
const NEW_PER_NETWORK_PER_DAY = 30;      // the pledge board's figure
const TTL_SECONDS = 2 * 24 * 60 * 60;
const DEFAULT_SALT = 'whip-round:pointcast:v1';
const SID = /^[\w-]{12,64}$/;

const JSON_HEADERS = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
const no = (status: number, reason: string, message: string, extra: object = {}) =>
  json({ ok: false, reason, message, ...extra }, status);

/* Read lazily: the pledge board imports this file too. */
const roundIds = () => Object.keys(ROUNDS);
const isRound = (id: unknown): id is string => typeof id === 'string' && Object.hasOwn(ROUNDS, id);

function laDate(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
}

/** Spins to tez without float dust: 3 spins is 0.15, not 0.15000000000000002. */
export const spinsToTez = (spins: number) => Number(((spins * SPIN_MUTEZ) / 1e6).toFixed(6));
const amounts = (spins: number) => ({ spins, mutez: spins * SPIN_MUTEZ, tez: spinsToTez(spins) });

async function readInt(kv: KVNamespace, key: string): Promise<number> {
  try {
    const n = parseInt((await kv.get(key)) || '0', 10);
    return Number.isFinite(n) && n > 0 ? n : 0;
  } catch {
    return 0;
  }
}

/** Total spins for one round. The pledge board folds these into its totals. */
export function readSpins(kv: KVNamespace, id: string): Promise<number> {
  return readInt(kv, SPIN_PREFIX + id);
}

async function dayKey(sid: string): Promise<string> {
  return SPIN_PREFIX + 'day:' + laDate() + ':' + (await sha256('spin:' + sid)).slice(0, 12);
}

async function netKey(env: Env, request: Request): Promise<string | null> {
  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return null;
  const h = (await sha256((env.WHIP_ROUND_SALT || DEFAULT_SALT) + ':' + ip + ':' + laDate())).slice(0, 20);
  return SPIN_PREFIX + 'net:' + h;
}

async function board(kv: KVNamespace) {
  const ids = roundIds();
  const counts = await Promise.all(ids.map((id) => readSpins(kv, id)));
  const rounds: Record<string, ReturnType<typeof amounts>> = {};
  let sum = 0;
  ids.forEach((id, k) => { rounds[id] = amounts(counts[k]); sum += counts[k]; });
  return { rounds, all: amounts(sum) };
}

const base = () => ({ spinMutez: SPIN_MUTEZ, spinTez: spinsToTez(1), dailyLimit: DAILY_LIMIT });

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return no(503, 'kv-not-bound', 'The board is not reachable right now.');
  const sid = new URL(request.url).searchParams.get('sid');
  if (sid !== null && !SID.test(sid)) return no(400, 'bad-session', 'That session id is not valid.');
  const out: Record<string, unknown> = { ok: true, ...base(), ...(await board(env.VISITS)) };
  if (sid !== null) {
    const today = await readInt(env.VISITS, await dayKey(sid));
    out.today = today;
    out.left = Math.max(0, DAILY_LIMIT - today);
  }
  return json(out);
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return no(503, 'kv-not-bound', 'The board is not reachable right now.');

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 500) return no(400, 'bad-body', 'That request is too long.');
    body = JSON.parse(text);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw 0;
  } catch {
    return no(400, 'bad-body', 'That request did not make sense.');
  }

  const id = body.id;
  if (!isRound(id)) return no(400, 'bad-round', 'There is no round by that name.');
  const sid = typeof body.sid === 'string' ? body.sid : '';
  if (!SID.test(sid)) return no(400, 'bad-session', 'That session id is not valid.');
  const n = body.n;
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 1 || n > MAX_N) {
    return no(400, 'bad-count', 'Send a whole number of spins from 1 to ' + MAX_N + ' at a time.');
  }

  const kv = env.VISITS;
  const dkey = await dayKey(sid);
  const [today, total] = await Promise.all([readInt(kv, dkey), readSpins(kv, id)]);
  const here = (t: number, td: number) => ({ id, ...base(), ...amounts(t), today: td, left: Math.max(0, DAILY_LIMIT - td) });

  if (today + n > DAILY_LIMIT) {
    const left = Math.max(0, DAILY_LIMIT - today);
    return no(429, 'daily', left
      ? 'One person can spin ' + DAILY_LIMIT + ' times a day. You have ' + left + ' left today.'
      : 'That is ' + DAILY_LIMIT + ' spins today, as many as one person can. Come back tomorrow.', here(total, today));
  }
  if (today === 0) {
    const nk = await netKey(env, request);
    if (nk) {
      const seen = await readInt(kv, nk);
      if (seen >= NEW_PER_NETWORK_PER_DAY) {
        return no(429, 'network', 'A lot of new spinners have come from this network today. Try again tomorrow.', here(total, today));
      }
      await kv.put(nk, String(seen + 1), { expirationTtl: TTL_SECONDS });
    }
  }

  await kv.put(SPIN_PREFIX + id, String(total + n));
  await kv.put(dkey, String(today + n), { expirationTtl: TTL_SECONDS });
  return json({ ok: true, ...here(total + n, today + n) });
};
