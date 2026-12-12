/**
 * Nouns Money Season One — the hands ledger.
 *
 * 100 paper notes (NM27-000001..000100). Each note's back carries a QR to
 * /n/<serial>. Scanning it and tapping "i've got it" appends a HAND to that
 * note's TRIP. The metric is hands per note, not holders.
 *
 * Storage: one KV namespace, env.NM_LEDGER.
 *   note:<serial>        { serial, hands: Hand[] }               source of truth
 *   passport:<pid>       Passport (secret stored only as a sha256 hash)
 *   contact:<pid>        { value, kind, t } — "text me when my note moves";
 *                        stored only, never returned by any endpoint, nothing
 *                        is sent in Phase 1
 *   meta:passport-seq    last passport_index handed out
 *
 * Unbound NM_LEDGER → every read answers a zero state with degraded:true and
 * every write answers 503, the way /api/visit degrades.
 *
 * Chain bridge: the web ledger is the source of truth for hands. Each hand
 * carries the claimant's own tz (if they gave one) or the passport_index; the
 * signing desk (separate workspace, holds all keys) maps index → custodial
 * address from its own seed, mirrors the hand on chain, and reports back via
 * POST /api/nm/mirrored with the op hash. No keys ever touch this site.
 *
 * KV has no transactions. Two claims on the same note in the same second can
 * race (last write wins); the per-note cooldown keeps that window small and the
 * passport counter is re-checked against existing passports. Good enough for
 * 100 paper notes at happy hour; move to a Durable Object if it ever is not.
 *
 * Pure rules (canAppendHand, passesGiven, ledgerView …) are exported for
 * tests/nouns-money-season-one.test.mjs.
 *
 * TODO(phase-2 photos): Hand.photo — an optional R2 key for a picture taken
 *   at the hand-off, moderated before it shows on the trip.
 * TODO(phase-2 pairing): Hand.pairedWith — the giver confirming the pass from
 *   their own phone (two-sided hand-off), which would let the trip mark
 *   "witnessed" hands.
 */
import { rateLimit, rateLimitResponse } from '../_rate-limit.ts';

export interface NmEnv {
  NM_LEDGER?: KVNamespace;
  PC_RATES_KV?: KVNamespace;
  NM_DESK_SECRET?: string;
}

export const VENUES = [
  { id: 'courts', label: 'the pickleball courts' },
  { id: 'brewing', label: 'el segundo brewing' },
  { id: 'main-street', label: 'main street' },
  { id: 'beach', label: 'the beach' },
  { id: 'night-out', label: 'a night out' },
  { id: 'somewhere-else', label: 'somewhere else' },
  { id: 'elsewhere', label: 'hand to hand' }, // no venue tapped
] as const;
export type VenueId = (typeof VENUES)[number]['id'];
const VENUE_IDS = new Set<string>(VENUES.map((v) => v.id));

export const NOTE_COUNT = 100;
export const LIMITS = {
  claimPerIpPerHour: 30,
  claimPerPassportPer10Min: 8,
  newPassportPerIpPerHour: 6,
  noteCooldownSec: 45, // a note can't change hands twice inside this window
  quietDays: 7,
};
export const COOKIE = 'nm_passport';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 730;

export interface Mirror { op: string; t: number }
export interface Hand {
  n: number; // hand number, 1-based
  pid: string; // passport id (public, random, unguessable enough to not matter)
  pidx: number; // passport_index — the desk maps this to a custodial address
  name: string | null;
  venue: VenueId;
  t: number; // ms
  tz: string | null; // claimant's own address, if given
  mirrored?: Mirror | null;
  // TODO(phase-2 photos): photo?: string
  // TODO(phase-2 pairing): pairedWith?: string
}
export interface NoteRecord { serial: string; hands: Hand[] }
export interface Passport {
  pid: string;
  secretHash: string;
  idx: number;
  name: string | null;
  tz: string | null;
  created: number;
  held: string[]; // serials this passport has ever held
}

// ── validation ────────────────────────────────────────────────────────────

export function normalizeSerial(input: unknown): string | null {
  const s = String(input ?? '').trim().replace(/^NM27-/i, '');
  if (!/^\d{1,6}$/.test(s)) return null;
  const n = parseInt(s, 10);
  if (n < 1 || n > NOTE_COUNT) return null;
  return String(n).padStart(6, '0');
}

