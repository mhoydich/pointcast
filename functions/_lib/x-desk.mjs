/**
 * The X desk: sends approved replies for one account through X's official API v2.
 * See docs/x-desk.md. Nothing here logs, and no response carries a token or secret.
 */
import { fingerprint, hasLink, mentions, nearlySame, weightedLength, MAX_WEIGHTED } from './x-desk-text.mjs';
import * as store from './x-desk-store.mjs';

export const ACCOUNT = 'officenoun';
export const MAX_PER_RUN = 1;
export const MIN_GAP_MS = 45_000;
export const MAX_PER_DAY = 400;
/** Hard stop on the estimated X bill in any 24 hours. */
export const MAX_SPEND_USD_PER_DAY = 7.50;
/** docs.x.com pricing, 2026-12-23. The media upload itself has no listed price. */
export const PRICE_USD = { reply: 0.010, replyWithLink: 0.200, altText: 0.005, userRead: 0.010 };
export const REPEAT_WINDOW_MS = 7 * 86_400_000;
export const STATE_TTL_MS = 10 * 60_000;
/** Longer than every timeout in one run added together. */
const RUN_LOCK_MS = 4 * 60_000;
const IDLE_GAP_MS = 20_000;
const COOL_OFF_MS = 60 * 60_000;
/** Longer than the token request's own timeout. */
const TOKEN_LOCK_MS = 30_000;
export const RETRY_AFTER_MS = 15 * 60_000;
/** Nothing is sent if the inbox hasn't been read for this long: somebody may have asked us to stop. */
export const MAX_DEAF_MS = 6 * 60 * 60_000;
const MAX_TRIES = 3;
export const MAX_PICTURE_BYTES = 5 * 1024 * 1024;
const MAX_FILE_BYTES = 1024 * 1024;

export const QUEUE_URL = 'https://raw.githubusercontent.com/mhoydich/officenoun/main/data/replies.json';
export const STOP_URL = 'https://raw.githubusercontent.com/mhoydich/officenoun/main/data/replies-stop.json';
export const PICTURE_HOSTS = ['live.officenoun.pages.dev', 'officenoun.xyz'];
export const ORIGIN = 'https://pointcast.xyz';
export const REDIRECT_URI = `${ORIGIN}/api/x-desk/callback`;
// What X's console lists for this app. The docs also call the media scope `media`.
export const SCOPES = 'tweet.read tweet.write users.read media.write offline.access';
export const COOKIE = '__Host-pc_x_desk';
const TOKEN_URL = 'https://api.x.com/2/oauth2/token';

/**
 * The app's OAuth 2.0 client id. It is public: everybody who opens the connect link sees it.
 * The app is a "Native app" in X's console, a public client, so there is no client secret
 * to hold, paste or lose. PKCE does that job.
 */
export const CLIENT_ID = 'RWllWFd3alJYejE1dDdENURkYWc6MTpjaQ';

/**
 * What the stored sign-in is locked with. X_DESK_TOKEN_KEY if somebody sets one, otherwise the
 * key this site already keeps for locking Spotify tokens. Neither is used as it is: see tokenKey.
 */
const lockSecret = (env) => [env.X_DESK_TOKEN_KEY, env.SPOTIFY_TOKEN_ENCRYPTION_KEY]
  .map((value) => String(value ?? '').trim()).find((value) => value.length >= 32) ?? '';
export const configured = (env) => Boolean(lockSecret(env) && env.AUTH_DB);
export const NOT_SET_UP = 'The X desk is not set up yet: it needs the AUTH_DB database and a key to lock the sign-in with (X_DESK_TOKEN_KEY or SPOTIFY_TOKEN_ENCRYPTION_KEY).';
export const switchedOff = (env) => Boolean(String(env.X_DESK_OFF ?? '').trim());

// ---------- encryption ----------

export const utf8 = (value) => new TextEncoder().encode(value);
export const base64url = (bytes) => btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(''))
  .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/u, '');
export const unbase64url = (value) => Uint8Array.from(atob(value.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));

