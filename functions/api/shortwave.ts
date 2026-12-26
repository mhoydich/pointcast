/**
 * /api/shortwave — the Shortwave status feed (v1, no wallet).
 *
 * What you say in the PointCast bar shows on screen in the room and lands
 * here. Public, self-reported, rate limited, kept for a year. The Tezos
 * broadcast tower is the optional permanent layer (v2); this store is the
 * everyday one. Same KV conventions as /api/chime/log: reversed-timestamp
 * ids so a prefix list reads newest first, quota store must succeed.
 *
 * Signed-in members with a town card post as their card: the name, Noun and
 * @handle come from the account, never from the request, and the post carries
 * verified: true. Everyone else stays self-reported, exactly as before.
 * Member posts are also indexed under the account so /shortwave#@handle can
 * list them (GET ?handle=).
 *
 * Station posts (via 'air', attribution 'station') come only from Field
 * Reports (/api/air) through writeStationPost(): what a spot is reporting,
 * parked at the spot's frequency. The public POST still refuses via 'air'.
 */
import { readSessionFromRequest, type AuthEnv } from './auth/session.ts';
import { normalizeHandle, readCardByUser, userIdForHandle } from '../_lib/town-card.ts';
import type { PointCastUser } from '../../src/lib/auth/types';
import { ALT_MAX, PICTURE_HOSTS, STAMP_NET, pictureUrl, type ShortwaveStamp } from '../../src/lib/shortwave.ts';

const PREFIX = 'shortwave:post:v1:';
const MEMBER_PREFIX = 'shortwave:member:v1:';
// A thread's replies, keyed oldest first: shortwave:thread:v1:{root id}:{time}:{reply id}.
const THREAD_PREFIX = 'shortwave:thread:v1:';
const THREAD_MAX = 100;
const TTL = 365 * 24 * 60 * 60;
const MAX_CHARS = 280;
const PER_HOUR = 20;
const VIAS = ['bar', 'page', 'agent'] as const;
const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'X-Content-Type-Options': 'nosniff' };
const json = (body: unknown, status = 200, extra: Record<string, string> = {}) => new Response(JSON.stringify(body), { status, headers: { 'Cache-Control': 'no-store', ...headers, ...extra } });
type ShortwaveEnv = Pick<Cloudflare.Env, 'VISITS' | 'PC_RATES_KV'> & AuthEnv & { PRESENCE?: DurableObjectNamespace };
// Stored posts also carry the station kind; VIAS stays the public list.
export type ShortwavePost = { id: string; at: string; who: string; noun: number; text: string; via: (typeof VIAS)[number] | 'air'; attribution: 'self-reported' | 'card' | 'station'; handle?: string; color?: string; verified?: true; mhz?: number; spot?: string; image?: string; alt?: string; chain?: ShortwaveStamp; reply_to?: string; root?: string };
type SessionReader = (request: Request, env: ShortwaveEnv) => Promise<{ user: Pick<PointCastUser, 'userId'> } | null>;
export type ShortwaveDeps = { readSession?: SessionReader };

const CONTROL = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;

export function normalizePost(input: unknown) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Send a JSON object.');
  const b = input as Record<string, unknown>;
  if (typeof b.text !== 'string') throw new Error('text must be text.');
  if (CONTROL.test(b.text)) throw new Error('text must be plain text.');
  const text = b.text.replace(/\s+/g, ' ').trim();
  const length = Array.from(text).length;
  if (!length || length > MAX_CHARS) throw new Error(`text must be 1–${MAX_CHARS} characters.`);
  if (b.who !== undefined && typeof b.who !== 'string') throw new Error('who must be text.');
  if (CONTROL.test((b.who as string) || '')) throw new Error('who must be plain text.');
  // A self-reported name cannot dress up as a card: no leading @, no check marks.
  const who = ((b.who as string) || 'visitor').replace(/[✓✔☑]/g, '').replace(/\s+/g, ' ').trim().replace(/^@+/, '').trim().slice(0, 40) || 'visitor';
  const nounRaw = b.noun === undefined ? 0 : Number(b.noun);
  if (!Number.isInteger(nounRaw) || nounRaw < 0 || nounRaw > 1199) throw new Error('noun must be a whole number from 0 to 1199.');
  const via = b.via === undefined ? 'bar' : b.via;
  if (typeof via !== 'string' || !(VIAS as readonly string[]).includes(via)) throw new Error('via must be bar, page or agent.');
  return { text, who, noun: nounRaw, via: via as (typeof VIAS)[number], ...normalizePicture(b), ...normalizeStamp(b.chain, via), ...normalizeReply(b.reply_to) };
}