export function cleanName(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const s = input
    .normalize('NFKC')
    .replace(/[\u0000-\u001f\u007f<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 24);
  return s || null;
}

export function cleanVenue(input: unknown): VenueId {
  const s = String(input ?? '');
  return (VENUE_IDS.has(s) ? s : 'elsewhere') as VenueId;
}

const B58 = '[1-9A-HJ-NP-Za-km-z]';
const TZ_RE = new RegExp(`^tz[123]${B58}{33}$`);
const TEZ_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,48}[a-z0-9])?\.)+tez$/;
export function cleanTz(input: unknown): string | null | false {
  if (input == null || input === '') return null;
  const s = String(input).trim();
  if (TZ_RE.test(s)) return s;
  const lower = s.toLowerCase();
  if (TEZ_RE.test(lower)) return lower;
  return false; // given but invalid
}

export function cleanContact(input: unknown): { value: string; kind: 'email' | 'phone' } | null | false {
  if (input == null || input === '') return null;
  const s = String(input).trim().slice(0, 120);
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return { value: s.toLowerCase(), kind: 'email' };
  const digits = s.replace(/[\s().-]/g, '');
  if (/^\+?\d{7,15}$/.test(digits)) return { value: digits, kind: 'phone' };
  return false;
}

export const OP_RE = new RegExp(`^o${B58}{50}$`);

// ── pure rules ────────────────────────────────────────────────────────────

export type ClaimDecision =
  | { ok: true; append: true }
  | { ok: true; append: false; reason: 'already-yours' }
  | { ok: false; reason: 'cooldown'; retryAfter: number };

/** A claim appends a hand only if the claimant isn't the current holder. */
export function canAppendHand(note: NoteRecord, pid: string, now: number): ClaimDecision {
  const last = note.hands[note.hands.length - 1];
  if (!last) return { ok: true, append: true };
  if (last.pid === pid) return { ok: true, append: false, reason: 'already-yours' };
  const since = (now - last.t) / 1000;
  if (since < LIMITS.noteCooldownSec) {
    return { ok: false, reason: 'cooldown', retryAfter: Math.ceil(LIMITS.noteCooldownSec - since) };
  }
  return { ok: true, append: true };
}

export function appendHand(note: NoteRecord, p: Passport, venue: VenueId, now: number): Hand {
  const hand: Hand = {
    n: note.hands.length + 1,
    pid: p.pid,
    pidx: p.idx,
    name: p.name,
    venue,
    t: now,
    tz: p.tz,
    mirrored: null,
  };
  note.hands.push(hand);
  return hand;
}

/** Times a note this passport held was later claimed by someone else. */
export function passesGiven(notes: NoteRecord[], pid: string): number {
  let count = 0;
  for (const note of notes) {
    for (let i = 0; i < note.hands.length - 1; i += 1) {
      if (note.hands[i].pid === pid && note.hands[i + 1].pid !== pid) count += 1;
    }
  }
  return count;
}

/** Public shape of a hand: never the pid (it's the passport's lookup key). */
export function handView(h: Hand) {
  return {
    hand: h.n,
    name: h.name,
    venue: h.venue,
    t: new Date(h.t).toISOString(),
    onTezos: h.mirrored ? { op: h.mirrored.op, url: `https://tzkt.io/${h.mirrored.op}` } : null,
  };
}

export function tripView(note: NoteRecord) {
  return {
    serial: note.serial,
    code: `NM27-${note.serial}`,
    hands: note.hands.length,
    trip: note.hands.map(handView),
  };
}

export function allSerials(): string[] {
  return Array.from({ length: NOTE_COUNT }, (_, i) => String(i + 1).padStart(6, '0'));
}

export function ledgerView(notes: NoteRecord[], now: number) {
  const quietMs = LIMITS.quietDays * 86400000;
  const byVenue = new Map<string, number>();
  const givers = new Map<string, { name: string | null; passes: number; latest: number }>();
  const grid = notes.map((note) => {
    const last = note.hands[note.hands.length - 1];
    note.hands.forEach((h, i) => {
      if (i > 0) byVenue.set(h.venue, (byVenue.get(h.venue) ?? 0) + 1);
      if (i < note.hands.length - 1 && note.hands[i + 1].pid !== h.pid) {
        const g = givers.get(h.pid) ?? { name: null, passes: 0, latest: 0 };
        g.passes += 1;
        if (h.t >= g.latest) { g.latest = h.t; g.name = h.name ?? g.name; }
        givers.set(h.pid, g);
      }
    });
    return {
      serial: note.serial,
      code: `NM27-${note.serial}`,
      hands: note.hands.length,
      lastVenue: last?.venue ?? null,
      lastMoved: last ? new Date(last.t).toISOString() : null,
      quiet: last ? now - last.t > quietMs : false,
    };
  });
  const moving = grid.filter((n) => n.hands > 0);
  return {
    season: 'one',
    notes: grid,
    totals: {
      notes: NOTE_COUNT,
      inPlay: moving.length,
      hands: grid.reduce((s, n) => s + n.hands, 0),
      passes: grid.reduce((s, n) => s + Math.max(0, n.hands - 1), 0),
    },
    top: {
      longestTrip: [...moving].sort((a, b) => b.hands - a.hands || a.serial.localeCompare(b.serial)).slice(0, 5)
        .map((n) => ({ serial: n.serial, hands: n.hands })),
      mostPassedVenue: [...byVenue.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)
        .map(([venue, passes]) => ({ venue, passes })),
      mostPassesGiven: [...givers.values()].sort((a, b) => b.passes - a.passes).slice(0, 5)
        .map((g) => ({ name: g.name ?? 'someone', passes: g.passes })),
      quietNotes: moving.filter((n) => n.quiet).map((n) => ({ serial: n.serial, lastMoved: n.lastMoved })),
    },
    generated: new Date(now).toISOString(),
  };
}

