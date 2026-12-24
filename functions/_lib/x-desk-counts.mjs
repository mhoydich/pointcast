/**
 * The numbers on our own posts, through X's official API, so a paid boost can be judged without opening x.com.
 * See docs/x-desk.md. Nothing here logs.
 *
 * Anybody can call the address, so what it reads is fixed by a file in the officenoun repo, never by the request,
 * and it pays X at most once every five minutes.
 */
import * as store from './x-desk-store.mjs';
import { accessToken, call, configured, repoFile, RETRY_AFTER_MS, statusUrl, switchedOff } from './x-desk.mjs';
import { isId, PRICE_USD, room, spend } from './x-desk-inbox.mjs';

export const LIST_URL = 'https://raw.githubusercontent.com/mhoydich/officenoun/main/data/counted.json';
export const GAP_MS = 5 * 60_000;
export const MAX_POSTS = 40;
export const MAX_ROWS = 300;
/**
 * The counter shares the inbox's daily read budget, and the inbox is how we hear "stop". So the counter gets
 * only part of it: however often strangers ask, it can't use up the rest.
 */
export const MAX_COUNTS_USD_PER_DAY = 0.50;
const PRIVATE_FIELDS = 'public_metrics,created_at,non_public_metrics,organic_metrics,promoted_metrics';
const PUBLIC_FIELDS = 'public_metrics,created_at';
const PLAIN_MS = 7 * 86_400_000;
const DAY = 86_400_000;

const micro = (usd) => Math.round(usd * 1e6);
const num = (value) => (Number.isInteger(value) && value >= 0 ? value : null);
const spentOnCounts = async (db, io) => await store.total(db, 'counts-spend:', io.now()) / 1e6;
const stored = async (db, io, key, or) => JSON.parse(await store.read(db, key, io.now()) ?? or);

/** The posts we count: the file's, in its order. */
async function wanted(io) {
  const file = await repoFile(io, LIST_URL);
  const posts = Array.isArray(file?.posts) ? file.posts : [];
  const seen = new Set();
  return posts.filter((p) => isId(p?.id) && !seen.has(p.id) && seen.add(p.id)).slice(0, MAX_POSTS)
    .map((p) => ({ id: p.id, what: String(p.what ?? '').slice(0, 200) }));
}

/** Only numbers leave here: nothing else X says about a post is kept. */
function numbers(post) {
  const m = post.public_metrics ?? {};
  const now = { views: num(m.impression_count), likes: num(m.like_count), replies: num(m.reply_count), reposts: num(m.retweet_count),
    quotes: num(m.quote_count), bookmarks: num(m.bookmark_count) };
  const paid = num(post.promoted_metrics?.impression_count), organic = num(post.organic_metrics?.impression_count);
  return { now, split: { ...(paid === null ? {} : { paidViews: paid }), ...(organic === null ? {} : { organicViews: organic }) } };
}

/** Everything from the last day; before that, one an hour. */
export function thin(rows, now) {
  const hours = new Set();
  return rows.filter((row) => {
    const at = Date.parse(row.at);
    if (now - at <= DAY) return true;
    const hour = Math.floor(at / 3_600_000);
    if (hours.has(hour)) return false;
    hours.add(hour);
    return true;
  }).slice(-MAX_ROWS);
}

async function rest(db, io, response) {
  const reset = Number(response.headers.get('x-rate-limit-reset')) * 1000;
  const until = response.status === 429 ? Math.min(Math.max(reset || 0, io.now() + 60_000), io.now() + DAY) : io.now() + RETRY_AFTER_MS;
  await store.write(db, 'counts-cool', '1', until);
  return response.status === 429 ? 'rate_limited' : response.status === 402 ? 'no_credit' : [401, 403].includes(response.status) ? 'refused_by_x' : 'x_trouble';
}

/** One call to X, if it's time and there's money for it. Returns one word. */
async function readCounts(env, io) {
  const db = env.AUTH_DB;
  if (await store.read(db, 'counts-cool', io.now())) return 'cooling_off';
  if (!await store.acquire(db, 'counts-gate', io.now(), GAP_MS)) return 'too_soon';
  const list = await wanted(io);
  await store.write(db, 'counts-list', JSON.stringify(list));
  if (!list.length) return 'nothing_listed';
  const share = Math.floor((micro(MAX_COUNTS_USD_PER_DAY) - micro(await spentOnCounts(db, io))) / micro(PRICE_USD.post));
  const left = Math.min(await room(db, io, PRICE_USD.post), share);
  if (left < 1) return 'read_limit';
  const ids = list.slice(0, left).map((p) => p.id);
  const access = await accessToken(env, io);
  if (!access) return 'not_connected';
  const ask = async (fields) => {
    const query = new URLSearchParams({ ids: ids.join(','), 'tweet.fields': fields });
    const response = await call(io, `https://api.x.com/2/tweets?${query}`, { headers: { Authorization: `Bearer ${access}` } }, 15_000);
    const body = response.ok ? await response.json().catch(() => null) : null;
    const found = (Array.isArray(body?.data) ? body.data : []).filter((p) => ids.includes(p?.id));
    if (found.length) {
      await spend(db, io, found.length * PRICE_USD.post);
      await store.write(db, `counts-spend:${crypto.randomUUID()}`, String(micro(found.length * PRICE_USD.post)), io.now() + DAY);
    }
    return { response, body, found };
  };
  const plain = Boolean(await store.read(db, 'counts-plain', io.now()));
  let answer = await ask(plain ? PUBLIC_FIELDS : PRIVATE_FIELDS);
  // X may refuse the private numbers outright, or answer 200 and say so beside the posts. A deleted post is not that.
  const refused = !plain && ([400, 401, 403].includes(answer.response.status) || (answer.response.ok && answer.body?.errors?.some?.((e) => /field authori[sz]ation/iu.test(String(e?.title)))));
  if (refused) {
    await store.write(db, 'counts-plain', '1', io.now() + PLAIN_MS);
    if (!answer.found.some((p) => p.public_metrics)) answer = await ask(PUBLIC_FIELDS);
  }
  if (!answer.response.ok) return rest(db, io, answer.response);
  const at = new Date(io.now()).toISOString();
  for (const post of answer.found) {
    if (!post.public_metrics) continue;
    const { now, split } = numbers(post);
    const kept = await stored(db, io, `counts:${post.id}`, 'null');
    const row = { at, ...now };
    await store.write(db, `counts:${post.id}`, JSON.stringify({ first: kept?.first ?? row, now: { ...now, ...split },
      history: thin([...(kept?.history ?? []), row], io.now()) }));
  }
  if (answer.found.length) await store.write(db, 'counts-read', at);
  return 'read';
}

export async function counts(env, io) {
  const out = { ok: true, reason: 'paused', readAt: null, costTodayUsd: 0, posts: [] };
  const db = env.AUTH_DB;
  if (!db) return { ...out, reason: 'not_configured' };
  await store.ensureSchema(db);
  if (!switchedOff(env)) {
    if (!configured(env)) out.reason = 'not_configured';
    else try { out.reason = await readCounts(env, io); } catch { out.reason = 'x_trouble'; }
  }
  out.readAt = await store.read(db, 'counts-read', io.now());
  out.costTodayUsd = await spentOnCounts(db, io);
  for (const { id, what } of await stored(db, io, 'counts-list', '[]')) {
    const kept = await stored(db, io, `counts:${id}`, 'null');
    out.posts.push({ id, what, url: statusUrl(id), now: kept?.now ?? null, first: kept?.first ?? null, history: kept?.history ?? [] });
  }
  return out;
}
