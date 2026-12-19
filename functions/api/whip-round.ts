/**
 * /api/whip-round — the pledge board behind /whip-round/.
 *
 * A pledge is a show of hands counted in tez. No money moves, no wallet
 * connects, and nothing is owed in either direction. This endpoint only
 * counts raised hands; it never touches a chain.
 *
 * Storage in env.VISITS KV, one key per round, no expiry:
 *   whipround:v1:<roundId> → { u: { pid: [tez] | [tez, address] } }
 *     pid     = sha256(roundId + ':' + sid) cut to 12 characters
 *     tez     = this visitor's whole pledge, a whole number
 *     address = an optional Tezos address the visitor attached so a real
 *               round could reach them later. It is stored, and never sent
 *               back out by any endpoint, not even to its owner.
 *   whipround:v1:net:<roundId>:<hash> → count · 2-day TTL
 *     a per-network daily limit on new pledgers per round. hash is a salted
 *     sha256 of CF-Connecting-IP plus the Los Angeles date; the IP itself is
 *     never stored. Skipped when the header is missing.
 *
 * GET                       → { ok, rounds: { <id>: { tez, people, cap, pledgedTez, spins, spinTez } } }
 * GET ?id=<id>&sid=<sid>    → { ok, id, tez, people, cap, pledgedTez, spins, spinTez, mine?, addressOnFile? }
 *   tez is the round's public total: pledged tez plus its penny spins from
 *   /api/whip-round-spin (0.05 tez each), with the two parts also reported.
 *   POST answers carry the same totals.
 * POST { id, sid, add }     → add 1..1000 tez to this visitor's pledge, up to the cap
 * POST { id, sid, take: true } → withdraw this visitor's whole pledge (and address)
 * POST { id, sid, address } → attach a tz1/tz2/tz3/tz4 address; "" removes it
 *
 * Round ids and per-visitor caps live here; the client is trusted for neither.
 * No free text from visitors is stored. KV writes are last-write-wins, so two
 * pledges in the same instant can lose one; the page re-reads and carries on.
 */

import { sha256, type Env as VisitEnv } from './visit';
import { readSpins, spinsToTez } from './whip-round-spin';

interface Env extends VisitEnv {
  /** Optional secret salt for the per-network hash; the default is public. */
  WHIP_ROUND_SALT?: string;
}

/** The rounds and how much one visitor may pledge to each, in tez. */
export const ROUNDS: Record<string, { cap: number }> = {
  'match-ball': { cap: 100 },
  froggo: { cap: 3 },
  'the-space': { cap: 10_000 },
  'a-club': { cap: 10_000 },
  'premier-league': { cap: 100_000 },
};

const PREFIX = 'whipround:v1:';
const MAX_ADD = 1000;
const MAX_PEOPLE = 20_000;
const NEW_PER_NETWORK_PER_DAY = 30;
const NET_TTL_SECONDS = 2 * 24 * 60 * 60;
const DEFAULT_SALT = 'whip-round:pointcast:v1';
const SID = /^[\w-]{12,64}$/;

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

type Entry = [number] | [number, string];
interface Round {
  u: Record<string, Entry>;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}
const no = (status: number, reason: string, message: string, extra: object = {}) =>
  json({ ok: false, reason, message, ...extra }, status);

function laDate(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
}

/* ---------- Tezos address check: base58check, no dependencies ---------- */

const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const B58_INDEX: Record<string, number> = Object.fromEntries([...B58].map((c, i) => [c, i]));

/** Decode base58 to bytes, or null if a character is outside the alphabet. */
export function base58Decode(s: string): Uint8Array | null {
  const bytes: number[] = [0];
  for (const ch of s) {
    const v = B58_INDEX[ch];
    if (v === undefined) return null;
    let carry = v;
    for (let i = 0; i < bytes.length; i++) {
      carry += bytes[i] * 58;
      bytes[i] = carry & 0xff;
      carry >>= 8;
    }
    while (carry > 0) {
      bytes.push(carry & 0xff);
      carry >>= 8;
    }
  }
  for (const ch of s) {
    if (ch !== '1') break;
    bytes.push(0);
  }
  return new Uint8Array(bytes.reverse());
}