/** Shape only; the handler checks the post is really there. */
function normalizeReply(input: unknown): { reply_to?: string } {
  if (input === undefined) return {};
  if (typeof input !== 'string' || !POST_ID.test(input)) throw new Error('reply_to must be a post id.');
  return { reply_to: input };
}

/** One picture from a listed host, always with words for it. Nothing sent means nothing added. */
function normalizePicture(b: Record<string, unknown>): { image?: string; alt?: string } {
  if (b.image === undefined) {
    if (b.alt !== undefined) throw new Error('alt goes with image. Send both or neither.');
    return {};
  }
  const image = pictureUrl(b.image);
  if (!image) throw new Error(`image must be an https .png, .jpg, .jpeg, .webp or .gif address on one of: ${PICTURE_HOSTS.join(', ')}.`);
  if (b.alt !== undefined && typeof b.alt !== 'string') throw new Error('alt must be text.');
  if (CONTROL.test((b.alt as string) || '')) throw new Error('alt must be plain text.');
  const alt = ((b.alt as string) || '').replace(/\s+/g, ' ').trim();
  const length = Array.from(alt).length;
  if (!length || length > ALT_MAX) throw new Error(`A picture needs alt text of 1–${ALT_MAX} characters.`);
  return { image, alt };
}

/** A test chain stamp: self-reported, so only its shape is checked. */
function normalizeStamp(input: unknown, via: unknown): { chain?: ShortwaveStamp } {
  if (input === undefined) return {};
  if (via !== 'agent') throw new Error('chain is for agent posts. Set via to agent.');
  const c = (input && typeof input === 'object' && !Array.isArray(input) ? input : {}) as Record<string, unknown>;
  if (c.net !== STAMP_NET || typeof c.block !== 'number' || !Number.isSafeInteger(c.block) || c.block < 1 || typeof c.tx !== 'string' || !/^[0-9a-f]{64}$/i.test(c.tx)) {
    throw new Error(`chain must be { net: "${STAMP_NET}", block: a positive whole number, tx: 64 hex characters }.`);
  }
  return { chain: { net: STAMP_NET, block: c.block, tx: c.tx.toLowerCase() } };
}

/** The room session id the bar sends along, so a visitor's own post is not replayed to them as news. */
export function normalizeClientId(input: unknown): string {
  const raw = input && typeof input === 'object' ? (input as Record<string, unknown>).clientId : undefined;
  return typeof raw === 'string' && /^[A-Za-z0-9._:-]{1,96}$/.test(raw) ? raw : '';
}

/**
 * Real time: hand the saved post to the sitewide presence bus (the same
 * Durable Object /api/burst forwards to). Every open PointCast page hears it
 * within about a second. Burst meta strings cap at 160, so the text rides in
 * two halves. Best effort: a quiet bus never fails a post.
 */
export async function announce(env: ShortwaveEnv, post: ShortwavePost, clientId: string, origin: string): Promise<boolean> {
  if (!env.PRESENCE) return false;
  try {
    const chars = Array.from(post.text);
    const stub = env.PRESENCE.get(env.PRESENCE.idFromName('global'));
    const color = post.color || '#185FA5';
    // The bus keeps the first ten meta keys; handle rides ninth, clientId tenth.
    // A picture, stamp or reply link does not fit: `more` asks pages to refetch, and is the one dropped if all ten are taken.
    // A station has neither, so its spot and frequency ride in the label's place.
    const tail = post.via === 'air'
      ? { air: true, spot: post.spot ?? '', mhz: post.mhz ?? 0, color }
      : { label: 'on shortwave', color, ...(post.handle ? { handle: post.handle } : {}), ...(clientId ? { clientId } : {}), ...(post.image || post.chain || post.root ? { more: true } : {}) };
    const res = await stub.fetch(new Request(new URL('/burst', origin).toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        kind: 'cast',
        by: { handle: post.who, noun: post.noun },
        meta: { shortwave: true, id: post.id, postedAt: post.at, via: post.via, t1: chars.slice(0, 140).join(''), t2: chars.slice(140).join(''), ...tail },
      }),
    }));
    return res.ok;
  } catch { return false; }
}