// ── crypto + cookies ──────────────────────────────────────────────────────

function randomId(bytes: number): string {
  const a = new Uint8Array(bytes);
  crypto.getRandomValues(a);
  return Array.from(a, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256Hex(s: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function parseToken(raw: string | null | undefined): { pid: string; secret: string } | null {
  const m = /^(p_[0-9a-f]{16})\.([0-9a-f]{48})$/.exec(String(raw ?? '').trim());
  return m ? { pid: m[1], secret: m[2] } : null;
}

export function readCookieToken(request: Request): string | null {
  const header = request.headers.get('Cookie') ?? '';
  for (const part of header.split(';')) {
    const [k, ...v] = part.trim().split('=');
    if (k === COOKIE) return decodeURIComponent(v.join('='));
  }
  return null;
}

export function passportCookie(token: string): string {
  return `${COOKIE}=${encodeURIComponent(token)}; Path=/; Max-Age=${COOKIE_MAX_AGE}; HttpOnly; Secure; SameSite=Lax`;
}

// ── store ─────────────────────────────────────────────────────────────────

export async function readNote(kv: KVNamespace, serial: string): Promise<NoteRecord> {
  const rec = (await kv.get(`note:${serial}`, 'json')) as NoteRecord | null;
  return rec && Array.isArray(rec.hands) ? rec : { serial, hands: [] };
}

export async function readNotes(kv: KVNamespace, serials: string[]): Promise<NoteRecord[]> {
  return Promise.all(serials.map((s) => readNote(kv, s)));
}

async function writeNote(kv: KVNamespace, note: NoteRecord) {
  await kv.put(`note:${note.serial}`, JSON.stringify(note));
}

async function writePassport(kv: KVNamespace, p: Passport) {
  await kv.put(`passport:${p.pid}`, JSON.stringify(p));
}

export async function passportFromToken(kv: KVNamespace, token: string | null): Promise<Passport | null> {
  const parsed = parseToken(token);
  if (!parsed) return null;
  const p = (await kv.get(`passport:${parsed.pid}`, 'json')) as Passport | null;
  if (!p) return null;
  return timingSafeEqual(p.secretHash, await sha256Hex(parsed.secret)) ? p : null;
}

async function nextPassportIndex(kv: KVNamespace): Promise<number> {
  const cur = parseInt((await kv.get('meta:passport-seq')) ?? '0', 10) || 0;
  const next = cur + 1;
  await kv.put('meta:passport-seq', String(next));
  return next;
}

export async function createPassport(kv: KVNamespace, now: number): Promise<{ passport: Passport; token: string }> {
  const pid = `p_${randomId(8)}`;
  const secret = randomId(24);
  const passport: Passport = {
    pid,
    secretHash: await sha256Hex(secret),
    idx: await nextPassportIndex(kv),
    name: null,
    tz: null,
    created: now,
    held: [],
  };
  await writePassport(kv, passport);
  return { passport, token: `${pid}.${secret}` };
}

// ── HTTP ──────────────────────────────────────────────────────────────────

export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers },
  });

export function restoreUrl(origin: string, token: string): string {
  // Fragment, not query: the secret never reaches a server log or a Referer.
  return `${origin}/nouns-money/season-one/passport#restore=${token}`;
}

