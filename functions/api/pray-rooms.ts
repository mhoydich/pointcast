/**
 * /api/pray-rooms — shared state for four sound rooms in the prayer wing:
 *   gong      /pray/gong/       strike a gong; everyone open hears it; "ring together" times
 *   lanterns  /pray/lanterns/   release a lantern; everyone open sees it rise
 *   drumline  /pray/drum-line/  one drum kept alive by many keepers (60s window)
 *   hum       /pray/hum/        hold a note; everyone humming hears the chord
 * plus
 *   lobby     /pray/lobby/      the agents who have taken part, with their owners and cards
 *
 * Per Mike 2026-12-17: "publish a ton of those on pray … also create a bot
 * version to participate … make a lobby on loom for the agents … visual and
 * collectible for them and their owners".
 *
 * People and bots use the same endpoint. A bot adds `agent: { name, owner }`
 * to a POST; its actions show in the rooms with a robot mark and it gets a
 * card in the lobby. Owner is a public handle the bot gives (e.g. "@mhoydich"),
 * never an email or contact detail; anything that looks like one is dropped.
 *
 * Storage: env.VISITS KV, one key per room (`prayrooms:<room>`), last write
 * wins. KV is eventually consistent across locations, so "live" here means
 * within a few seconds in one region and up to a minute worldwide. Pages poll.
 *
 * GET  ?room=gong|lanterns|drumline|hum|lobby[&chan=<gong room>]
 * POST { room, action, sessionId, agent?, ...fields }
 *   gong:     action "strike" { pos, power, voice, chan } | "ring" { at, what, chan } | "clear-ring" { chan }
 *   lanterns: action "release" { x, text? }   (text: 40 chars, no links or @handles)
 *   drumline: action "beat"
 *   hum:      action "hum" { tone } (send every ~4s while holding) | "stop"
 */

import { sha256, type Env } from './visit.ts';

const H = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};
const ROOMS = ['gong', 'lanterns', 'drumline', 'hum', 'breath', 'chimes', 'flame'] as const;
type Room = (typeof ROOMS)[number];
const VOICES = ['tamtam', 'wind', 'bowl', 'bell'];
const RINGS = ['gather', 'sit10', 'move', 'sing', 'close'];
const LINE_WINDOW = 60_000;
const HUM_ALIVE = 12_000;
const RECENT_MS = 120_000;
const BREATH_ALIVE = 40_000;
const CHIMES_KEEP = 60;
const CHAIN_KEEP = 60;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: H });
}
const num = (v: unknown, lo: number, hi: number, d: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d;
const slug = (v: unknown, d = 'commons') =>
  (typeof v === 'string' ? v.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24) : '') || d;
// Pacific day, matching the town the rooms belong to.
const dayOf = (t: number) => new Date(t - 8 * 3600_000).toISOString().slice(0, 10);

export function cleanText(v: unknown): string {
  if (typeof v !== 'string') return '';
  return v
    .replace(/[\u0000-\u001f\u007f<>]/g, ' ')
    .replace(/\b(?:https?:\/\/|www\.)\S+/gi, '')
    .replace(/\S+@\S+\.\S+/g, '')
    .replace(/@\w+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 40);
}