async function tokenKey(env) {
  const base = await crypto.subtle.importKey('raw', utf8(lockSecret(env)), 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'HKDF', hash: 'SHA-256', salt: utf8('pointcast:x-desk'), info: utf8('x-tokens:v1') },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

export async function seal(env, value) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: utf8('x-desk-tokens') },
    await tokenKey(env), utf8(JSON.stringify(value)));
  return `${base64url(iv)}.${base64url(new Uint8Array(data))}`;
}

export async function unseal(env, sealed) {
  try {
    const [iv, data] = sealed.split('.');
    const plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: unbase64url(iv), additionalData: utf8('x-desk-tokens') },
      await tokenKey(env), unbase64url(data));
    return JSON.parse(new TextDecoder().decode(plain));
  } catch { return null; }
}

export async function sameString(a, b) {
  const [x, y] = await Promise.all([a, b].map(async (v) => new Uint8Array(await crypto.subtle.digest('SHA-256', utf8(v)))));
  let difference = 0;
  for (let i = 0; i < x.length; i += 1) difference |= x[i] ^ y[i];
  return difference === 0;
}

// ---------- outside world ----------

// Workers fetch has no redirect:'error'; 'manual' hands back the 3xx, which is never ok.
export const call = (io, url, init = {}, ms = 10_000) =>
  io.fetch(url, { ...init, redirect: 'manual', signal: AbortSignal.timeout(ms) });

async function readCapped(response, cap) {
  if (Number(response.headers.get('content-length') ?? 0) > cap) throw new Error('too-big');
  const reader = response.body?.getReader();
  const chunks = [];
  let size = 0;
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > cap) { await reader.cancel(); throw new Error('too-big'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) { bytes.set(chunk, at); at += chunk.byteLength; }
  return bytes;
}

/** A public repo file. null when it does not exist; throws when we cannot tell. */
export async function repoFile(io, url) {
  const response = await call(io, url, { headers: { Accept: 'application/json' } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('repo-unavailable');
  return JSON.parse(new TextDecoder().decode(await readCapped(response, MAX_FILE_BYTES)));
}

export async function readQueue(io) {
  const file = await repoFile(io, QUEUE_URL);
  if (file === null) return { paused: false, items: [] };
  const items = Array.isArray(file) ? file : file?.items;
  if (!Array.isArray(items)) throw new Error('queue-shape');
  // Anything but a plain false (or nothing) pauses.
  return { paused: !Array.isArray(file) && (file.paused ?? false) !== false, items: items.slice(0, 2000) };
}

export async function readStopList(io) {
  const file = await repoFile(io, STOP_URL);
  if (file === null) return new Set();
  const list = Array.isArray(file) ? file : file?.handles;
  if (!Array.isArray(list) || list.some((h) => typeof h !== 'string')) throw new Error('stop-shape');
  return new Set(list.map((h) => h.trim().replace(/^@/u, '').toLowerCase()));
}

/** Everybody who asked us to stop: the ones a desk wrote in the repo, and the ones the inbox heard itself. */
async function stopList(env, io) {
  const heard = await store.list(env.AUTH_DB, 'stop:', '', io.now());
  return new Set([...await readStopList(io), ...heard.map((row) => row.k.slice(5))]);
}

export function pictureUrl(value) {
  if (typeof value !== 'string' || value.length > 500) return null;
  let url;
  try { url = new URL(value); } catch { return null; }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
  if (!PICTURE_HOSTS.includes(url.hostname)) return null;
  return /\.(png|jpe?g|gif)$/iu.test(url.pathname) ? url : null;
}

const MAGIC = { 'image/png': [0x89, 0x50, 0x4e, 0x47], 'image/jpeg': [0xff, 0xd8, 0xff], 'image/gif': [0x47, 0x49, 0x46, 0x38] };

async function fetchPicture(io, url) {
  const response = await call(io, url.href, {}, 20_000);
  if (response.status !== 200) throw new Error('picture-unavailable');
  const type = (response.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (!Object.hasOwn(MAGIC, type)) throw new Error('picture-type');
  const bytes = await readCapped(response, MAX_PICTURE_BYTES - 1);
  if (!MAGIC[type].every((byte, i) => bytes[i] === byte)) throw new Error('picture-type');
  return { bytes, type };
}

async function uploadPicture(env, io, access, item) {
  const { bytes, type } = await fetchPicture(io, item.picture);
  const form = new FormData();
  form.set('media', new Blob([bytes], { type }), `picture.${type.slice(6)}`);
  form.set('media_category', type === 'image/gif' ? 'tweet_gif' : 'tweet_image');
  const auth = { Authorization: `Bearer ${access}` };
  const uploaded = await call(io, 'https://api.x.com/2/media/upload', { method: 'POST', headers: auth, body: form }, 30_000);
  const id = uploaded.ok ? (await uploaded.json().catch(() => null))?.data?.id : null;
  if (typeof id !== 'string' || !/^\d{1,19}$/u.test(id)) throw new Error('picture-upload');
  await charge(env, io, PRICE_USD.altText);
  const described = await call(io, 'https://api.x.com/2/media/metadata', {
    method: 'POST', headers: { ...auth, 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, metadata: { alt_text: { text: item.alt } } }),
  });
  if (!described.ok) throw new Error('picture-alt');
  return id;
}

// ---------- tokens ----------

export async function tokenRequest(io, params) {
  // A public client says who it is in the body and sends no Authorization header.
  const response = await call(io, TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ ...params, client_id: CLIENT_ID }).toString(),
  }, 15_000);
  const body = await response.json().catch(() => null);
  if (!response.ok || typeof body?.access_token !== 'string' || !body.access_token) {
    return { ok: false, status: response.status, error: body?.error };
  }
  return {
    ok: true,
    access: body.access_token,
    refresh: typeof body.refresh_token === 'string' ? body.refresh_token : null,
    expiresAt: io.now() + (Number(body.expires_in) > 0 ? Number(body.expires_in) : 7200) * 1000,
  };
}

