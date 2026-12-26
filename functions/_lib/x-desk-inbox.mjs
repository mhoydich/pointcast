/**
 * The X desk's inbox: reads who wrote to the account through X's official API and hands it to the desk that
 * writes the replies. See docs/x-desk.md. Nothing here logs.
 *
 * Anybody can call the address, so the posts come back locked to the desk's public key: X's developer terms
 * let an app pass on post ids, not a feed of other people's posts.
 */
import * as store from './x-desk-store.mjs';
import { accessToken, base64url, call, configured, repoFile, RETRY_AFTER_MS, switchedOff, unbase64url, utf8 } from './x-desk.mjs';

/** @officenoun. Not a secret: it is in the address of every post. */
export const ACCOUNT_ID = '2092000033034113024';
export const READ_GAP_MS = 60_000;
/** Other people's posts are kept two days, then dropped. */
export const KEEP_MS = 48 * 3_600_000;
const KNOW_MS = 30 * 86_400_000;
/** Hard stop on the estimated bill for reading in any 24 hours. Sending has its own. */
export const MAX_READ_USD_PER_DAY = 5.50;
/** docs.x.com pricing, 2026-12-23. A post is $0.001 if the account owns the app; we count the higher price. */
export const PRICE_USD = { post: 0.005, person: 0.010 };
const MAX_PAGES = 3;
const MAX_PEOPLE = 20;
/**
 * People the wallet sent something to often only ever write an address, so nobody has looked them up. The desk
 * lists their handles here and gets back the name each of them goes by, for their receipt and their desk.
 */
export const WANTED_URL = 'https://raw.githubusercontent.com/mhoydich/officenoun/main/data/names-wanted.json';
const WANTED_GAP_MS = 5 * 60_000;
/** X takes a hundred at a time. */
const MAX_WANTED = 100;
/**
 * Posts the desk asks to see: a few by id, or a search. For the ones that don't come to us, like the word of the
 * day in somebody's calendar, or a post with our link in it that doesn't mention us. The list is public, so it
 * says what we read. The posts themselves come back locked, like everything else here.
 */
export const LOOKS_URL = 'https://raw.githubusercontent.com/mhoydich/officenoun/main/data/looks.json';
const LOOKS_GAP_MS = 2 * 60_000;
const MAX_LOOKS = 3;
const MAX_LOOK_POSTS = 25;
/** Names and looks never eat into this much of the day's reading. */
export const KEEP_FOR_READING_USD = 1.50;
/** Everything up to here was read by hand, so it is not fetched and not paid for. */
export const START_ID = '2135902882813927608';

/**
 * The desk's public key (RSA-OAEP, SHA-256). The other half never leaves the desk. If the desk loses it,
 * it makes a new pair and changes this line, or sets X_DESK_INBOX_KEY to the new public key.
 */
export const PUBLIC_KEY = 'MIIBojANBgkqhkiG9w0BAQEFAAOCAY8AMIIBigKCAYEAk+z3X9yd/S2OLtstMC3Qzpl77N3p+vxNLBjEfzbcRoyttJIwowOJ' +
  'PqRb54O8hGp7r8/5fNBCy9xZuQH9cdospm4TzS7E0K0bgOiuBEKzU2o+YNe65I1uTu8nUNPeucB1JXy0+xl8Z/jz3brQrKWf' +
  'GgyhM3s4iyeGizMDAbi5uFjxHBJ1+rDw6SGPcrz2/ycpjROmPgiG/RL8FiCN7xmnv+hmv8M6h3wQvfbBEKZPH8QpdlZHnWZA' +
  'BwNtCm0kGQ2cF6LK02csD6FXPuNxj7vv/mpLfCdv1F796PmcPP0Xo6R3fqhU/XpcpteeN67XuqQZ0e9ticFvUqRUlRmUyqZV' +
  'ztyiFqL5BgaoTUjo0wp+YXOQQ9AoiHvHAi6m0UUfkUVvma1e/hHGKb+HlJym1+HdA2JxzH9+oP/5SwcGkfmgqe2iWBIseDCZ' +
  '8lyhy+5zlJl8yVqxciyPQcEEo8XE4iRnMp799XIJOZCnZB6WAxN1tMzy9jUNA08di7X/dFBuRsRdAgMBAAE=';