export async function handleClaim(request: Request, env: NmEnv, now = Date.now()): Promise<Response> {
  const kv = env.NM_LEDGER;
  if (!kv) return json({ ok: false, readOnly: true, error: 'the ledger is not open yet' }, 503);

  let body: Record<string, unknown> = {};
  try { body = (await request.json()) as Record<string, unknown>; } catch { /* empty body is fine */ }

  const serial = normalizeSerial(body.serial);
  if (!serial) return json({ ok: false, error: 'no such note' }, 400);
  const tz = cleanTz(body.tz);
  if (tz === false) return json({ ok: false, error: 'that tezos address does not look right' }, 400);
  const contact = cleanContact(body.contact);
  if (contact === false) return json({ ok: false, error: 'that phone or email does not look right' }, 400);

  const ipLimit = await rateLimit(request, env, { bucket: 'nm:claim:ip', windowSec: 3600, maxRequests: LIMITS.claimPerIpPerHour });
  if (!ipLimit.allowed) return rateLimitResponse(ipLimit, 'slow down — try again in a bit');

  let passport = await passportFromToken(kv, readCookieToken(request));
  let newToken: string | null = null;
  if (!passport) {
    const newLimit = await rateLimit(request, env, { bucket: 'nm:passport:new', windowSec: 3600, maxRequests: LIMITS.newPassportPerIpPerHour });
    if (!newLimit.allowed) return rateLimitResponse(newLimit, 'too many new passports from here — try again later');
    const created = await createPassport(kv, now);
    passport = created.passport;
    newToken = created.token;
  }

  const ppLimit = await rateLimit(request, env, { bucket: 'nm:claim:pp', windowSec: 600, maxRequests: LIMITS.claimPerPassportPer10Min, clientId: passport.pid });
  if (!ppLimit.allowed) return rateLimitResponse(ppLimit, 'slow down — try again in a bit');

  // Optional fields update the passport (latest wins).
  const name = cleanName(body.name);
  if (name) passport.name = name;
  if (tz) passport.tz = tz;
  if (contact) await kv.put(`contact:${passport.pid}`, JSON.stringify({ ...contact, t: now }));

  const origin = new URL(request.url).origin;
  const headers: Record<string, string> = {};
  // A brand-new passport keeps its cookie and link even if this claim waits.
  if (newToken) headers['Set-Cookie'] = passportCookie(newToken);
  const restore = newToken ? restoreUrl(origin, newToken) : undefined;

  const note = await readNote(kv, serial);
  const decision = canAppendHand(note, passport.pid, now);
  if (!decision.ok) {
    await writePassport(kv, passport);
    return json(
      { ok: false, error: 'this note just moved — give it a moment', retryAfter: decision.retryAfter, restoreUrl: restore },
      429,
      { ...headers, 'Retry-After': String(decision.retryAfter) },
    );
  }

  let hand: Hand | null = null;
  if (decision.append) {
    hand = appendHand(note, passport, cleanVenue(body.venue), now);
    await writeNote(kv, note);
    if (!passport.held.includes(serial)) passport.held.push(serial);
  }
  await writePassport(kv, passport);

  return json({
    ok: true,
    appended: decision.append,
    reason: decision.append ? undefined : decision.reason,
    hand: hand ? handView(hand) : null,
    note: tripView(note),
    passport: { name: passport.name, index: passport.idx, hasTz: Boolean(passport.tz) },
    // Shown once: the only way back into this passport on another phone.
    restoreUrl: restore,
  }, 200, headers);
}

export async function handleNote(env: NmEnv, serialRaw: string): Promise<Response> {
  const serial = normalizeSerial(serialRaw);
  if (!serial) return json({ ok: false, error: 'no such note' }, 404);
  if (!env.NM_LEDGER) return json({ ok: true, degraded: true, ...tripView({ serial, hands: [] }) });
  return json({ ok: true, ...tripView(await readNote(env.NM_LEDGER, serial)) }, 200, { 'Cache-Control': 'public, max-age=5' });
}

export async function passportPayload(kv: KVNamespace, p: Passport) {
  const notes = await readNotes(kv, p.held);
  const stamps: Array<{ serial: string; hand: number; venue: VenueId; t: string }> = [];
  const holding: string[] = [];
  const passedOn: string[] = [];
  for (const note of notes) {
    note.hands.forEach((h) => {
      if (h.pid === p.pid) stamps.push({ serial: note.serial, hand: h.n, venue: h.venue, t: new Date(h.t).toISOString() });
    });
    const last = note.hands[note.hands.length - 1];
    if (last?.pid === p.pid) holding.push(note.serial);
    else passedOn.push(note.serial);
  }
  stamps.sort((a, b) => a.t.localeCompare(b.t));
  return {
    name: p.name,
    index: p.idx,
    tz: p.tz,
    since: new Date(p.created).toISOString(),
    stamps,
    held: p.held,
    holding,
    passedOn,
    passesGiven: passesGiven(notes, p.pid),
  };
}