async function storedTokens(env, io) {
  const sealed = await store.read(env.AUTH_DB, 'tokens', io.now());
  const tokens = sealed ? await unseal(env, sealed) : null;
  return tokens ? { sealed, tokens } : null;
}

export async function isConnected(env, io) { return Boolean(await storedTokens(env, io)); }

const stillGood = (found, io) => found.tokens.expiresAt - io.now() > 5 * 60_000;

/**
 * An access token that is good now. A rotated refresh token is saved before the new access token is used.
 * The sender and the inbox can both be here at once, and a refresh token works once, so one of them
 * refreshes and the other comes back later.
 */
export async function accessToken(env, io) {
  const found = await storedTokens(env, io);
  if (!found) return null;
  if (stillGood(found, io)) return found.tokens.access;
  if (!await store.acquire(env.AUTH_DB, 'token-gate', io.now(), TOKEN_LOCK_MS)) return null;
  try { return await refreshed(env, io); } finally { await store.remove(env.AUTH_DB, 'token-gate'); }
}

async function refreshed(env, io) {
  const found = await storedTokens(env, io);
  if (!found) return null;
  if (stillGood(found, io)) return found.tokens.access;
  const { sealed, tokens } = found;
  const next = await tokenRequest(io, { grant_type: 'refresh_token', refresh_token: tokens.refresh });
  if (!next.ok) {
    // The grant is dead: forget it so status says "not connected".
    if (next.error === 'invalid_grant' || next.error === 'invalid_request') {
      if (await store.swap(env.AUTH_DB, 'tokens', sealed, 'dead')) await store.remove(env.AUTH_DB, 'tokens');
    }
    return null;
  }
  const saved = await seal(env, { access: next.access, refresh: next.refresh ?? tokens.refresh, expiresAt: next.expiresAt });
  // Somebody pressed connect meanwhile: leave theirs alone and wait for the next run.
  return await store.swap(env.AUTH_DB, 'tokens', sealed, saved) ? next.access : null;
}

// ---------- spend ----------

// Kept in millionths of a dollar so sums are exact. Each charge ages out after 24 hours.
const micro = (usd) => Math.round(usd * 1e6);

export async function charge(env, io, usd) {
  await store.write(env.AUTH_DB, `spend:${crypto.randomUUID()}`, String(micro(usd)), io.now() + 86_400_000);
}

export async function spentUsd(env, io) {
  return await store.total(env.AUTH_DB, 'spend:', io.now()) / 1e6;
}

const costOf = (item) => (item.link ? PRICE_USD.replyWithLink : PRICE_USD.reply) + (item.picture ? PRICE_USD.altText : 0);

// ---------- queue rules ----------