const micro = (usd) => Math.round(usd * 1e6);
const isId = (value) => typeof value === 'string' && /^\d{1,19}$/u.test(value);
/** Ids sort as text once they are the same length. */
const shelf = (id) => id.padStart(20, '0');
const SOLANA = /(?<![1-9A-HJ-NP-Za-km-z])(?!tz[1-4]|KT1)[1-9A-HJ-NP-Za-km-z]{32,44}(?![1-9A-HJ-NP-Za-km-z])/gu;
/** The office's own coins. Somebody writing these is writing about us, and we want to know who to thank. */
const OUR_COINS = new Set(['8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu', 'As8u7KjSeu2SismVWfz5R9bKWmSim9qWSr9o5MxHitMB',
  '3W51GaYhGyKVNR5zZrHYRr2FWQedj82mz5fvTVpKVLzF', 'DWcwrJcuFCdW3154P46gEi6RFnBUaxE5eYmeB5uGCbtc', 'kBpnoiScwCiR8Bjk4GL5R9ydqH8PuAivwPXqdj5p1mf',
  '818bDpuFt2UJmh94r7LUyMAXF5hdygZDXCxMUYQQErW8', 'E332qbgjF4ZJPu8ZqVNrRs4vjUS5jexkQMbSuVDUDjJp']);
/** A Solana address of their own in a post: the office wallet answers those and its receipt says who it was. */
const hasOwnAddress = (text) => (String(text).match(SOLANA) ?? []).some((address) => !OUR_COINS.has(address));

/**
 * "Stop", on its own or nearly, in the languages people write to us in. It errs towards stopping: a wrong guess
 * costs one reply, and a missed one costs somebody their patience.
 */
const STOP = new RegExp(`^(?:(?:please|pls|just|ok|okay|hey|bot) )*(?:stop|stopp|unsubscribe|opt ?out|leave me alone|go away`
  + `|(?:do not|don't|dont|stop|no more) (?:reply|replies|replying|tag|tagging|mention|mentioning|message|messaging|write|writing)(?: (?:to )?me)?`
  + `|arrêtez?|para|pare|basta|berhenti|dừng(?: lại)?|стоп|хватит|(?:请)?(?:停|停止|停下来?|(?:不要|别)再?(?:回复?|打扰|艾特)我?)了?|やめて|그만)(?: (?:it|this|that|please|pls|now|replying|bot|me|all|thanks|thank|you))*$`, 'u');
export function askedToStop(text) {
  return STOP.test(text.normalize('NFKC').toLowerCase().replaceAll('’', "'").replace(/@\w{1,15}|https?:\/\/\S+/gu, ' ')
    .replace(/[^\p{L}\p{M}\p{N}' ]+/gu, ' ').replace(/\s+/gu, ' ').trim());
}

/** What we ask X to say about a post. Pictures come along with it; X prices posts and people, not what is attached to them. */
const FIELDS = { 'tweet.fields': 'attachments,author_id,conversation_id,created_at,lang,note_tweet,referenced_tweets',
  expansions: 'attachments.media_keys', 'media.fields': 'alt_text,preview_image_url,type,url' };

const unbase64 = (value) => Uint8Array.from(atob(value), (c) => c.charCodeAt(0));

/** Lock a value so only the holder of the private key can open it. */
export async function lock(publicKey, value) {
  const theirs = await crypto.subtle.importKey('spki', unbase64(publicKey), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['encrypt']);
  const once = crypto.getRandomValues(new Uint8Array(32));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aes = await crypto.subtle.importKey('raw', once, 'AES-GCM', false, ['encrypt']);
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes, utf8(JSON.stringify(value)));
  const key = await crypto.subtle.encrypt({ name: 'RSA-OAEP' }, theirs, once);
  return { key: base64url(new Uint8Array(key)), iv: base64url(iv), data: base64url(new Uint8Array(data)) };
}

export async function unlock(privateKey, locked) {
  const once = await crypto.subtle.decrypt({ name: 'RSA-OAEP' }, privateKey, unbase64url(locked.key));
  const aes = await crypto.subtle.importKey('raw', once, 'AES-GCM', false, ['decrypt']);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unbase64url(locked.iv) }, aes, unbase64url(locked.data));
  return JSON.parse(new TextDecoder().decode(plain));
}

