/**
 * /api/line-calls — how everybody did on the day's ten balls at /in-or-out/.
 *
 * Storage in env.VISITS KV, both kept 90 days:
 *   linecalls:ten:YYYY-MM-DD → { n, out: number[10], who: string[] }
 *     n    people who have called that day's ten
 *     out  how many of them called each ball out
 *     who  short hashes, so one browser counts once
 *   linecalls:use:YYYY-MM-DD → { start, finish, again, send }
 *     whether people finish, play again, and send it to somebody
 *
 * GET  ?ten=YYYY-MM-DD → { ok, ten, n, out }
 * GET  ?use=YYYY-MM-DD → { ok, day, start, finish, again, send }
 * POST { ten, calls: "0110100101", id } → the same as GET ?ten, with these in it
 * POST { e: "start" | "finish" | "again" | "send" } → { ok }
 *
 * The page works out scores itself from `out`, because it knows which balls were
 * really out. Nothing about a person is stored: ten yes-or-nos, and a hash of a random
 * number their browser made up. KV is last write wins, so two people finishing in the
 * same instant can cost us one of them. That's fine for "how did everybody do".
 */

import { sha256, type Env } from './visit';

const TTL = 90 * 24 * 60 * 60;
const FIRST_DAY = '2026-12-26';
const MAX_WHO = 4000;
const EVENTS = ['start', 'finish', 'again', 'send'] as const;
type EventName = (typeof EVENTS)[number];

interface Ten {
  n: number;
  out: number[];
  who: string[];
}

const JSON_HEADERS = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

/** A real date, from the first ten up to wherever on Earth it's already tomorrow. */
export function goodDay(raw: unknown, now = Date.now()): raw is string {
  if (typeof raw !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(raw) || raw < FIRST_DAY) return false;
  const at = Date.parse(`${raw}T00:00:00Z`);
  return Number.isFinite(at) && new Date(at).toISOString().slice(0, 10) === raw && at <= now + 15 * 60 * 60 * 1000;
}

const count = (v: unknown): number => (Number.isFinite(v) && (v as number) > 0 ? Math.floor(v as number) : 0);

async function loadTen(env: Env, ten: string): Promise<Ten> {
  const raw = env.VISITS ? await env.VISITS.get(`linecalls:ten:${ten}`) : null;
  if (raw) {
    try {
      const d = JSON.parse(raw) as Partial<Ten>;
      return {
        n: count(d.n),
        out: Array.from({ length: 10 }, (_, i) => count(d.out?.[i])),
        who: Array.isArray(d.who) ? d.who.filter((w) => typeof w === 'string') : [],
      };
    } catch { /* start that day over */ }
  }
  return { n: 0, out: new Array(10).fill(0), who: [] };
}

async function loadUse(env: Env, day: string): Promise<Record<EventName, number>> {
  const use = { start: 0, finish: 0, again: 0, send: 0 };
  const raw = env.VISITS ? await env.VISITS.get(`linecalls:use:${day}`) : null;
  if (raw) {
    try {
      const d = JSON.parse(raw) as Partial<Record<EventName, number>>;
      for (const e of EVENTS) use[e] = count(d[e]);
    } catch { /* start that day over */ }
  }
  return use;
}

const townDay = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
const view = (ten: string, d: Ten) => ({ ok: true, ten, n: d.n, out: d.out });

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const use = url.searchParams.get('use');
  if (use !== null) {
    if (!goodDay(use)) return json({ ok: false, reason: 'bad-day' }, 400);
    return json({ ok: true, day: use, ...(await loadUse(env, use)) });
  }
  const ten = url.searchParams.get('ten');
  if (!goodDay(ten)) return json({ ok: false, reason: 'bad-day' }, 400);
  return json(view(ten, await loadTen(env, ten)));
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return json({ ok: false, reason: 'kv-not-bound' }, 503);
  let body: { e?: unknown; ten?: unknown; calls?: unknown; id?: unknown };
  try {
    const text = await request.text();
    if (text.length > 400) return json({ ok: false, reason: 'too-long' }, 413);
    body = JSON.parse(text);
    if (!body || typeof body !== 'object') throw new Error('not an object');
  } catch {
    return json({ ok: false, reason: 'bad-body' }, 400);
  }

  if (body.e !== undefined) {
    if (!EVENTS.includes(body.e as EventName)) return json({ ok: false, reason: 'bad-event' }, 400);
    const day = townDay();
    const use = await loadUse(env, day);
    use[body.e as EventName] += 1;
    await env.VISITS.put(`linecalls:use:${day}`, JSON.stringify(use), { expirationTtl: TTL });
    return json({ ok: true });
  }

  const { ten, calls, id } = body;
  if (!goodDay(ten)) return json({ ok: false, reason: 'bad-day' }, 400);
  if (typeof calls !== 'string' || !/^[01]{10}$/.test(calls)) return json({ ok: false, reason: 'bad-calls' }, 400);
  if (typeof id !== 'string' || !/^[a-z0-9]{6,16}$/.test(id)) return json({ ok: false, reason: 'bad-id' }, 400);

  const d = await loadTen(env, ten);
  const who = (await sha256(`${ten}:${id}`)).slice(0, 10);
  if (!d.who.includes(who) && d.who.length < MAX_WHO) {
    d.who.push(who);
    d.n += 1;
    for (let i = 0; i < 10; i += 1) if (calls[i] === '1') d.out[i] += 1;
    await env.VISITS.put(`linecalls:ten:${ten}`, JSON.stringify(d), { expirationTtl: TTL });
  }
  return json(view(ten, d));
};