export function parseItem(raw) {
  const id = raw?.id;
  if (typeof id !== 'string' || !/^[a-zA-Z0-9._:-]{1,80}$/u.test(id)) return null;
  const bad = (why) => ({ id, why });
  // "after": the id of another answer of ours. This one goes under it, once it's been sent, so one answer can run to a few posts.
  const after = raw.after ?? null;
  if (after !== null && (typeof after !== 'string' || !/^[a-zA-Z0-9._:-]{1,80}$/u.test(after) || after === id || raw.to != null)) return bad('bad_after');
  if (after === null && (typeof raw.to !== 'string' || !/^\d{1,19}$/u.test(raw.to))) return bad('bad_to');
  const who = typeof raw.who === 'string' ? raw.who.replace(/^@/u, '') : '';
  if (!/^[a-zA-Z0-9_]{1,15}$/u.test(who)) return bad('bad_who');
  if (typeof raw.text !== 'string' || !raw.text.trim() || raw.text.length > 2000) return bad('bad_text');
  if (weightedLength(raw.text) > MAX_WEIGHTED) return bad('too_long');
  if (mentions(raw.text).length > 1) return bad('too_many_mentions');
  const link = hasLink(raw.text);
  if (link && raw.allow_link !== true) return bad('link');
  let notBefore = 0;
  if (raw.not_before != null) {
    notBefore = typeof raw.not_before === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:\d\d)$/u.test(raw.not_before)
      ? Date.parse(raw.not_before) : NaN;
    if (!Number.isFinite(notBefore)) return bad('bad_not_before');
  }
  let picture = null;
  if (raw.picture != null && raw.picture !== '') {
    picture = pictureUrl(raw.picture);
    if (!picture) return bad('bad_picture');
    if (typeof raw.alt !== 'string' || !raw.alt.trim() || raw.alt.length > 1000) return bad('bad_alt');
  }
  // "leave_out": ids of people the post we answer happens to mention. X tells everybody a reply mentions, and they didn't ask us anything.
  const leaveOut = raw.leave_out ?? [];
  if (!Array.isArray(leaveOut) || leaveOut.length > 10 || !leaveOut.every((v) => typeof v === 'string' && /^\d{1,19}$/u.test(v))) return bad('bad_leave_out');
  return { id, to: raw.to ?? null, after, who: who.toLowerCase(), text: raw.text, link, picture, alt: raw.alt, notBefore, leaveOut };
}

/** States that used up a send, or may have. */
const SENT_OR_MAYBE = ['sending', 'sent', 'unsure', 'not_allowed', 'rejected'];

/** The next item that may go, after writing down the ones our rules refuse. */
async function pick(env, io, queue, stopped, rows) {
  const now = io.now();
  const byId = new Map(rows.map((r) => [r.id, r]));
  const answered = new Set(rows.map((r) => r.reply_to).filter(Boolean));
  const said = rows.filter((r) => r.fingerprint && now - r.at < REPEAT_WINDOW_MS).map((r) => r.fingerprint);
  let refused = null;
  for (const raw of queue.items) {
    const item = parseItem(raw);
    if (!item) continue;
    const row = byId.get(item.id);
    if (row && !['refused', 'waiting'].includes(row.state)) continue;
    if (row?.state === 'waiting' && now - row.at < RETRY_AFTER_MS) continue;
    let why = item.why;
    if (!why) {
      if (item.notBefore > now) continue;
      if (item.after) {
        const first = byId.get(item.after);
        if (first?.state === 'sent' && first.posted_id) item.to = first.posted_id;
        else continue;                                                     // not said yet, or never will be: neither will this
      }
      const print = fingerprint(item.text);
      if (stopped.has(item.who) || mentions(item.text).some((h) => stopped.has(h))) why = 'asked_to_stop';
      else if (answered.has(item.to)) why = 'already_answered';
      else if (said.some((old) => nearlySame(old, print))) why = 'repeat';
      else return { item, print, tries: row?.tries ?? 0, refused };
    }
    if (!row) await store.noteRefused(env.AUTH_DB, item.id, now);
    refused ??= { id: item.id, state: 'refused', why };
  }
  return { item: null, refused };
}

/**
 * Why X said no, as one word. X's own sentence isn't kept or shown, because it can name people,
 * and the status address is public.
 */