export async function spend(db, io, usd) {
  await store.write(db, `read-spend:${crypto.randomUUID()}`, String(micro(usd)), io.now() + 86_400_000);
}
export const spent = async (db, io) => await store.total(db, 'read-spend:', io.now()) / 1e6;
/** How many more of these the day's limit has room for. */
export const room = async (db, io, price) => Math.floor((micro(MAX_READ_USD_PER_DAY) - micro(await spent(db, io))) / micro(price));

/** What somebody attached: only pictures and stills that X itself serves, four at most, with the words they gave them. */
function seen(post, media) {
  const keys = Array.isArray(post.attachments?.media_keys) ? post.attachments.media_keys : [];
  return keys.map((key) => media.get(key)).filter(Boolean).slice(0, 4).flatMap((m) => {
    const url = m.url ?? m.preview_image_url;
    if (typeof url !== 'string' || !/^https:\/\/pbs\.twimg\.com\/[\w/.-]+(?:\?[\w=&]*)?$/u.test(url)) return [];
    return [{ type: String(m.type ?? 'photo').slice(0, 20), url, alt: typeof m.alt_text === 'string' ? m.alt_text.slice(0, 1000) : null }];
  });
}

function tidy(post, media) {
  const linked = (type) => post.referenced_tweets?.find((r) => r?.type === type && isId(r.id))?.id;
  const text = String(post.note_tweet?.text ?? post.text ?? '').slice(0, 4000);
  const pictures = seen(post, media);
  return { id: post.id, by: isId(post.author_id) ? post.author_id : null, at: post.created_at ?? null, text,
    lang: post.lang ?? null, thread: isId(post.conversation_id) ? post.conversation_id : null,
    to: linked('replied_to') ?? null, quotes: linked('quoted') ?? null, ...(pictures.length ? { pictures } : {}) };
}

/** X said no. Rest a while and say why in one word; nothing from X's answer is passed on. */
async function rest(db, io, response) {
  const reset = Number(response.headers.get('x-rate-limit-reset')) * 1000;
  const until = response.status === 429 ? Math.min(Math.max(reset || 0, io.now() + 60_000), io.now() + 86_400_000) : io.now() + RETRY_AFTER_MS;
  await store.write(db, 'mail-cool', '1', until);
  return response.status === 429 ? 'rate_limited' : response.status === 402 ? 'no_credit' : [401, 403].includes(response.status) ? 'refused_by_x' : 'x_trouble';
}

/** Read what's new, if it's time to. The timer that sends calls this first, so "stop" works with nobody at the desk. */
export async function readNew(env, io) {
  if (switchedOff(env)) return 'paused';
  if (!configured(env)) return 'not_configured';
  const db = env.AUTH_DB;
  await store.ensureSchema(db);
  if (await store.read(db, 'mail-cool', io.now())) return 'cooling_off';
  if (!await store.acquire(db, 'mail-gate', io.now(), READ_GAP_MS)) return 'too_soon';
  const access = await accessToken(env, io);
  if (!access) return 'not_connected';
  const headers = { Authorization: `Bearer ${access}` };
  const owed = await unnamed(db, io);
  if (owed.length) await meet(db, io, headers, [], owed);               // before the limit gets a say
  const since = await store.read(db, 'mail-since', io.now()) ?? START_ID;
  const posts = [];
  let next = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const left = await room(db, io, PRICE_USD.post);
    if (left < 5) { if (page === 0) return 'read_limit'; break; }       // five is the fewest X will return
    const query = new URLSearchParams({ since_id: since, max_results: String(Math.min(100, left)), ...FIELDS, ...(next ? { pagination_token: next } : {}) });
    const response = await call(io, `https://api.x.com/2/users/${ACCOUNT_ID}/mentions?${query}`, { headers }, 15_000);
    if (!response.ok) { const why = await rest(db, io, response); if (page === 0) return why; break; }
    if (page === 0) await store.write(db, 'mail-ok', String(io.now()));
    const body = await response.json().catch(() => null);
    const found = (Array.isArray(body?.data) ? body.data : []).filter((p) => isId(p?.id));
    if (found.length) await spend(db, io, found.length * PRICE_USD.post);
    const media = new Map((Array.isArray(body?.includes?.media) ? body.includes.media : []).map((m) => [m?.media_key, m]));
    posts.push(...found.map((post) => tidy(post, media)));
    next = typeof body?.meta?.next_token === 'string' ? body.meta.next_token : null;
    if (!next) break;
  }
  if (posts.length) {
    // One row per read, filed under its newest post: D1 allows few statements in one call.
    posts.sort((a, b) => (shelf(a.id) < shelf(b.id) ? -1 : 1));
    const newest = posts.at(-1).id;
    await store.write(db, `mail:${shelf(newest)}`, JSON.stringify(posts), io.now() + KEEP_MS);
    // Written down before the newest id is: if this dies in between, the posts are read again and nobody's "stop" is lost.
    const asking = posts.filter((p) => p.by && p.by !== ACCOUNT_ID && askedToStop(p.text)).map((p) => p.by);
    if (asking.length) await store.write(db, 'stop-unnamed', JSON.stringify([...new Set([...await unnamed(db, io), ...asking])]));
    await store.write(db, 'mail-since', newest);
    await meet(db, io, headers, posts, await unnamed(db, io));
  }
  await nameWanted(db, io, headers).catch(() => {});                     // names can wait, posts can't
  await lookWanted(db, io, headers).catch(() => {});                     // and so can these
  return next ? 'read_some' : 'read';
}