/* tz1 ed25519, tz2 secp256k1, tz3 p256, tz4 bls12-381: 3-byte prefix + 20-byte hash */
const TZ_PREFIXES: Record<string, number[]> = {
  tz1: [6, 161, 159],
  tz2: [6, 161, 161],
  tz3: [6, 161, 164],
  tz4: [6, 161, 166],
};

export async function isTezosAddress(a: string): Promise<boolean> {
  if (typeof a !== 'string' || a.length !== 36) return false;
  const prefix = TZ_PREFIXES[a.slice(0, 3)];
  if (!prefix) return false;
  const raw = base58Decode(a);
  if (!raw || raw.length !== 27) return false;
  if (prefix.some((b, i) => raw[i] !== b)) return false;
  const payload = raw.slice(0, 23);
  const once = new Uint8Array(await crypto.subtle.digest('SHA-256', payload));
  const twice = new Uint8Array(await crypto.subtle.digest('SHA-256', once));
  for (let i = 0; i < 4; i++) if (twice[i] !== raw[23 + i]) return false;
  return true;
}

/* ---------- storage ---------- */

async function load(env: Env, id: string): Promise<Round> {
  const r: Round = { u: {} };
  try {
    const raw = await env.VISITS!.get(PREFIX + id);
    if (!raw) return r;
    const b = JSON.parse(raw) as { u?: unknown };
    if (!b || typeof b.u !== 'object' || b.u === null) return r;
    for (const [pid, e] of Object.entries(b.u as Record<string, unknown>)) {
      if (!Array.isArray(e) || !Number.isInteger(e[0]) || e[0] <= 0) continue;
      r.u[pid] = typeof e[1] === 'string' && e[1] ? [e[0], e[1]] : [e[0]];
    }
  } catch {
    /* a damaged record reads as empty */
  }
  return r;
}

function totals(r: Round, spins = 0) {
  let pledged = 0;
  for (const e of Object.values(r.u)) pledged += e[0];
  const spinTez = spinsToTez(spins);
  return { tez: Number((pledged + spinTez).toFixed(6)), people: Object.keys(r.u).length, pledgedTez: pledged, spins, spinTez };
}

function view(id: string, r: Round, pid?: string, spins = 0) {
  const out: Record<string, unknown> = { ok: true, id, ...totals(r, spins), cap: ROUNDS[id].cap };
  if (pid) {
    out.mine = r.u[pid] ? r.u[pid][0] : 0;
    out.addressOnFile = !!(r.u[pid] && r.u[pid][1]);
  }
  return out;
}

async function netHash(env: Env, request: Request): Promise<string | null> {
  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) return null;
  return (await sha256((env.WHIP_ROUND_SALT || DEFAULT_SALT) + ':' + ip + ':' + laDate())).slice(0, 20);
}