export async function handlePassport(request: Request, env: NmEnv): Promise<Response> {
  if (!env.NM_LEDGER) return json({ ok: true, degraded: true, passport: null });
  const p = await passportFromToken(env.NM_LEDGER, readCookieToken(request));
  if (!p) return json({ ok: true, passport: null });
  return json({ ok: true, passport: await passportPayload(env.NM_LEDGER, p) });
}

export async function handleRestore(request: Request, env: NmEnv): Promise<Response> {
  if (!env.NM_LEDGER) return json({ ok: false, readOnly: true, error: 'the ledger is not open yet' }, 503);
  const limit = await rateLimit(request, env, { bucket: 'nm:restore:ip', windowSec: 600, maxRequests: 10 });
  if (!limit.allowed) return rateLimitResponse(limit);
  let body: Record<string, unknown> = {};
  try { body = (await request.json()) as Record<string, unknown>; } catch { /* ignore */ }
  const token = String(body.token ?? '');
  const p = await passportFromToken(env.NM_LEDGER, token);
  if (!p) return json({ ok: false, error: 'that passport link did not work' }, 404);
  return json({ ok: true, passport: await passportPayload(env.NM_LEDGER, p) }, 200, { 'Set-Cookie': passportCookie(token) });
}

export async function handleLedger(env: NmEnv, now = Date.now()): Promise<Response> {
  const serials = allSerials();
  const notes = env.NM_LEDGER ? await readNotes(env.NM_LEDGER, serials) : serials.map((serial) => ({ serial, hands: [] }));
  return json({ ok: true, degraded: !env.NM_LEDGER || undefined, ...ledgerView(notes, now) }, 200, {
    'Cache-Control': 'public, max-age=30',
    'Access-Control-Allow-Origin': '*',
  });
}

export function pendingView(notes: NoteRecord[]) {
  const pending: Array<{ serial: string; hand: number; passport_index: number | null; tz: string | null; t: string }> = [];
  for (const note of notes) {
    for (const h of note.hands) {
      if (h.mirrored) continue;
      pending.push({ serial: note.serial, hand: h.n, passport_index: h.tz ? null : h.pidx, tz: h.tz, t: new Date(h.t).toISOString() });
    }
  }
  return pending;
}

export async function handlePending(env: NmEnv): Promise<Response> {
  const notes = env.NM_LEDGER ? await readNotes(env.NM_LEDGER, allSerials()) : [];
  // Order matters to the desk: mirror hands in the order they happened per note.
  return json({ ok: true, degraded: !env.NM_LEDGER || undefined, pending: pendingView(notes) });
}

export async function handleMirrored(request: Request, env: NmEnv, now = Date.now()): Promise<Response> {
  const secret = env.NM_DESK_SECRET;
  const given = request.headers.get('X-NM-Desk-Secret') ?? '';
  if (!secret || !timingSafeEqual(await sha256Hex(given), await sha256Hex(secret))) {
    return json({ ok: false, error: 'not authorized' }, 401);
  }
  if (!env.NM_LEDGER) return json({ ok: false, readOnly: true, error: 'the ledger is not open yet' }, 503);
  let body: { items?: Array<{ serial?: unknown; hand?: unknown; op?: unknown }> } = {};
  try { body = await request.json(); } catch { /* ignore */ }
  const items = Array.isArray(body.items) ? body.items.slice(0, 200) : [];
  const bySerial = new Map<string, Array<{ hand: number; op: string }>>();
  const rejected: unknown[] = [];
  for (const it of items) {
    const serial = normalizeSerial(it.serial);
    const hand = Number(it.hand);
    const op = String(it.op ?? '');
    if (!serial || !Number.isInteger(hand) || hand < 1 || !OP_RE.test(op)) { rejected.push(it); continue; }
    bySerial.set(serial, [...(bySerial.get(serial) ?? []), { hand, op }]);
  }
  let marked = 0;
  for (const [serial, marks] of bySerial) {
    const note = await readNote(env.NM_LEDGER, serial);
    let changed = false;
    for (const m of marks) {
      const h = note.hands[m.hand - 1];
      if (!h) { rejected.push({ serial, hand: m.hand, op: m.op }); continue; }
      h.mirrored = { op: m.op, t: now };
      changed = true;
      marked += 1;
    }
    if (changed) await writeNote(env.NM_LEDGER, note);
  }
  return json({ ok: true, marked, rejected });
}