export function reason(status, body) {
  const said = [body?.title, body?.detail, ...(Array.isArray(body?.errors) ? body.errors : []).flatMap((e) => [e?.message, e?.detail])]
    .filter((s) => typeof s === 'string').join(' ').toLowerCase();
  if (/deleted|not visible|not found/u.test(said)) return 'post_gone';
  if (/locked|unlock|suspended/u.test(said)) return 'account_locked';
  if (/automated|spam|malicious/u.test(said)) return 'looks_automated';
  if (/duplicate/u.test(said)) return 'duplicate';
  if (/limit/u.test(said)) return 'limit';
  if (/permi|not allowed|forbidden/u.test(said)) return 'not_permitted';
  return `http_${status}`;
}

/** Send one. Returns { state, postedId?, coolUntil?, why? }. */
async function post(io, access, item, mediaId) {
  let response;
  try {
    response = await call(io, 'https://api.x.com/2/tweets', {
      method: 'POST',
      headers: { Authorization: `Bearer ${access}`, 'Content-Type': 'application/json', 'Idempotency-Key': `x-desk:${item.id}` },
      body: JSON.stringify({
        text: item.text,
        reply: { in_reply_to_tweet_id: item.to, ...(item.leaveOut?.length ? { exclude_reply_user_ids: item.leaveOut } : {}) },
        ...(mediaId ? { media: { media_ids: [mediaId] } } : {}),
      }),
    }, 20_000);
  } catch { return { state: 'unsure' }; }
  const body = await response.json().catch(() => null);
  if (response.ok) {
    const id = body?.data?.id;
    return typeof id === 'string' && /^\d{1,19}$/u.test(id) ? { state: 'sent', postedId: id } : { state: 'unsure' };
  }
  if (response.status === 429) {
    const reset = Number(response.headers.get('x-rate-limit-reset')) * 1000;
    return { state: 'waiting', coolUntil: Math.min(Math.max(reset || 0, io.now() + RETRY_AFTER_MS), io.now() + 86_400_000) };
  }
  if (response.status === 403) {
    const detail = `${body?.detail ?? ''} ${body?.title ?? ''}`;
    if (/mention|quot|summon|engaged|part of (the|this) conversation/iu.test(detail)) return { state: 'not_allowed' };
    // The post has gone, or that person blocks us. It's about that one post, so the next person needn't wait an hour.
    if (/\b(tweet|post)\b.*\b(deleted|not visible)\b/iu.test(detail)) return { state: 'not_allowed' };
    // Some other 403 (a limited account, a permission): stop for an hour and do not burn the queue.
    return { state: 'rejected', coolUntil: io.now() + COOL_OFF_MS, why: reason(403, body) };
  }
  // 401 and 402 (no credit) are about the account, not this reply.
  if (response.status === 401 || response.status === 402) return { state: 'waiting', coolUntil: io.now() + COOL_OFF_MS };
  if (response.status >= 400 && response.status < 500 && response.status !== 408) return { state: 'rejected', why: reason(response.status, body) };
  return { state: 'unsure' };
}

export const statusUrl = (postedId) => (postedId ? `https://x.com/${ACCOUNT}/status/${postedId}` : null);