/** People who said "stop" whose handle we don't know yet. The queue goes by handle, so the sender waits while there are any. */
const unnamed = async (db, io) => JSON.parse(await store.read(db, 'stop-unnamed', io.now()) ?? '[]');

const people = async (db, io) => JSON.parse(await store.read(db, 'mail-people', io.now()) ?? '{}');

/**
 * Look up people we have not met, except the ones the wallet will name for us. A person is paid for once a month.
 * Anybody who said "stop" goes first, limit or no limit, and is put on the stop list for good.
 */
async function meet(db, io, headers, posts, asked) {
  const known = await people(db, io);
  const stop = async (id) => { if (known[id]?.handle) await store.write(db, `stop:${known[id].handle.toLowerCase()}`, id); };
  const met = (id) => known[id] && io.now() - known[id].met < KNOW_MS;
  const strangers = [...new Set(posts.filter((p) => p.by && p.by !== ACCOUNT_ID && !met(p.by) && !hasOwnAddress(p.text)).map((p) => p.by))];
  for (const id of asked) if (met(id)) await stop(id);
  const nameless = asked.filter((id) => !met(id)), first = nameless.slice(0, 80);
  const ids = [...new Set([...first, ...strangers.filter((id) => !first.includes(id)).slice(0, Math.max(0, Math.min(MAX_PEOPLE, await room(db, io, PRICE_USD.person))))])];
  await store.write(db, 'stop-unnamed', JSON.stringify(nameless));
  if (!ids.length) return;
  const query = new URLSearchParams({ ids: ids.join(','), 'user.fields': 'created_at,description,public_metrics' });
  const response = await call(io, `https://api.x.com/2/users?${query}`, { headers }, 15_000).catch(() => null);
  const body = response?.ok ? await response.json().catch(() => null) : null;
  if (!body) return;                                                     // no names this time; the posts are safe
  const found = (body.data ?? []).filter((u) => isId(u?.id));
  if (found.length) await spend(db, io, found.length * PRICE_USD.person);
  for (const u of found) {
    known[u.id] = { met: io.now(), handle: u.username, name: u.name, about: u.description ?? '', since: u.created_at ?? null,
      posts: u.public_metrics?.tweet_count ?? null, followers: u.public_metrics?.followers_count ?? null };
  }
  // Whoever X has no name for has left. There's nobody there to bother.
  for (const id of first) await stop(id);
  await store.write(db, 'stop-unnamed', JSON.stringify(nameless.slice(80)));
  const recent = Object.entries(known).filter(([id]) => met(id)).sort((a, b) => b[1].met - a[1].met).slice(0, 2000);
  await store.write(db, 'mail-people', JSON.stringify(Object.fromEntries(recent)));
}