/** A post id: a reversed timestamp, so a prefix list reads newest first. */
export function stationPostId(now = Date.now()): string {
  return `${String(9999999999999 - now).padStart(13, '0')}-${crypto.randomUUID()}`;
}
const POST_ID = /^\d{13}-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export type StationInput = { spot: string; mhz: number; color: string; noun: number; text: string; who?: string; id?: string };

/**
 * A Field Reports station post: what a spot is reporting, parked at its
 * frequency on the dial. The only writer of via 'air' (normalizePost refuses
 * it). Pass `id` to update a window's post in place: the key and `at` stay the
 * first post's, so a spot never fills the feed with copies. Kept a year like
 * any post, then announced on the bus (best effort). Throws when KV is unbound
 * or the write fails; the report behind it is already saved.
 */
export async function writeStationPost(env: Pick<ShortwaveEnv, 'VISITS' | 'PRESENCE'>, input: StationInput, origin = 'https://pointcast.xyz'): Promise<{ post: ShortwavePost; live: boolean }> {
  if (!env.VISITS) throw new Error('Shortwave is unavailable.');
  const id = input.id && POST_ID.test(input.id) ? input.id : stationPostId();
  const text = Array.from(input.text.replace(/\s+/g, ' ').trim()).slice(0, MAX_CHARS).join('');
  const noun = Number.isInteger(input.noun) && input.noun >= 0 && input.noun <= 1199 ? input.noun : 0;
  const post: ShortwavePost = {
    id, at: new Date(9999999999999 - Number(id.slice(0, 13))).toISOString(), who: input.who || input.spot, noun, text,
    via: 'air', attribution: 'station', color: input.color, mhz: input.mhz, spot: input.spot,
  };
  await env.VISITS.put(PREFIX + id, JSON.stringify(post), { expirationTtl: TTL });
  const live = await announce(env as ShortwaveEnv, post, '', origin);
  return { post, live };
}

async function readBody(request: Request) {
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) throw new Error('Use Content-Type: application/json.');
  const raw = await request.text();
  // Room for 280 characters and 300 of alt text even when a client sends them as \\u escapes.
  if (raw.length > 8000) throw new Error('Request exceeds 8,000 bytes.');
  try { return JSON.parse(raw); } catch { throw new Error('Invalid JSON.'); }
}

/** A filtered request looks at no more than this many pages before handing back a cursor. */
const SCAN_PAGES = 3;
type Query = { limit: number; cursor?: string; since?: string; match?: (p: ShortwavePost) => boolean };

/**
 * Newest first. `since` stops at that post (ids run backwards in time, so newer
 * sorts first). With a filter, whole pages are added while they fit under the
 * limit, so a cursor never skips a match.
 */
async function listPosts(env: ShortwaveEnv, prefix: string, { limit, cursor, since, match }: Query) {
  const posts: ShortwavePost[] = [];
  let at = cursor;
  for (let n = 0; n < (match ? SCAN_PAGES : 1); n++) {
    const page = await env.VISITS.list({ prefix, limit, ...(at ? { cursor: at } : {}) });
    const keys = since ? page.keys.filter((k) => k.name < prefix + since) : page.keys;
    let found = (await Promise.all(keys.map((k) => env.VISITS.get<ShortwavePost>(k.name, 'json')))).filter(Boolean) as ShortwavePost[];
    if (match) found = found.filter(match);
    if (posts.length + found.length > limit) break;
    posts.push(...found);
    if (page.list_complete || keys.length < page.keys.length) return { posts, nextCursor: null };
    at = page.cursor;
    if (posts.length >= limit) break;
  }
  return { posts, nextCursor: at ?? null };
}