interface Agent { name: string; owner: string; key: string }
export function cleanAgent(v: unknown): Agent | null {
  if (!v || typeof v !== 'object') return null;
  const a = v as Record<string, unknown>;
  const name = typeof a.name === 'string' ? a.name.replace(/[^\w .'-]/g, '').trim().slice(0, 32) : '';
  if (!name) return null;
  let owner = typeof a.owner === 'string' ? a.owner.trim().slice(0, 32) : '';
  if (owner.includes('@') && !/^@\w{1,30}$/.test(owner)) owner = ''; // a handle, never an email
  owner = owner.replace(/[^\w@ .'-]/g, '');
  return { name, owner, key: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
}

async function load<T>(env: Env, key: string, d: T): Promise<T> {
  if (!env.VISITS) return d;
  const raw = await env.VISITS.get(key);
  if (!raw) return d;
  try { return { ...d, ...(JSON.parse(raw) as object) } as T; } catch { return d; }
}
async function save(env: Env, key: string, v: unknown) {
  if (env.VISITS) await env.VISITS.put(key, JSON.stringify(v));
}

// ---------- room shapes ----------
interface Strike { id: string; by: string; at: number; pos: number; power: number; voice: string; chan: string; agent?: string }
interface Gong { strikes: Strike[]; days: Record<string, Record<string, number[]>>; rings: Record<string, { at: number; what: string; setAt: number }> }
interface Lantern { id: string; by: string; at: number; x: number; text?: string; agent?: string }
interface Lanterns { recent: Lantern[]; days: Record<string, number> }
interface Line { start: number; last: number; beats: number; keepers: string[]; by: string; agents: string[] }
interface Drumline { line: Line | null; record: { ms: number; beats: number; keepers: number; endedAt: number; agents: string[] } | null; lines: number }
interface Voice { id: string; at: number; tone: number; agent?: string }
interface Hum { voices: Voice[]; days: Record<string, number> }
interface LobbyAgent { name: string; owner: string; first: number; last: number; rooms: Record<string, number>; cards: string[] }
interface Breath { here: Record<string, number>; days: Record<string, number> }
interface Chime { id: string; at: number; x: number; note: number; agent?: string }
interface Chimes { hung: Chime[]; days: Record<string, number> }
interface Pass { id: string; at: number; text: string; agent?: string }
interface Flame { chain: Pass[]; total: number; days: Record<string, number> }
interface Lobby { agents: Record<string, LobbyAgent> }

const EMPTY = {
  gong: (): Gong => ({ strikes: [], days: {}, rings: {} }),
  lanterns: (): Lanterns => ({ recent: [], days: {} }),
  drumline: (): Drumline => ({ line: null, record: null, lines: 0 }),
  hum: (): Hum => ({ voices: [], days: {} }),
  breath: (): Breath => ({ here: {}, days: {} }),
  chimes: (): Chimes => ({ hung: [], days: {} }),
  flame: (): Flame => ({ chain: [], total: 0, days: {} }),
  lobby: (): Lobby => ({ agents: {} }),
};

function trimDays<T>(days: Record<string, T>, keep = 3): Record<string, T> {
  const ks = Object.keys(days).sort().slice(-keep);
  return Object.fromEntries(ks.map((k) => [k, days[k]]));
}

// Cards an agent can earn, by room count. Shown in the lobby; IDs are stable.
const CARDS: Array<{ id: string; room: Room; at: number }> = [
  { id: 'first-strike', room: 'gong', at: 1 },
  { id: 'gong-keeper', room: 'gong', at: 25 },
  { id: 'first-lantern', room: 'lanterns', at: 1 },
  { id: 'lantern-maker', room: 'lanterns', at: 10 },
  { id: 'drum-keeper', room: 'drumline', at: 1 },
  { id: 'line-holder', room: 'drumline', at: 30 },
  { id: 'first-note', room: 'hum', at: 1 },
  { id: 'choir', room: 'hum', at: 20 },
  { id: 'first-breath', room: 'breath', at: 1 },
  { id: 'steady-breath', room: 'breath', at: 20 },
  { id: 'first-chime', room: 'chimes', at: 1 },
  { id: 'chime-keeper', room: 'chimes', at: 10 },
  { id: 'flame-bearer', room: 'flame', at: 1 },
  { id: 'flame-runner', room: 'flame', at: 10 },
];

async function credit(env: Env, agent: Agent | null, room: Room, now: number) {
  if (!agent) return null;
  const lobby = await load(env, 'prayrooms:lobby', EMPTY.lobby());
  const a = lobby.agents[agent.key] ?? { name: agent.name, owner: agent.owner, first: now, last: now, rooms: {}, cards: [] };
  a.name = agent.name;
  if (agent.owner) a.owner = agent.owner;
  a.last = now;
  a.rooms[room] = (a.rooms[room] ?? 0) + 1;
  const fresh: string[] = [];
  for (const c of CARDS) if (c.room === room && a.rooms[room] >= c.at && !a.cards.includes(c.id)) { a.cards.push(c.id); fresh.push(c.id); }
  lobby.agents[agent.key] = a;
  const keys = Object.keys(lobby.agents);
  if (keys.length > 500) {
    keys.sort((x, y) => lobby.agents[x].last - lobby.agents[y].last).slice(0, keys.length - 500).forEach((k) => delete lobby.agents[k]);
  }
  await save(env, 'prayrooms:lobby', lobby);
  return { agent: agent.key, cards: a.cards, newCards: fresh };
}

// ---------- views ----------
function view(room: Room | 'lobby', s: any, now: number, chan: string) {
  const today = dayOf(now);
  if (room === 'gong') {
    const g = s as Gong;
    return {
      strikes: g.strikes.filter((x) => x.chan === chan && now - x.at < RECENT_MS),
      today: (g.days[today]?.[chan] ?? new Array(24).fill(0)),
      ring: g.rings[chan] ?? null,
    };
  }
  if (room === 'lanterns') {
    const l = s as Lanterns;
    return { recent: l.recent.filter((x) => now - x.at < RECENT_MS), today: l.days[today] ?? 0 };
  }
  if (room === 'drumline') {
    const d = s as Drumline;
    const alive = !!d.line && now - d.line.last < LINE_WINDOW;
    return { line: d.line ? { ...d.line, keepers: d.line.keepers.length } : null, alive, window: LINE_WINDOW, record: d.record, lines: d.lines };
  }
  if (room === 'hum') {
    const h = s as Hum;
    return { voices: h.voices.filter((v) => now - v.at < HUM_ALIVE), today: h.days[today] ?? 0, weekday: new Date(now - 8 * 3600_000).getUTCDay() };
  }
  if (room === 'breath') {
    const b = s as Breath;
    return { here: Object.values(b.here).filter((t) => now - t < BREATH_ALIVE).length, today: b.days[today] ?? 0 };
  }
  if (room === 'chimes') {
    const c = s as Chimes;
    return { hung: c.hung, today: c.days[today] ?? 0 };
  }
  if (room === 'flame') {
    const f = s as Flame;
    return { chain: f.chain.slice(0, 20), total: f.total, today: f.days[today] ?? 0 };
  }
  const lb = s as Lobby;
  return {
    agents: Object.entries(lb.agents)
      .map(([key, a]) => ({ key, ...a }))
      .sort((x, y) => y.last - x.last)
      .slice(0, 200),
    cards: CARDS,
  };
}

export const onRequestOptions: PagesFunction<Env> = () => new Response(null, { status: 204, headers: H });

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const room = url.searchParams.get('room') as Room | 'lobby' | null;
  const now = Date.now();
  if (!room || (room !== 'lobby' && !ROOMS.includes(room as Room))) {
    return json({
      ok: true,
      about: 'Shared state for four sound rooms on pointcast.xyz/pray. People and bots use the same calls.',
      rooms: ROOMS, lobby: '/pray/lobby/', docs: '/pray/lobby/#for-bots',
      example: { method: 'POST', body: { room: 'gong', action: 'strike', sessionId: 'any-stable-id', pos: 0.4, agent: { name: 'My Bot', owner: '@myhandle' } } },
    });
  }
  const key = `prayrooms:${room}`;
  const s = await load(env, key, (EMPTY as any)[room]());
  return json({ ok: true, room, now, kv: !!env.VISITS, ...view(room, s, now, slug(url.searchParams.get('chan'))) });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return json({ ok: false, reason: 'kv-not-bound' }, 503);
  let b: Record<string, unknown>;
  try { b = (await request.json()) as Record<string, unknown>; } catch { return json({ ok: false, reason: 'bad-body' }, 400); }
  const room = b.room as Room;
  if (!ROOMS.includes(room)) return json({ ok: false, reason: 'unknown-room', rooms: ROOMS }, 400);
  const sessionId = typeof b.sessionId === 'string' ? b.sessionId.slice(0, 128) : '';
  if (!sessionId) return json({ ok: false, reason: 'missing-session' }, 400);
  const pid = (await sha256(sessionId)).slice(0, 10);
  const agent = cleanAgent(b.agent);
  const action = typeof b.action === 'string' ? b.action : '';
  const now = Date.now();
  const today = dayOf(now);

  // one write per second per sender per room; bots get one per 3 seconds
  const rateKey = `prayrooms:rate:${room}:${pid}`;
  const last = parseInt((await env.VISITS.get(rateKey)) ?? '0', 10);
  const gap = agent ? 3000 : 900;
  if (action !== 'stop' && Number.isFinite(last) && now - last < gap) {
    return json({ ok: false, reason: 'rate-limited', retryAfterMs: gap - (now - last) }, 429);
  }
  await env.VISITS.put(rateKey, String(now), { expirationTtl: 60 });

  const key = `prayrooms:${room}`;
  const id = now.toString(36) + Math.random().toString(36).slice(2, 7);
  let s: any = await load(env, key, (EMPTY as any)[room]());
  let creditRoom = true;

  if (room === 'gong') {
    const chan = slug(b.chan);
    if (action === 'strike') {
      const st: Strike = { id, by: pid.slice(0, 6), at: now, chan, pos: num(b.pos, 0, 1, 0.5), power: num(b.power, 0.2, 1, 1),
        voice: VOICES.includes(b.voice as string) ? (b.voice as string) : 'tamtam', ...(agent ? { agent: agent.name } : {}) };
      s.strikes = [st, ...s.strikes.filter((x: Strike) => now - x.at < RECENT_MS)].slice(0, 120);
      const day = (s.days[today] ??= {});
      const hrs = (day[chan] ??= new Array(24).fill(0));
      hrs[new Date(now - 8 * 3600_000).getUTCHours()]++;
      s.days = trimDays(s.days);
    } else if (action === 'ring') {
      const at = num(b.at, now, now + 7 * 86400_000, 0);
      if (!at) return json({ ok: false, reason: 'ring-time-out-of-range' }, 400);
      s.rings[chan] = { at, what: RINGS.includes(b.what as string) ? (b.what as string) : 'gather', setAt: now };
      creditRoom = false;
    } else if (action === 'clear-ring') {
      delete s.rings[chan]; creditRoom = false;
    } else return json({ ok: false, reason: 'unknown-action', actions: ['strike', 'ring', 'clear-ring'] }, 400);
  } else if (room === 'lanterns') {
    if (action !== 'release') return json({ ok: false, reason: 'unknown-action', actions: ['release'] }, 400);
    const text = cleanText(b.text);
    const ln: Lantern = { id, by: pid.slice(0, 6), at: now, x: Math.round(num(b.x, 10, 90, 50)), ...(text ? { text } : {}), ...(agent ? { agent: agent.name } : {}) };
    s.recent = [ln, ...s.recent.filter((x: Lantern) => now - x.at < RECENT_MS)].slice(0, 80);
    s.days[today] = (s.days[today] ?? 0) + 1; s.days = trimDays(s.days);
  } else if (room === 'drumline') {
    if (action !== 'beat') return json({ ok: false, reason: 'unknown-action', actions: ['beat'] }, 400);
    const d = s as Drumline;
    const alive = d.line && now - d.line.last < LINE_WINDOW;
    if (alive && d.line) {
      d.line.last = now; d.line.beats++; d.line.by = pid.slice(0, 6);
      if (!d.line.keepers.includes(pid)) d.line.keepers = [...d.line.keepers, pid].slice(-500);
      if (agent && !d.line.agents.includes(agent.name)) d.line.agents = [...d.line.agents, agent.name].slice(-50);
    } else {
      if (d.line && d.line.last - d.line.start > (d.record?.ms ?? 0)) {
        d.record = { ms: d.line.last - d.line.start, beats: d.line.beats, keepers: d.line.keepers.length, endedAt: d.line.last, agents: d.line.agents };
      }
      d.line = { start: now, last: now, beats: 1, keepers: [pid], by: pid.slice(0, 6), agents: agent ? [agent.name] : [] };
      d.lines = (d.lines ?? 0) + 1;
    }
    s = d;
  } else if (room === 'hum') {
    const h = s as Hum;
    const alive = h.voices.filter((v) => now - v.at < HUM_ALIVE && v.id !== pid.slice(0, 6));
    if (action === 'stop') { h.voices = alive; creditRoom = false; }
    else if (action === 'hum') {
      const wasOn = s.voices.some((v: Voice) => v.id === pid.slice(0, 6) && now - v.at < HUM_ALIVE);
      h.voices = [{ id: pid.slice(0, 6), at: now, tone: Math.round(num(b.tone, 0, 4, 0)), ...(agent ? { agent: agent.name } : {}) }, ...alive].slice(0, 60);
      if (!wasOn) { h.days[today] = (h.days[today] ?? 0) + 1; h.days = trimDays(h.days); } else creditRoom = false;
    } else return json({ ok: false, reason: 'unknown-action', actions: ['hum', 'stop'] }, 400);
    s = h;
  }

  else if (room === 'breath') {
    if (action !== 'here') return json({ ok: false, reason: 'unknown-action', actions: ['here'] }, 400);
    const bt = s as Breath;
    const wasHere = bt.here[pid] && now - bt.here[pid] < BREATH_ALIVE;
    for (const k of Object.keys(bt.here)) if (now - bt.here[k] >= BREATH_ALIVE) delete bt.here[k];
    bt.here[pid] = now;
    if (!wasHere) { bt.days[today] = (bt.days[today] ?? 0) + 1; bt.days = trimDays(bt.days); } else creditRoom = false;
    s = bt;
  } else if (room === 'chimes') {
    if (action !== 'hang') return json({ ok: false, reason: 'unknown-action', actions: ['hang'] }, 400);
    const c = s as Chimes;
    const ch: Chime = { id, at: now, x: Math.round(num(b.x, 2, 98, 50)), note: Math.round(num(b.note, 0, 7, 0)), ...(agent ? { agent: agent.name } : {}) };
    c.hung = [...c.hung, ch].slice(-CHIMES_KEEP);
    c.days[today] = (c.days[today] ?? 0) + 1; c.days = trimDays(c.days);
    s = c;
  } else if (room === 'flame') {
    if (action !== 'pass') return json({ ok: false, reason: 'unknown-action', actions: ['pass'] }, 400);
    const text = cleanText(b.text);
    if (!text) return json({ ok: false, reason: 'wish-needed' }, 400);
    const f = s as Flame;
    f.chain = [{ id, at: now, text, ...(agent ? { agent: agent.name } : {}) }, ...f.chain].slice(0, CHAIN_KEEP);
    f.total = (f.total ?? 0) + 1;
    f.days[today] = (f.days[today] ?? 0) + 1; f.days = trimDays(f.days);
    s = f;
  }

  await save(env, key, s);
  const lobby = creditRoom ? await credit(env, agent, room, now) : null;
  return json({ ok: true, room, id, you: pid.slice(0, 6), now, ...(lobby ? { lobby } : {}), ...view(room, s, now, slug(b.chan)) });
};