const namesNow = async (db, io) => new Map(JSON.parse(await store.read(db, 'mail-names', io.now()) ?? '[]'));

/** One question to X for up to a hundred handles. Each is asked once: an account that has gone is written down as null. */
async function nameWanted(db, io, headers) {
  if (!await store.acquire(db, 'names-gate', io.now(), WANTED_GAP_MS)) return;
  const file = await repoFile(io, WANTED_URL);
  const wanted = [...new Set((Array.isArray(file?.handles) ? file.handles : []).filter((h) => typeof h === 'string' && /^\w{1,15}$/u.test(h)).map((h) => h.toLowerCase()))].slice(0, 2000);
  if (!wanted.length) return;
  const had = await namesNow(db, io);
  // The id says which post is theirs: somebody who only wrote an address has no name in the inbox.
  const met = new Map(Object.entries(await people(db, io)).filter(([, p]) => p?.handle).map(([id, p]) => [p.handle.toLowerCase(), { id, name: p.name }]));
  const known = (h) => met.has(h) || (had.has(h) && typeof had.get(h) !== 'string');   // a string is from before ids were kept
  const names = new Map(wanted.filter(known).map((h) => [h, met.get(h) ?? had.get(h) ?? null]));
  const left = Math.floor((micro(MAX_READ_USD_PER_DAY - KEEP_FOR_READING_USD) - micro(await spent(db, io))) / micro(PRICE_USD.person));
  const ask = wanted.filter((h) => !names.has(h)).slice(0, Math.max(0, Math.min(MAX_WANTED, left)));
  if (ask.length) {
    const response = await call(io, `https://api.x.com/2/users/by?${new URLSearchParams({ usernames: ask.join(',') })}`, { headers }, 15_000);
    const body = response.ok ? await response.json().catch(() => null) : null;
    if (body) {
      const found = (Array.isArray(body.data) ? body.data : []).filter((u) => typeof u?.username === 'string');
      if (found.length) await spend(db, io, found.length * PRICE_USD.person);
      for (const h of ask) names.set(h, null);
      for (const u of found) if (names.has(u.username.toLowerCase())) names.set(u.username.toLowerCase(), { id: String(u.id ?? ''), name: String(u.name ?? '').slice(0, 100) });
    }
  }
  await store.write(db, 'mail-names', JSON.stringify([...names]), io.now() + KNOW_MS);
}

const looksNow = async (db, io) => JSON.parse(await store.read(db, 'mail-looks', io.now()) ?? '[]');

/** Each thing in the list is asked for once, by its key. Its posts are dropped after two days and the key is remembered. */
async function lookWanted(db, io, headers) {
  if (!await store.acquire(db, 'looks-gate', io.now(), LOOKS_GAP_MS)) return;
  const file = await repoFile(io, LOOKS_URL);
  const asks = (Array.isArray(file?.asks) ? file.asks : []).filter((a) => typeof a?.key === 'string' && /^[\w-]{1,40}$/u.test(a.key));
  if (!asks.length) return;
  const had = new Map(await looksNow(db, io));
  for (const ask of asks.filter((a) => !had.has(a.key)).slice(0, MAX_LOOKS)) {
    const got = await look(db, io, headers, ask);
    if (got) had.set(ask.key, { at: io.now(), ...got });                 // no room today: ask again tomorrow
  }
  const listed = new Set(asks.map((a) => a.key));
  await store.write(db, 'mail-looks', JSON.stringify([...had].filter(([key]) => listed.has(key))
    .map(([key, v]) => [key, io.now() - v.at < KEEP_MS ? v : { at: v.at, why: 'dropped', posts: [] }])), io.now() + KNOW_MS);
}

/** A look comes with how the post is doing; X doesn't charge extra for that. */
const LOOK_FIELDS = { ...FIELDS, 'tweet.fields': `${FIELDS['tweet.fields']},public_metrics`,
  expansions: `${FIELDS.expansions},attachments.poll_ids`, 'poll.fields': 'end_datetime,options,voting_status' };