export async function run(env, io) {
  const done = (reason, result = null) => ({ ok: true, sent: result?.state === 'sent', reason, result });
  if (switchedOff(env)) return done('paused');
  if (!configured(env)) return done('not_configured');
  const db = env.AUTH_DB;
  await store.ensureSchema(db);
  if (await store.read(db, 'cool', io.now())) return done('cooling_off');
  if (!await store.acquire(db, 'gate', io.now(), RUN_LOCK_MS)) return done('too_soon');
  let gap = IDLE_GAP_MS;
  try {
    const last = Number(await store.read(db, 'last', io.now()) ?? 0);
    if (io.now() - last < MIN_GAP_MS) return done('too_soon');
    if (!await isConnected(env, io)) return done('not_connected');
    // Either file unreadable means nothing goes.
    const queue = await readQueue(io);
    if (queue.paused) return done('paused');
    if (io.now() - Number(await store.read(db, 'mail-ok', io.now()) ?? 0) > MAX_DEAF_MS) return done('not_listening');
    if ((await store.read(db, 'stop-unnamed', io.now()) ?? '[]') !== '[]') return done('somebody_said_stop');
    const stopped = await stopList(env, io);
    // A run that died mid-send leaves 'sending' behind: we hold the gate, so nobody else is on it.
    await store.sweep(db);
    const rows = await store.allItems(db);
    const day = rows.filter((r) => SENT_OR_MAYBE.includes(r.state) && io.now() - r.at < 86_400_000).length;
    if (day >= MAX_PER_DAY) return done('daily_limit');
    const { item, print, tries, refused } = await pick(env, io, queue, stopped, rows);
    if (!item) return done('nothing_waiting', refused);
    if (micro(await spentUsd(env, io)) + micro(costOf(item)) > micro(MAX_SPEND_USD_PER_DAY)) return done('spend_limit', refused);
    const access = await accessToken(env, io);
    if (!access) return done('not_connected');
    if (!await store.claim(db, item, print, io.now())) return done('already_claimed');
    gap = MIN_GAP_MS;
    await store.write(db, 'last', String(io.now()));
    let mediaId = null;
    if (item.picture) {
      try { mediaId = await uploadPicture(env, io, access, item); } catch {
        const state = tries + 1 >= MAX_TRIES ? 'failed' : 'waiting';
        await store.release(db, item.id, state, tries + 1, io.now());
        return done('picture_problem', { id: item.id, state, url: null });
      }
    }
    // Counted before the request, whatever the answer turns out to be.
    await charge(env, io, item.link ? PRICE_USD.replyWithLink : PRICE_USD.reply);
    const outcome = await post(io, access, item, mediaId);
    if (outcome.coolUntil) await store.write(db, 'cool', '1', outcome.coolUntil);
    if (outcome.why) await store.write(db, `why:${item.id}`, outcome.why, io.now() + 7 * 86_400_000);
    if (outcome.state === 'waiting') await store.release(db, item.id, 'waiting', tries, io.now());
    else await store.settle(db, item.id, outcome.state, io.now(), outcome.postedId ?? null);
    return done(outcome.state, { id: item.id, state: outcome.state, url: statusUrl(outcome.postedId), ...(outcome.why ? { why: outcome.why } : {}) });
  } finally {
    await store.write(db, 'gate', '1', io.now() + gap);
  }
}

export async function status(env, io) {
  let paused = switchedOff(env);
  if (!paused) {
    try { paused = (await readQueue(io)).paused; } catch { paused = null; }
  }
  const out = { configured: configured(env), ...(configured(env) ? {} : { problem: NOT_SET_UP }), connected: false, account: ACCOUNT, paused,
    lookedAt: null, last24h: {}, dailyLimit: MAX_PER_DAY,
    estimatedSpendUsd24h: 0, spendLimitUsd24h: MAX_SPEND_USD_PER_DAY, results: [] };
  if (!env.AUTH_DB) return out;
  await store.ensureSchema(env.AUTH_DB);
  out.connected = configured(env) && await isConnected(env, io);
  out.estimatedSpendUsd24h = await spentUsd(env, io);
  const looked = Number(await store.read(env.AUTH_DB, 'mail-ok', io.now()) ?? 0);
  if (looked) out.lookedAt = new Date(looked).toISOString();
  for (const row of await store.countsSince(env.AUTH_DB, io.now() - 86_400_000)) out.last24h[row.state] = row.n;
  out.results = await Promise.all((await store.recent(env.AUTH_DB, 20)).map(async (r) => {
    const why = r.state === 'rejected' ? await store.read(env.AUTH_DB, `why:${r.id}`, io.now()) : null;
    return { id: r.id, state: r.state, at: new Date(r.at).toISOString(), url: statusUrl(r.posted_id), ...(why ? { why } : {}) };
  }));
  return out;
}

// ---------- responses ----------

export const io = { fetch: (...args) => fetch(...args), now: () => Date.now() };

export function page(message, status = 200, cookie) {
  const headers = new Headers({
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'private, no-store',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    'X-Robots-Tag': 'noindex',
  });
  if (cookie) headers.set('Set-Cookie', cookie);
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>X desk</title><body><p>${message}</p></body></html>`, { status, headers });
}

export function json(body, status = 200) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' },
  });
}

export const cookie = (value, maxAge) => `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