/* ---------- handlers ---------- */

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return no(503, 'kv-not-bound', 'The board is not reachable right now.');
  const q = new URL(request.url).searchParams;
  const id = q.get('id');
  if (id === null) {
    const ids = Object.keys(ROUNDS);
    const all = await Promise.all(ids.map((i) => load(env, i)));
    const spun = await Promise.all(ids.map((i) => readSpins(env.VISITS!, i)));
    const rounds: Record<string, unknown> = {};
    ids.forEach((i, k) => { rounds[i] = { ...totals(all[k], spun[k]), cap: ROUNDS[i].cap }; });
    return json({ ok: true, rounds });
  }
  if (!Object.hasOwn(ROUNDS, id)) return no(400, 'bad-round', 'There is no round by that name.');
  const sid = q.get('sid') || '';
  const pid = SID.test(sid) ? (await sha256(id + ':' + sid)).slice(0, 12) : undefined;
  const [round, spins] = await Promise.all([load(env, id), readSpins(env.VISITS, id)]);
  return json(view(id, round, pid, spins));
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return no(503, 'kv-not-bound', 'The board is not reachable right now.');

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 1000) return no(400, 'bad-body', 'That request is too long.');
    body = JSON.parse(text);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw 0;
  } catch {
    return no(400, 'bad-body', 'That request did not make sense.');
  }

  const id = typeof body.id === 'string' ? body.id : '';
  if (!Object.hasOwn(ROUNDS, id)) return no(400, 'bad-round', 'There is no round by that name.');
  const sid = typeof body.sid === 'string' ? body.sid : '';
  if (!SID.test(sid)) return no(400, 'bad-session', 'That session id is not valid.');

  const wantsTake = 'take' in body, wantsAddress = 'address' in body, wantsAdd = 'add' in body;
  if (Number(wantsTake) + Number(wantsAddress) + Number(wantsAdd) !== 1) {
    return no(400, 'bad-action', 'Send exactly one of add, take or address.');
  }

  const pid = (await sha256(id + ':' + sid)).slice(0, 12);
  const key = PREFIX + id;
  const [round, spins] = await Promise.all([load(env, id), readSpins(env.VISITS, id)]);
  const cap = ROUNDS[id].cap;
  const entry = round.u[pid];

  if (wantsTake) {
    if (body.take !== true) return no(400, 'bad-action', 'take must be true.');
    if (entry) {
      delete round.u[pid];
      await env.VISITS.put(key, JSON.stringify(round));
    }
    return json(view(id, round, pid, spins));
  }

  if (wantsAddress) {
    const a = typeof body.address === 'string' ? body.address.trim() : null;
    if (a === null) return no(400, 'bad-address', 'That is not a Tezos address.');
    if (a !== '' && !(await isTezosAddress(a))) {
      return no(400, 'bad-address', 'That is not a valid tz1, tz2, tz3 or tz4 address. Check it and try again.');
    }
    if (!entry) return no(409, 'no-pledge', 'Put something in the hat first; an address rides along with a pledge.');
    round.u[pid] = a ? [entry[0], a] : [entry[0]];
    await env.VISITS.put(key, JSON.stringify(round));
    return json(view(id, round, pid, spins));
  }

  // add
  const add = body.add;
  if (typeof add !== 'number' || !Number.isInteger(add) || add < 1 || add > MAX_ADD) {
    return no(400, 'bad-amount', 'Add a whole number of tez from 1 to ' + MAX_ADD + ' at a time.');
  }
  const mine = entry ? entry[0] : 0;
  if (mine + add > cap) {
    return no(429, 'cap', 'One person can put up to ' + cap.toLocaleString('en-US') + ' tez in this round. You have room for ' + (cap - mine).toLocaleString('en-US') + ' more.', view(id, round, pid, spins));
  }
  if (!entry) {
    if (Object.keys(round.u).length >= MAX_PEOPLE) {
      return no(429, 'full', 'This round has as many people as it can count right now.', view(id, round, pid, spins));
    }
    const h = await netHash(env, request);
    if (h) {
      const nkey = PREFIX + 'net:' + id + ':' + h;
      const seen = parseInt((await env.VISITS.get(nkey)) || '0', 10) || 0;
      if (seen >= NEW_PER_NETWORK_PER_DAY) {
        return no(429, 'network', 'A lot of new pledges have come from this network today. Try again tomorrow.', view(id, round, pid, spins));
      }
      await env.VISITS.put(nkey, String(seen + 1), { expirationTtl: NET_TTL_SECONDS });
    }
  }
  round.u[pid] = entry && entry[1] ? [mine + add, entry[1]] : [mine + add];
  await env.VISITS.put(key, JSON.stringify(round));
  return json(view(id, round, pid, spins));
};