/** A poll's answers and how many people picked each one. X only ever gives numbers, never who. */
function votes(post, polls) {
  const poll = polls.get(post.attachments?.poll_ids?.[0]);
  if (!Array.isArray(poll?.options)) return {};
  return { poll: { closed: poll.voting_status === 'closed', ends: poll.end_datetime ?? null,
    options: [...poll.options].sort((a, b) => a.position - b.position).slice(0, 4).map((o) => [String(o.label ?? '').slice(0, 100), Number.isInteger(o.votes) ? o.votes : null]) } };
}
const doing = (m) => (m && typeof m === 'object' ? { counts: Object.fromEntries([['views', 'impression_count'], ['likes', 'like_count'], ['replies', 'reply_count'],
  ['reposts', 'retweet_count'], ['quotes', 'quote_count'], ['bookmarks', 'bookmark_count']].map(([k, x]) => [k, Number.isInteger(m[x]) ? m[x] : null])) } : {});

/** One question to X. If X says no here, that's this question's answer; it doesn't stop the desk hearing people. */
async function look(db, io, headers, ask) {
  const left = Math.floor((micro(MAX_READ_USD_PER_DAY - KEEP_FOR_READING_USD) - micro(await spent(db, io))) / micro(PRICE_USD.post));
  const ids = [...new Set((Array.isArray(ask.ids) ? ask.ids : []).filter(isId))].slice(0, MAX_LOOK_POSTS);
  const query = typeof ask.query === 'string' ? ask.query.trim() : '';
  const most = Math.min(MAX_LOOK_POSTS, left, Number.isInteger(ask.max) ? Math.max(10, ask.max) : 10);
  if (!ids.length && (!query || query.length > 400)) return { why: 'nothing_asked', posts: [] };
  if (ids.length ? left < ids.length : most < 10) return null;           // ten is the fewest a search will return
  const response = ids.length
    ? await call(io, `https://api.x.com/2/tweets?${new URLSearchParams({ ids: ids.join(','), ...LOOK_FIELDS })}`, { headers }, 15_000)
    : await call(io, `https://api.x.com/2/tweets/search/recent?${new URLSearchParams({ query, max_results: String(most), ...LOOK_FIELDS })}`, { headers }, 15_000);
  if (!response.ok) return { why: `x_said_${response.status}`, posts: [] };
  const body = await response.json().catch(() => null);
  const found = (Array.isArray(body?.data) ? body.data : []).filter((p) => isId(p?.id));
  if (found.length) await spend(db, io, found.length * PRICE_USD.post);
  const media = new Map((Array.isArray(body?.includes?.media) ? body.includes.media : []).map((m) => [m?.media_key, m]));
  const polls = new Map((Array.isArray(body?.includes?.polls) ? body.includes.polls : []).map((p) => [p?.id, p]));
  return { posts: found.map((post) => ({ ...tidy(post, media), ...doing(post.public_metrics), ...votes(post, polls) })) };
}

export async function inbox(env, io, after = '0', withNames = false, withLooks = false) {
  const out = { ok: true, reason: 'paused', count: 0, newest: null, estimatedReadUsd24h: 0, readLimitUsd24h: MAX_READ_USD_PER_DAY, locked: null };
  if (switchedOff(env)) return out;
  if (!configured(env)) return { ...out, reason: 'not_configured' };
  const db = env.AUTH_DB;
  try { out.reason = await readNew(env, io); } catch { out.reason = 'x_trouble'; }
  const known = await people(db, io);
  const items = (await store.list(db, 'mail:', shelf(after), io.now())).flatMap((row) => JSON.parse(row.v))
    .filter((post) => shelf(post.id) > shelf(after)).map((post) => ({ ...post, who: known[post.by] ?? null }));
  out.count = items.length;
  out.newest = items.at(-1)?.id ?? null;
  out.estimatedReadUsd24h = await spent(db, io);
  if (items.length) out.locked = await lock(env.X_DESK_INBOX_KEY || PUBLIC_KEY, items);
  if (withNames) out.names = await lock(env.X_DESK_INBOX_KEY || PUBLIC_KEY, [...await namesNow(db, io)]);
  if (withLooks) out.looks = await lock(env.X_DESK_INBOX_KEY || PUBLIC_KEY, await looksNow(db, io));
  return out;
}

export { isId };