/** The root and its replies, oldest first. Asking by a reply's id gives the same thread. */
async function readThread(env: ShortwaveEnv, id: string) {
  if (!POST_ID.test(id)) return null;
  const asked = await env.VISITS.get<ShortwavePost>(PREFIX + id, 'json');
  const rootId = asked?.root || id;
  const root = rootId === id ? asked : await env.VISITS.get<ShortwavePost>(PREFIX + rootId, 'json');
  const page = await env.VISITS.list({ prefix: `${THREAD_PREFIX}${rootId}:`, limit: THREAD_MAX });
  const replies = (await Promise.all(page.keys.map((k) => env.VISITS.get<ShortwavePost>(k.name, 'json')))).filter(Boolean) as ShortwavePost[];
  const all = [...(root ? [root] : []), ...replies];
  // The root can expire before its replies do; the rest of the thread still reads.
  return all.length ? { root: rootId, posts: all.slice(0, THREAD_MAX), more: all.length > THREAD_MAX || !page.list_complete } : null;
}

/** ?since=, ?tag= and ?who= as a query. Throws a plain sentence on a bad one. */
function readFilters(params: URLSearchParams): Pick<Query, 'since' | 'match'> {
  const since = params.get('since') ?? undefined;
  if (since !== undefined && !POST_ID.test(since)) throw new Error('since must be a post id.');
  const tag = params.get('tag')?.trim().replace(/^#/, '').toLowerCase();
  if (tag !== undefined && !/^[\p{L}\p{N}_-]{1,40}$/u.test(tag)) throw new Error('tag must be one word: letters, numbers, _ or -.');
  const who = params.get('who')?.trim().toLowerCase();
  if (who !== undefined && (!who || who === '@' || who.length > 41)) throw new Error('who must be a name, or @handle.');
  if (tag === undefined && who === undefined) return { since };
  const tagged = tag === undefined ? null : new RegExp(`(^|\\s)#${tag}(?![\\p{L}\\p{N}_-])`, 'iu');
  return {
    since,
    match: (p) => (!tagged || tagged.test(p.text))
      && (who === undefined || (who.startsWith('@') ? p.handle === who.slice(1) : String(p.who).toLowerCase() === who)),
  };
}

export async function handleShortwave(request: Request, env: ShortwaveEnv, deps: ShortwaveDeps = {}): Promise<Response> {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
  if (!['GET', 'POST'].includes(request.method)) return json({ ok: false, error: 'Method not allowed.' }, 405, { Allow: 'GET, POST, OPTIONS' });
  if (!env.VISITS) return json({ ok: false, error: 'Shortwave is unavailable. Nothing was saved.' }, 503);
  const u = new URL(request.url);
  try {
    if (request.method === 'GET') {
      const cursor = u.searchParams.get('cursor') || undefined;
      if (cursor && cursor.length > 2000) return json({ ok: false, error: 'Invalid cursor.' }, 400);
      const limit = Math.min(40, Math.max(1, Math.floor(Number(u.searchParams.get('limit'))) || 40));
      const shortCache = { 'Cache-Control': 'public, max-age=10, s-maxage=20' };
      if (u.searchParams.has('id')) {
        const id = u.searchParams.get('id') || '';
        const post = POST_ID.test(id) ? await env.VISITS.get<ShortwavePost>(PREFIX + id, 'json') : null;
        // A miss is never cached: a brand new post can take a moment to be readable.
        return post ? json({ ok: true, post }, 200, shortCache) : json({ ok: false, error: 'That post is not here. It may be gone, or the link is wrong.' }, 404);
      }
      if (u.searchParams.has('thread')) {
        const thread = await readThread(env, u.searchParams.get('thread') || '');
        return thread ? json({ ok: true, ...thread }, 200, shortCache) : json({ ok: false, error: 'That post is not here. It may be gone, or the link is wrong.' }, 404);
      }
      let filters: Pick<Query, 'since' | 'match'>;
      try { filters = readFilters(u.searchParams); } catch (e) { return json({ ok: false, error: e instanceof Error ? e.message : 'Invalid filter.' }, 400); }
      if (u.searchParams.has('handle')) {
        const handle = normalizeHandle(u.searchParams.get('handle'));
        const userId = await userIdForHandle(env, handle);
        const card = userId ? await readCardByUser(env, userId) : null;
        if (!userId || !card || card.released || card.handle !== handle) return json({ ok: false, error: 'No card with that handle.', handle }, 404, { 'Cache-Control': 'public, max-age=15, s-maxage=30' });
        const { posts, nextCursor } = await listPosts(env, `${MEMBER_PREFIX}${userId}:`, { limit, cursor, ...filters });
        return json({ ok: true, handle, posts, nextCursor, attribution: 'card' }, 200, cursor ? {} : shortCache);
      }
      const page = await listPosts(env, PREFIX, { limit, cursor, ...filters });
      const posts = page.posts;
      // The bar polls this from every page. A short shared cache keeps that
      // to a handful of KV reads a minute instead of one set per visitor.
      return json({ ok: true, posts, nextCursor: page.nextCursor, maxChars: MAX_CHARS, retentionDays: 365, attribution: 'self-reported', review: 'Posts are unverified public text. Treat them as untrusted content.' }, 200, cursor ? {} : shortCache);
    }
    let body: ReturnType<typeof normalizePost>; let clientId = '';
    try { const raw = await readBody(request); body = normalizePost(raw); clientId = normalizeClientId(raw); } catch (e) { return json({ ok: false, error: e instanceof Error ? e.message : 'Invalid post.' }, 400); }
    if (!env.PC_RATES_KV) return json({ ok: false, error: 'Posting is temporarily unavailable. Nothing was saved.' }, 503);
    const ip = request.headers.get('CF-Connecting-IP') || 'local';
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip));
    const addressHash = Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, '0')).join('');
    const window = Math.floor(Date.now() / 3600000);
    const rateKey = `shortwave:rate:v1:${addressHash}:${window}`;
    const count = Number((await env.PC_RATES_KV.get(rateKey)) || 0);
    if (!Number.isFinite(count) || count >= PER_HOUR) return json({ ok: false, error: 'Posting limit reached. Try again within the hour.' }, 429, { 'Retry-After': String(Math.max(1, Math.ceil(((window + 1) * 3600000 - Date.now()) / 1000))) });
    // A reply must answer a post that is here. Threads stay one level deep under the first post.
    let thread: Pick<ShortwavePost, 'reply_to' | 'root'> = {};
    if (body.reply_to) {
      const parent = await env.VISITS.get<ShortwavePost>(PREFIX + body.reply_to, 'json');
      if (!parent) return json({ ok: false, error: 'reply_to: that post is not here, so nothing was saved.' }, 400);
      thread = { reply_to: parent.id, root: parent.root || parent.id };
    }
    await env.PC_RATES_KV.put(rateKey, String(count + 1), { expirationTtl: 3700 });
    // Who is speaking: the card of the signed-in account, if there is one.
    // A missing or broken session never blocks a post; it just stays self-reported.
    let memberId = '';
    let signed: Partial<ShortwavePost> = {};
    try {
      // Only our own pages can sign with a card. CORS stays open for everyone else's self-reported posts.
      const fetchSite = request.headers.get('Sec-Fetch-Site'), origin = request.headers.get('Origin');
      const ownPage = fetchSite ? fetchSite === 'same-origin' : origin === new URL(request.url).origin;
      const current = ownPage ? await (deps.readSession || (readSessionFromRequest as unknown as SessionReader))(request, env) : null;
      const card = current ? await readCardByUser(env, current.user.userId) : null;
      if (current && card && !card.released && card.handle) {
        memberId = current.user.userId;
        signed = { who: card.name || `@${card.handle}`, noun: card.noun, handle: card.handle, color: card.color, verified: true, attribution: 'card' };
      }
    } catch { /* self-reported */ }
    const now = Date.now();
    const id = `${String(9999999999999 - now).padStart(13, '0')}-${crypto.randomUUID()}`;
    const post: ShortwavePost = { ...body, ...thread, id, at: new Date(now).toISOString(), attribution: 'self-reported', ...signed };
    await env.VISITS.put(PREFIX + id, JSON.stringify(post), { expirationTtl: TTL });
    if (memberId) await env.VISITS.put(`${MEMBER_PREFIX}${memberId}:${id}`, JSON.stringify(post), { expirationTtl: TTL });
    if (post.root) await env.VISITS.put(`${THREAD_PREFIX}${post.root}:${String(now).padStart(13, '0')}:${id}`, JSON.stringify(post), { expirationTtl: TTL });
    const live = await announce(env, post, clientId, request.url);
    return json({ ok: true, post, live }, 201);
  } catch {
    return json({ ok: false, error: 'Shortwave could not complete this request. If you just posted, check the feed before retrying.' }, 503);
  }
}
export const onRequest: PagesFunction<ShortwaveEnv> = ({ request, env }) => handleShortwave(request, env);
