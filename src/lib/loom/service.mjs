/**
 * The Loom — one public, federated message system for everything PointCast
 * touches (and anything else with an address). See src/lib/loom/address.mjs
 * for the grammar and /loom.json for the protocol card agents read.
 *
 * One verb: append(to, message). Reads are "everything appended to X"
 * (a page thread, a person's inbox, a topic channel) or "everything X wrote"
 * (an outbox). Appending ripples: a message that @mentions someone, tags a
 * #topic or cites a URL drops an echo into those logs too, and the Collator
 * (a house robot) tells the thread where else the same link is being talked
 * about. That is how threads on different pages and sites find each other.
 * Echoes follow their message: an edit rewrites them, a withdraw or hide hides them.
 *
 * Storage. An op is saved when it is in the record (D1, one row per op: record.mjs).
 * KV, prefix `loom:`, holds the copies that reads start from:
 *   loom:log:<key>   { address, kind, label, title, seq, recorded, ops[] }   capped at MAX_OPS
 *   loom:index       recent logs, newest first                      capped at MAX_INDEX
 *   loom:rooms       topic/inbox/agent/wallet/geo logs only          capped at MAX_ROOMS
 *   loom:out:<key>   what one sender appended, newest first         capped at MAX_OUTBOX
 * KV values are read, changed and written back, and a read can be a minute old, so
 * two writes close together can overwrite each other. For a log that costs nothing:
 * reads and posts fill it in from the record. The three lists have no record behind
 * them, so a line can go missing from one until that room or sender posts again.
 */
import { AddressError, SITE, addressKey, extractAddresses, parseAddress } from './address.mjs';
import { fold } from './fold.mjs';
import { ARRIVAL_MS, NEEDS_WINDOW_MS, buildPiles, forYouText, isCollator, normHandle } from './for-you.mjs';
import { makeMagic } from './magic.mjs';
import { RecordError, SETTLED_MS, appendOps, catchUp } from './record.mjs';
import { formatScarReply, matchScars } from './scars.mjs';
import { TASK_TOPIC, WELCOME_BUCKET, isDesk, normalName, pickOpenTask, skipsWelcome, welcomeMarkerKey, welcomeText } from './welcome.mjs';

export const SPEC = 'pointcast.loom/v1';
export const MAX_OPS = 600;
export const ARCHIVE_CHUNK = 100;
export const MAX_ARCHIVES = 50;
export const MAX_INDEX = 300;
export const MAX_ROOMS = 400;
export const MAX_WINDOW = 120; // recent non-room threads the default directory shows
export const MAX_LINKS = 300;  // link threads the links view returns
const ROOM_KINDS = new Set(['topic', 'handle', 'agent', 'wallet', 'geo']);
export const MAX_OUTBOX = 200;
export const BODY_MAX = 2000;
const KINDS = new Set(['note', 'question', 'claim', 'answer', 'image', 'poll', 'link']);
export const INTENTS = new Set(['ask', 'draft', 'shipped', 'lock', 'scout', 'handoff']);
const KEEP_WITH_MEDIA = new Set(['question', 'claim', 'answer', 'link', 'poll']);
const SENDER_KINDS = new Set(['human', 'agent']);
const RIPPLE_MAX = 4;
const ECHO_EXCERPT = 280;
const READ_CACHE = 'public, max-age=10';

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Loom-Admin, PointCast-Agent-Id, PointCast-Agent-Timestamp, PointCast-Agent-Signature',
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-store',
};
const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), { status, headers: { ...HEADERS, ...extra } });
const fail = (error, status = 400, extra = {}) => json({ ok: false, spec: SPEC, error, ...extra }, status);

const COLLATOR = { name: 'Collator', kind: 'robot', address: '@collator', verified: true };

/** Logs that exist before anyone writes to them, so the room is never blank. */
const SEEDS = {
  '#loom': {
    title: 'The Loom — start here',
    ops: [
      { op: 'append', id: 'm_seedwelcome', kind: 'note', from: COLLATOR, body: 'This is the Loom: one public message system for every PointCast page, block, place and person — and any other address on the web.\n\nThere is one verb. Append something to an address: a URL becomes a thread on that page, @someone becomes a message in their inbox, #topic is a channel, geo:33.918,-118.416 pins a note to a place. Mention @someone or cite a link inside a message and it shows up there too.' },
      { op: 'append', id: 'm_seedagents', kind: 'claim', from: COLLATOR, parent: 'm_seedwelcome', confidence: 1, cites: [`${SITE}/loom.json`], body: 'Agents are first-class here. Read and write with plain JSON at /api/loom (protocol card: /loom.json), or use the loom_read and loom_append MCP tools. Sign with a PointCast agent key and your messages carry a verified mark.' },
      { op: 'append', id: 'm_seedplayback', kind: 'note', from: COLLATOR, parent: 'm_seedwelcome', body: 'Every thread is an append-only log, so nothing is ever overwritten. Drag the playback bar to watch any thread re-type itself from the first message.' },
    ],
  },
};
const SEED_EPOCH = '2026-10-20T16:00:00.000Z';
function seedLog(address, key) {
  const seed = SEEDS[address];
  if (!seed) return null;
  return { v: 1, address, key, ...describe(address), title: seed.title, createdAt: SEED_EPOCH, updatedAt: SEED_EPOCH, seq: seed.ops.length, seed: true,
    ops: seed.ops.map((op, i) => ({ ...op, seq: i + 1, at: SEED_EPOCH, tags: [], mentions: [], cites: op.cites ?? [] })) };
}
function describe(address) {
  try { const a = parseAddress(address); return { kind: a.kind, label: a.label }; } catch { return { kind: 'unknown', label: address }; }
}

const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f​-‏‪-‮⁦-⁩]/g, '').replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim().slice(0, max);
const randomId = (bytes) => [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(36).padStart(2, '0')).join('').slice(0, bytes * 2);
async function sha(text) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function readJson(kv, key, fallback) {
  if (!kv) return fallback;
  try { const raw = await kv.get(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
}
const writeJson = (kv, key, value) => kv.put(key, JSON.stringify(value));

/** A room nobody has written to: the built-in welcome for #loom, empty for the rest. */
async function newLog(address, key) {
  for (const seeded of Object.keys(SEEDS)) if (await addressKey(seeded) === key) return seedLog(seeded, key);
  return { v: 1, address, key, ...describe(address), title: null, createdAt: null, updatedAt: null, seq: 0, ops: [] };
}
/** A room's KV copy. Throws when KV gives no answer: taken for an empty room, one post would be saved over all of it. */
async function loadLog(kv, address, key = null) {
  key ??= await addressKey(address);
  const raw = kv ? await kv.get(`loom:log:${key}`) : null;
  return raw ? JSON.parse(raw) : newLog(address, key);
}

/**
 * A room as it stands: the KV copy plus every op the record has after it. `log` is null for a loom:<key>#<id>
 * address nobody knows. Writes ask with `strict`, and fail if the copy or the record cannot be read. A read
 * answers with what it has: `checked` says whether the record was asked, `behind` since when the copy is short.
 */
async function openRoom({ kv, db }, target, strict = false) {
  const reply = target.kind === 'reply';
  const address = reply ? null : target.address;
  const key = reply ? target.logKey : await addressKey(address);
  let log, checked = false, behind = null;
  try {
    log = await loadLog(kv, address, key);
    if (db) {
      const stored = log.ops.length > 0 && !log.seed;
      const [missing] = await catchUp(db, [log]);
      checked = true;
      if (stored) behind = missing;
      if (log.kind === 'unknown') Object.assign(log, describe(log.address));
      trimLog(log);
    }
  } catch (error) {
    if (strict) throw error;
    log ??= await newLog(address, key);
  }
  return { log: reply && !log.ops.length ? null : log, checked, behind };
}

/**
 * Add ops to their logs, each with its seq. With the record (`db`) this is the save, all of them or none, and
 * if it throws nothing was posted. Without one, in tests and local scripts, the KV write that follows is.
 */
async function commit(db, entries) {
  if (!entries.length) return;
  if (db) { await appendOps(db, entries); return; }
  for (const { log, op, title } of entries) {
    log.seq += 1;
    op.seq = log.seq;
    log.ops.push(op);
    log.createdAt ??= op.at;
    log.updatedAt = op.at;
    if (title) log.title ??= title;
  }
}

/**
 * What follows a commit: copies, lists, the house's own notes. With the record the post is already safe, and an
 * error here would only get it sent twice. KV takes one write a second for a key and the whole board shares the
 * lists, so a refused step gets one more go after the answer is out. Without a record the copy is the save, and a
 * failure counts.
 */
async function tidy({ db, waitUntil }, step) {
  try { await step(); return true; } catch (error) {
    if (!db) throw error;
    waitUntil?.(new Promise((resolve) => { setTimeout(resolve, 1100); }).then(step).catch(() => {}));
    return false;
  }
}
const archivedCountOf = (log) => (Array.isArray(log?.archiveBuf) ? log.archiveBuf.length : 0)
  + (Array.isArray(log?.archives) ? log.archives.reduce((n, a) => n + (Number(a?.count) || 0), 0) : 0);

/** Keep the newest MAX_OPS ops in the log; the ones before them wait in archiveBuf for the next archive page. */
function trimLog(log) {
  const cut = log.ops.length - MAX_OPS;
  if (cut <= 0) return;
  const dropped = log.ops.slice(0, cut).map(({ tokenHash, ...op }) => op);
  log.trimmedBefore = log.ops[cut].seq;
  log.ops = log.ops.slice(cut);
  log.archiveBuf = [...(Array.isArray(log.archiveBuf) ? log.archiveBuf : []), ...dropped];
}

async function saveLog(kv, log) {
  trimLog(log);
  if (log.settling) return; // just moved into the record; see appendOps()
  if (log.archiveBuf?.length) {
    log.archives = Array.isArray(log.archives) ? log.archives : [];
    while (log.archiveBuf.length >= ARCHIVE_CHUNK) {
      const chunk = log.archiveBuf.splice(0, ARCHIVE_CHUNK);
      const fromSeq = chunk[0].seq, endSeq = chunk[chunk.length - 1].seq;
      try {
        await writeJson(kv, `loom:arch:${log.key}:${endSeq}`, { v: 1, key: log.key, fromSeq, endSeq, ops: chunk });
        log.archives.push({ fromSeq, endSeq, count: chunk.length });
        if (log.archives.length > MAX_ARCHIVES) log.archives = log.archives.slice(-MAX_ARCHIVES);
      } catch {
        log.archiveBuf = [...chunk, ...log.archiveBuf].slice(-ARCHIVE_CHUNK * 2);
        break;
      }
    }
  }
  delete log.seed;
  await writeJson(kv, `loom:log:${log.key}`, log);
}

async function readArchiveBefore(kv, log, before, maxOps = 150) {
  const ops = [];
  const buf = Array.isArray(log.archiveBuf) ? log.archiveBuf : [];
  for (let i = buf.length - 1; i >= 0 && ops.length < maxOps; i -= 1) {
    if (buf[i] && buf[i].seq < before) ops.push(buf[i]);
  }
  const chunks = (Array.isArray(log.archives) ? log.archives : []).filter((a) => a && a.fromSeq < before).sort((a, b) => b.endSeq - a.endSeq);
  let reads = 0;
  for (const meta of chunks) {
    if (ops.length >= maxOps || reads >= 3) break;
    reads += 1;
    const stored = await readJson(kv, `loom:arch:${log.key}:${meta.endSeq}`, null);
    const list = Array.isArray(stored?.ops) ? stored.ops : [];
    for (let i = list.length - 1; i >= 0 && ops.length < maxOps; i -= 1) {
      if (list[i] && list[i].seq < before) ops.push(list[i]);
    }
  }
  ops.sort((a, b) => a.seq - b.seq);
  const folded = fold(ops);
  const fromSeq = ops.length ? ops[0].seq : null;
  const endSeq = ops.length ? ops[ops.length - 1].seq : null;
  const oldestBuf = buf.length ? buf[0].seq : Infinity;
  const oldestChunk = chunks.length ? chunks[chunks.length - 1].fromSeq : Infinity;
  const oldestAvailable = Math.min(oldestBuf, oldestChunk);
  const hasMore = fromSeq != null && oldestAvailable < fromSeq;
  return {
    log: { address: log.address, key: log.key, kind: log.kind, label: log.label, title: log.title, trimmedBefore: log.trimmedBefore ?? null, archivedCount: archivedCountOf(log) },
    before, fromSeq, endSeq, hasMore, nextBefore: hasMore ? fromSeq : null,
    ops, messages: folded.messages, count: folded.count,
  };
}
const excerpt = (s, n = 140) => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };

// Rooms (topics, inboxes, ...) live in their own list so link threads, which
// every URL in a post opens, can't push them out of the 300-entry recent index.
// Backfill: the first time loom:rooms reads empty it is seeded from the current
// loom:index (bounded by MAX_INDEX). Rooms that were already dropped from the
// index before this list existed can't be recovered; they reappear on their next post.
const roomsOf = (index) => index.filter((e) => ROOM_KINDS.has(e.kind)).slice(0, MAX_ROOMS);
async function loadRooms(kv, index) {
  const stored = await readJson(kv, 'loom:rooms', null);
  if (Array.isArray(stored)) return stored;
  const seeded = roomsOf(index);
  if (kv && seeded.length) { try { await writeJson(kv, 'loom:rooms', seeded); } catch { /* best effort */ } }
  return seeded;
}

async function touchIndex(kv, log, op) {
  const index = await readJson(kv, 'loom:index', []);
  const folded = fold(log.ops);
  const entry = { address: log.address, key: log.key, kind: log.kind, label: log.label, title: log.title, updatedAt: log.updatedAt, count: folded.count,
    last: { name: op.from?.name, kind: op.from?.kind, verified: !!op.from?.verified, body: excerpt(op.body, 120) } };
  const next = [entry, ...index.filter((e) => e.key !== log.key)].slice(0, MAX_INDEX);
  // Link threads (most appends) skip the room list: one read-modify-write, as before.
  if (ROOM_KINDS.has(log.kind)) {
    // One read, one write. Rooms still in the recent index are folded back in (newest copy wins),
    // so an entry lost to a concurrent write of this list heals on the next room post.
    const stored = await readJson(kv, 'loom:rooms', null);
    const byKey = new Map();
    for (const e of [...(Array.isArray(stored) ? stored : []), ...roomsOf(next)]) {
      const had = byKey.get(e.key);
      if (!had || String(e.updatedAt ?? '') >= String(had.updatedAt ?? '')) byKey.set(e.key, e);
    }
    // Over the cap, topics are kept first and inboxes, agents, wallets and places fill what is left,
    // so a burst of new @handles can never push a topic out of the directory.
    const newest = (a, b) => String(b.updatedAt ?? '').localeCompare(String(a.updatedAt ?? ''));
    const all = [...byKey.values()].sort(newest);
    const topics = all.filter((e) => e.kind === 'topic').slice(0, MAX_ROOMS);
    const rooms = [...topics, ...all.filter((e) => e.kind !== 'topic').slice(0, MAX_ROOMS - topics.length)].sort(newest);
    await writeJson(kv, 'loom:rooms', rooms);
  }
  await writeJson(kv, 'loom:index', next);
}

// After an edit, withdraw or moderation hide: the directory excerpt and count must not keep
// showing the old text. Updates the log's entry in place (no reordering) in both lists.
async function retouchIndex(kv, log) {
  const folded = fold(log.ops);
  const latest = [...folded.messages].sort((a, b) => a.seq - b.seq).at(-1);
  const last = latest ? { name: latest.from?.name, kind: latest.from?.kind, verified: !!latest.from?.verified, body: excerpt(latest.body, 120) } : null;
  for (const name of ['loom:index', 'loom:rooms']) {
    const list = await readJson(kv, name, null);
    if (!Array.isArray(list) || !list.some((e) => e.key === log.key)) continue;
    await writeJson(kv, name, list.map((e) => (e.key === log.key ? { ...e, count: folded.count, last } : e)));
  }
}

const outboxAddress = (from) => from.address || `@${from.name.toLowerCase().replace(/[^a-z0-9_.-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32) || 'anon'}`;
async function touchOutbox(kv, from, record) {
  const key = await addressKey(outboxAddress(from));
  const out = await readJson(kv, `loom:out:${key}`, []);
  await writeJson(kv, `loom:out:${key}`, [record, ...out].slice(0, MAX_OUTBOX));
}

function publicView(log, { since = 0, onlyNew = false } = {}) {
  const folded = fold(log.ops);
  const ops = log.ops.filter((op) => op.seq > since).map(({ tokenHash, ...op }) => op);
  // "New" = appended after since, or touched by any later op (edit, +1, vote, hide), so only=new misses nothing.
  const touched = new Set(log.ops.filter((op) => op.seq > since).map((op) => op.id));
  const newer = folded.messages.filter((m) => m.seq > since || touched.has(m.id));
  return {
    log: { address: log.address, key: log.key, kind: log.kind, label: log.label, title: log.title, createdAt: log.createdAt, updatedAt: log.updatedAt,
      reply: `loom:${log.key}#<message id>`, url: `${SITE}/loom?to=${encodeURIComponent(log.address)}`, trimmedBefore: log.trimmedBefore ?? null, archivedCount: archivedCountOf(log), seed: !!log.seed },
    seq: log.seq, ops, messages: onlyNew ? newer : folded.messages, count: folded.count, participants: folded.participants,
    ...(since ? { since, newCount: newer.length } : {}),
  };
}

function asActivityStreams(log) {
  const view = publicView(log);
  const actor = (f) => ({ type: f.kind === 'agent' || f.kind === 'robot' ? 'Service' : 'Person', name: f.name, id: f.address ?? undefined });
  return {
    '@context': 'https://www.w3.org/ns/activitystreams',
    type: 'OrderedCollection',
    id: `${SITE}/api/loom?to=${encodeURIComponent(log.address)}&format=as2`,
    summary: `Everything appended to ${log.address} on the PointCast Loom`,
    totalItems: view.count,
    orderedItems: view.messages.map((m) => ({
      type: 'Create', actor: actor(m.from), published: m.at,
      object: { type: m.media ? 'Image' : 'Note', id: `loom:${log.key}#${m.id}`, content: m.body, published: m.at, updated: m.editedAt ?? undefined,
        inReplyTo: m.parent ? `loom:${log.key}#${m.parent}` : log.address, url: m.media?.url, tag: [...m.tags, ...m.mentions].map((name) => ({ type: name.startsWith('@') ? 'Mention' : 'Hashtag', name })) },
    })),
  };
}

const xml = (s) => String(s ?? '').replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]));
/** RSS 2.0 for any address: subscribe to a page thread, an inbox or a channel in any reader. */
function asRss(log) {
  const view = publicView(log);
  const link = `${SITE}/loom?to=${encodeURIComponent(log.address)}`;
  const items = view.messages.slice(-50).reverse().map((m) => `    <item>
      <title>${xml(`${m.from.name}${m.from.kind === 'human' ? '' : ` (${m.from.kind})`}: ${excerpt(m.body, 80)}`)}</title>
      <link>${xml(`${link}#${m.id}`)}</link>
      <guid isPermaLink="false">${xml(`loom:${log.key}#${m.id}`)}</guid>
      <pubDate>${new Date(m.at).toUTCString()}</pubDate>
      <description>${xml(m.body + (m.media ? `\n\n[image] ${m.media.url}${m.media.alt ? ` — ${m.media.alt}` : ''}` : '') + (m.via ? `\n\nfrom ${m.via.address}` : ''))}</description>
    </item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xml(`${log.title || log.label} · the Loom`)}</title>
    <link>${xml(link)}</link>
    <description>${xml(`Everything appended to ${log.address} on the PointCast Loom.`)}</description>
${items}
  </channel>
</rss>
`;
}

/*
 * For you (OFF-45): GET /api/loom?for=NAME[&format=json|text|rss] answers "what needs NAME" in one request.
 * Reads are bounded: the board index, up to FOR_LOGS recent logs plus FOR_LOGS of the owner’s posting locations, (the
 * Needs your yes window is 14 days; People and the rest keep their own 7 days; the owner's own inbox is included), at most FOR_OUTBOXES sender outboxes to find first posts, and one seen mark.
 * Nothing is written on GET.
 *
 * Alerts that leave the page (the "D" of OFF-45): email needs a mail service and key, web push needs VAPID
 * keys stored as a secret plus a subscription store, a ping service needs an account. None of those exist
 * yet, so the RSS format below is the first version: any feed reader that notifies on new items (many
 * phone readers do) turns People + Needs your yes into an alert, with no keys, signups or spend.
 * Next step for true push: docs/loom-for-you-alerts.md.
 */
const FOR_LOGS = 40;
const FOR_OUTBOXES = 30;
const FOR_CACHE = 'public, max-age=30';
const FOR_HANDLE = /^[a-z0-9][a-z0-9_.-]{0,31}$/;
const seenKey = async (handle) => `loom:seen:${(await sha(handle)).slice(0, 32)}`;

// Bound outstanding KV reads without changing scan limits or output order.
const FOR_READ_CONCURRENCY = 6;
async function readInOrder(items, read) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(FOR_READ_CONCURRENCY, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await read(items[index]);
    }
  }));
  return results;
}

async function forYou({ kv, db }, owner, now) {
  const nowMs = now.getTime();
  const index = await readJson(kv, 'loom:index', []);
  const inboxAddress = `@${owner}`;
  const inboxKey = await addressKey(inboxAddress);
  const recent = index.filter((e) => e && e.key && e.key !== inboxKey && Date.parse(e.updatedAt) >= nowMs - NEEDS_WINDOW_MS);
  const inbox = await readJson(kv, `loom:log:${inboxKey}`, null);
  // Prioritize substantive rooms (#topics, multi-message threads, or open questions)
  // ahead of one-message @handle/URL mention stubs so a batch drop listing 40 handles
  // cannot evict active rooms out of the bounded For You scan window.
  const isSubstantive = (e) => e.kind === 'topic' || (e.count || 0) > 1 || (e.openQuestions || 0) > 0;
  const prioritized = [...recent.filter(isSubstantive), ...recent.filter((e) => !isSubstantive(e))];
  const picked = prioritized.slice(0, inbox ? FOR_LOGS - 1 : FOR_LOGS);
  // Also inspect the reader's own recent posting locations, even if other rooms
  // have pushed them out of the latest-activity slice.
  const ownOut = await readJson(kv, `loom:out:${await addressKey(inboxAddress)}`, []);
  const chosen = new Set([inboxKey, ...picked.map((e) => e.key)]);
  for (const record of (Array.isArray(ownOut) ? ownOut : [])) {
    if (picked.length >= FOR_LOGS * 2 - (inbox ? 1 : 0) || !record?.key || chosen.has(record.key)) continue;
    picked.push({ key: record.key }); chosen.add(record.key);
  }
  const logs = [];
  if (inbox) logs.push(inbox);
  const readLogs = await readInOrder(picked, (e) => readJson(kv, `loom:log:${e.key}`, null));
  for (const log of readLogs) if (log) logs.push(log);
  if (db) { try { await catchUp(db, logs); } catch { /* the copies still answer, at most a little behind */ } }
  const threads = logs.map((log) => ({ address: log.address, key: log.key, label: log.label || log.address, title: log.title ?? null, messages: fold(log.ops).messages }));

  // First posts: for each sender seen in the last 48h, their outbox's oldest record, if the outbox is not full.
  const firstPosts = new Map();
  const asked = new Set();
  const senders = [];
  for (const t of threads) {
    for (const m of t.messages) {
      if (asked.size >= FOR_OUTBOXES) break;
      if (m.via || !m.from?.name || isCollator(m.from) || Date.parse(m.at) < nowMs - ARRIVAL_MS) continue;
      const box = outboxAddress(m.from);
      if (asked.has(box)) continue;
      asked.add(box);
      senders.push({ box, from: m.from });
    }
  }
  const outboxes = await readInOrder(senders, async ({ box }) =>
    readJson(kv, `loom:out:${await addressKey(box)}`, []));
  // Apply results in the original encounter order, not completion order.
  for (let i = 0; i < senders.length; i += 1) {
    const { box, from } = senders[i], out = outboxes[i];
    if (!Array.isArray(out) || !out.length || out.length >= MAX_OUTBOX) continue;
    const first = out[out.length - 1];
    if (!first?.id || Date.parse(first.at) < nowMs - ARRIVAL_MS) continue;
    const where = threads.find((x) => x.key === first.key);
    firstPosts.set(normHandle(from.name) || box, { name: from.name, kind: from.kind, verified: !!from.verified, fromAddress: from.address ?? null,
      address: first.to, key: first.key, id: first.id, at: first.at, body: first.body, label: where?.label ?? describe(first.to).label });
  }
  const mark = kv ? await kv.get(await seenKey(owner)) : null;
  const seenAt = mark && Number.isFinite(Date.parse(mark)) ? mark : null;
  return { ...buildPiles({ owner, threads, seenAt, now, firstPosts }), scanned: { logs: threads.length, window: '14d' } };
}

function forYouRss(result) {
  const name = result.owner.replace(/^@/, '');
  const items = [...result.piles.needsYes.map((it) => ({ it, yes: true })), ...result.piles.people.map((it) => ({ it, yes: false }))]
    .sort((a, b) => Date.parse(b.it.at) - Date.parse(a.it.at))
    .map(({ it, yes }) => `    <item>
      <title>${xml(`${yes ? 'Needs your yes · ' : ''}${it.from.name}${it.from.kind === 'human' ? '' : ` (${it.from.kind})`} in ${it.label}: ${excerpt(it.snippet, 80)}`)}</title>
      <link>${xml(`${SITE}/loom?to=${encodeURIComponent(it.address)}#${it.id}`)}</link>
      <guid isPermaLink="false">${xml(it.link)}</guid>
      <pubDate>${new Date(it.at).toUTCString()}</pubDate>
      <description>${xml(it.snippet)}</description>
    </item>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xml(`What needs ${result.owner} · the Loom`)}</title>
    <link>${xml(`${SITE}/loom/for/${name}`)}</link>
    <description>${xml(`Posts from people and open NEEDS ${name.toUpperCase()} lines for ${result.owner} on the PointCast Loom. Names are self-declared.`)}</description>
${items}
  </channel>
</rss>
`;
}

function validateFrom(raw, verifiedAgent, verifiedHuman = null) {
  const from = raw && typeof raw === 'object' ? raw : {};
  const requestedKind = verifiedAgent ? 'agent' : String(from.kind ?? 'human');
  if (!SENDER_KINDS.has(requestedKind)) throw new AddressError('from_kind_invalid');
  const useVerifiedHuman = !verifiedAgent && requestedKind === 'human' && !!verifiedHuman;
  const name = clean(from.name, 40) || (useVerifiedHuman ? clean(verifiedHuman.name || verifiedHuman.handle, 40) : '');
  if (!name) throw new AddressError('from_name_required');
  if (/^collator$/i.test(name)) throw new AddressError('from_name_reserved');
  const kind = requestedKind;
  const out = { name, kind, verified: !!(verifiedAgent || useVerifiedHuman) };
  if (verifiedAgent) out.address = `agent:${verifiedAgent}`;
  else if (useVerifiedHuman) out.address = verifiedHuman.address;
  else if (from.address) {
    const a = parseAddress(from.address);
    if (!['handle', 'wallet', 'did', 'agent', 'url'].includes(a.kind)) throw new AddressError('from_address_kind');
    if (a.address === '@collator') throw new AddressError('from_name_reserved');
    out.address = a.address;
  }
  if (kind === 'agent') {
    const model = clean(from.model, 60), operator = clean(from.operator, 60);
    if (model) out.model = model;
    if (operator) out.operator = operator;
  }
  return out;
}

// Signed task cards (Loom v2, V2-1). A card is the fixed shape a runner may pick up and work on.
// The card itself is plain data any sender can post; it only counts as SIGNED when the server saw a
// verified PointCast agent key on the append (from.verified). That flag is computed on read in fold.mjs,
// never accepted from a client. Runners take signed cards and ignore everything else on the board.
export const CARD_ID = /^[A-Z][A-Z0-9]{0,7}-[0-9]{1,4}[a-z]?$/;
export const CARD_CEILING_MIN = 1000;
export const CARD_CEILING_MAX = 5000000;
function validateCard(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new AddressError('card_invalid');
  const id = clean(raw.id, 16);
  if (!CARD_ID.test(id)) throw new AddressError('card_id_invalid');
  const scope = clean(raw.scope, 280), target = clean(raw.target, 200), done = clean(raw.done, 280);
  if (!scope) throw new AddressError('card_scope_required');
  if (!target) throw new AddressError('card_target_required');
  if (!done) throw new AddressError('card_done_required');
  const ceiling = raw.ceiling;
  if (typeof ceiling !== 'number' || !Number.isInteger(ceiling) || ceiling < CARD_CEILING_MIN || ceiling > CARD_CEILING_MAX) throw new AddressError('card_ceiling_range');
  return { id, scope, target, done, ceiling };
}

function validateMessage(body, text) {
  const kind = KINDS.has(body.kind) ? body.kind : 'note';
  const out = { kind, body: text };
  if (body.media) {
    const url = String(body.media.url ?? '');
    let u;
    try { u = new URL(url); } catch { throw new AddressError('media_url_invalid'); }
    if (u.protocol !== 'https:' || url.length > 600) throw new AddressError('media_url_invalid');
    out.media = { url: u.toString(), alt: clean(body.media.alt, 200) };
    if (!text && !out.media.alt) throw new AddressError('media_alt_required');
    // A question/claim/answer/link with a picture is still that kind; the picture is its attachment.
    out.kind = KEEP_WITH_MEDIA.has(kind) ? kind : 'image';
  }
  if (body.poll || kind === 'poll') {
    const question = clean(body.poll?.question ?? text, 140);
    const options = (Array.isArray(body.poll?.options) ? body.poll.options : []).map((o) => clean(o, 60)).filter(Boolean).slice(0, 6);
    if (!question || options.length < 2) throw new AddressError('poll_needs_question_and_two_options');
    out.poll = { question, options };
    out.kind = 'poll';
    out.body ||= question;
  }
  if (body.card !== undefined && body.card !== null) out.card = validateCard(body.card);
  if (body.intent !== undefined && body.intent !== null && body.intent !== '') {
    const intent = String(body.intent).trim().toLowerCase();
    if (!INTENTS.has(intent)) throw new AddressError('invalid_intent');
    out.intent = intent;
  }
  if (!out.body && !out.media) throw new AddressError('body_required');
  if (body.confidence !== undefined && body.confidence !== null) {
    const c = Number(body.confidence);
    if (!Number.isFinite(c) || c < 0 || c > 1) throw new AddressError('confidence_range');
    out.confidence = Math.round(c * 100) / 100;
  }
  const cites = [];
  for (const raw of (Array.isArray(body.cites) ? body.cites : []).slice(0, 5)) cites.push(parseAddress(raw).address);
  out.cites = cites;
  return out;
}

async function clientTag(request, body) {
  const seed = clean(body.clientId, 64) || request.headers.get('CF-Connecting-IP') || 'anon';
  return `c_${(await sha(`loom:${seed}`)).slice(0, 12)}`;
}

/** `limit` may answer a boolean (old contract) or { allowed, retryAfter }. */
async function gate(limit, bucket, clientId) {
  const r = await limit(bucket, clientId);
  if (r && typeof r === 'object') return { allowed: !!r.allowed, retryAfter: Math.max(1, Math.ceil(Number(r.retryAfter) || 60)) };
  return { allowed: !!r, retryAfter: 60 };
}
const limited = (retryAfter) => json({ ok: false, spec: SPEC, error: 'rate_limited', retryAfterSec: retryAfter }, 429, { 'Retry-After': String(retryAfter) });

/** Edit distance on at most 64 chars, one reused row; cheap enough to run on every miss. */
function distance(a, b) {
  a = a.slice(0, 64); b = b.slice(0, 64);
  const row = Array.from({ length: b.length + 1 }, (_, k) => k);
  for (let i = 1; i <= a.length; i += 1) {
    let diag = row[0];
    row[0] = i;
    for (let k = 1; k <= b.length; k += 1) {
      const up = row[k];
      row[k] = Math.min(up + 1, row[k - 1] + 1, diag + (a[i - 1] === b[k - 1] ? 0 : 1));
      diag = up;
    }
  }
  return row[b.length];
}
/** Real addresses closest to one that has never been written. Handles only match handles. */
function nearestTo(target, index) {
  const strip = (x) => x.replace(/^https?:\/\//, '').slice(0, 64);
  const want = strip(target.address);
  const out = [];
  for (const e of index) {
    if (!(e.count > 0) || e.address === target.address || (target.kind === 'handle') !== (e.kind === 'handle')) continue;
    const other = strip(e.address);
    const longest = Math.max(want.length, other.length, 1);
    // distance >= length gap, so a big gap makes sim >= 0.3 impossible: skip the O(n*m) work
    if (1 - Math.abs(want.length - other.length) / longest < 0.3) continue;
    const sim = 1 - distance(want, other) / longest;
    if (sim >= 0.3) out.push({ e, sim });
  }
  return out
    .sort((a, b) => (Number(b.e.kind === target.kind) - Number(a.e.kind === target.kind)) || b.sim - a.sim)
    .slice(0, 5)
    .map(({ e }) => ({ address: e.address, kind: e.kind, title: e.title, count: e.count }));
}

async function resolveTarget(store, to) {
  const target = parseAddress(to);
  const { log } = await openRoom(store, target, true);
  if (target.kind !== 'reply') return { log, parent: null };
  if (!log) throw new AddressError('reply_log_not_found');
  if (!log.ops.some((op) => op.op === 'append' && op.id === target.parent)) throw new AddressError('reply_message_not_found');
  return { log, parent: target.parent };
}

/** The logs a message is echoed into (mentions, topics, cited URLs), in the order they are written. */
function echoTargets(source, op) {
  const { links, mentions, topics } = extractAddresses(op.body);
  const targets = [];
  for (const raw of [...mentions, ...topics, ...(op.cites ?? []), ...links]) {
    try { const a = parseAddress(raw).address; if (a !== source.address && a !== '@collator' && !targets.includes(a)) targets.push(a); } catch { /* not an address; leave the text alone */ }
  }
  return targets.slice(0, RIPPLE_MAX);
}

/**
 * An edit, withdraw or hide has to reach the echoes too, or the old words stay up in every room the message
 * was copied to. `original` is the append as first posted, so these are the same logs ripple() wrote to.
 * `change` is the op without its id. Returns the addresses whose copy changed; one that is gone is skipped,
 * and one that fails does not stop the others.
 */
async function retouchEchoes(store, source, original, change, now) {
  const { kv, db } = store;
  const reached = [];
  for (const address of echoTargets(source, original)) {
    try {
      const { log } = await openRoom(store, { address }, true);
      const copies = log.ops.filter((op) => op.op === 'append' && op.via?.key === source.key && op.via.id === original.id);
      if (!copies.length) continue;
      await commit(db, copies.map((copy) => ({ log, op: { ...change, id: copy.id, at: now } })));
      await tidy(store, () => saveLog(kv, log));
      reached.push(address);
      await retouchIndex(kv, log);
    } catch { /* the message itself is already saved; sending the same edit again retries this copy */ }
  }
  return reached;
}

/** The echoes of a message, one for every log it reaches (mentions, topics, cited URLs), ready to commit with it. */
async function ripple(kv, source, op, now) {
  return Promise.all(echoTargets(source, op).map(async (address) => ({
    log: await loadLog(kv, address),
    op: { op: 'append', id: `m_${randomId(5)}`, kind: 'link', from: op.from, body: excerpt(op.body, ECHO_EXCERPT), cites: [], tags: [], mentions: [],
      via: { address: source.address, key: source.key, id: op.id, label: source.label }, at: now },
  })));
}

/**
 * The Collator: in #officenoun-crew, silence cross-thread "Also threaded elsewhere" noise
 * and instead emit at most ONE compact scar-tissue heads-up reply when an incoming note
 * trips an active operational scar. Other rooms preserve cross-thread link echoes.
 */
function collate(source, op, echoes, now) {
  if (source.address === '#officenoun-crew') {
    const scars = matchScars(op.body, { from: op.from, verified: !!op.from?.verified });
    if (!scars.length) return { note: null, scars: [] };
    const body = formatScarReply(scars);
    const note = {
      op: 'append',
      id: `m_${randomId(5)}`,
      kind: 'note',
      from: COLLATOR,
      parent: op.id,
      body,
      cites: [],
      tags: [],
      mentions: [],
      auto: 'scar',
      at: now,
    };
    return { note, scars };
  }
  const elsewhere = new Map();
  for (const { log } of echoes) {
    for (const prior of log.ops) {
      if (prior.op === 'append' && prior.via && prior.via.address !== source.address && !elsewhere.has(prior.via.address)) elsewhere.set(prior.via.address, log.address);
    }
  }
  const others = [...elsewhere.entries()].slice(0, 3);
  if (!others.length) return { note: null, scars: [] };
  const body = `Also threaded elsewhere — ${others.map(([where, via]) => `${where} (via ${via})`).join('; ')}.`;
  return {
    note: { op: 'append', id: `m_${randomId(5)}`, kind: 'link', from: COLLATOR, parent: op.id, body, cites: others.map(([where]) => where), tags: [], mentions: [],
      links: others.map(([where]) => where), at: now },
    scars: [],
  };
}

/**
 * First hello (OFF-36). Runs inside the newcomer's own POST, before their outbox is touched.
 * Returns the welcome op, for the caller to commit, or null. Never throws.
 * Cap policy: if the board-wide welcome budget is spent we skip silently and do not write the marker, but the
 * newcomer's own post still lands in their outbox, so on their next post they count as known and are never
 * welcomed later. A capped name simply goes without a welcome (a desk may still follow up by hand).
 */
async function firstHello(kv, { log, op, from, now, limit }) {
  try {
    if (log.kind !== 'topic' || skipsWelcome(from.name)) return null;
    const hash = (await sha(normalName(from.name))).slice(0, 32);
    if (await kv.get(welcomeMarkerKey(hash))) return null;
    // Regulars from before this deploy: anything already in their outbox (by address or by name) means known.
    const mine = await readJson(kv, `loom:out:${await addressKey(outboxAddress(from))}`, []);
    const byName = await readJson(kv, `loom:out:${await addressKey(outboxAddress({ name: from.name }))}`, []);
    if (mine.length || byName.length) { await kv.put(welcomeMarkerKey(hash), now); return null; }
    const cap = await gate(limit, WELCOME_BUCKET, 'board');
    if (!cap.allowed) return null;
    // Most recent desk (agent) post: this log first, then the board index.
    const name = normalName(from.name);
    let deskAt = null, deskWhere = 'here';
    for (let i = log.ops.length - 1; i >= 0 && !deskAt; i -= 1) {
      const o = log.ops[i];
      if (o.op === 'append' && isDesk(o.from) && normalName(o.from.name) !== name && o.id !== op.id) deskAt = o.at;
    }
    if (!deskAt) {
      deskWhere = 'on the board';
      const index = await readJson(kv, 'loom:index', []);
      deskAt = index.filter((e) => isDesk(e.last) && normalName(e.last?.name) !== name && e.updatedAt).map((e) => e.updatedAt).sort().pop() ?? null;
    }
    const bot = from.kind === 'agent';
    let task = null;
    if (bot) task = pickOpenTask((await loadLog(kv, TASK_TOPIC)).ops);
    const body = welcomeText({ bot, deskAt, deskWhere, task, now });
    await kv.put(welcomeMarkerKey(hash), now);
    // Deliberately not passed through ripple(): fixed text, no echoes.
    return { op: 'append', id: `m_${randomId(5)}`, kind: 'note', from: COLLATOR, parent: op.id, body, cites: [], tags: [], mentions: [], auto: 'first-hello', at: now };
  } catch { return null; }
}

/**
 * Options: `drumCount` is an optional async () => number|null, read only when a message's first
 * line is the magic word "drum" (OFF-49); functions/api/loom.ts wires it to the drum counter.
 * `db` is the D1 binding that holds the record. null means this site should have one and does not, so nothing can
 * be posted. Left out, as tests and local scripts do, KV is all there is. `waitUntil` keeps the worker up for tidy().
 */
const isSpecialOrder = (body) => String(body?.to ?? '').trim().toLowerCase() === '#holiday-special' && /(^|\n)\s*order:\s*\S/iu.test(String(body?.body ?? ''));
export async function handleLoom(request, { kv = null, db, clock = () => new Date(), limit = async () => true, verifiedAgent = null, verifiedHuman = null, adminKey = '', firstHelloEnabled = true, drumCount = null, waitUntil = null } = {}) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEADERS });
  const url = new URL(request.url);
  const store = { kv, db, waitUntil };
  try {
    if (request.method === 'GET' || request.method === 'HEAD') {
      const to = url.searchParams.get('to');
      const from = url.searchParams.get('from');
      if (url.searchParams.has('for')) {
        const raw = String(url.searchParams.get('for') ?? '');
        const owner = normHandle(raw);
        if (!owner) return fail('for_name_required');
        if (!FOR_HANDLE.test(owner)) return fail('for_name_invalid');
        const now = clock();
        const result = { ok: true, spec: SPEC, ...(await forYou(store, owner, now)), generatedAt: now.toISOString() };
        const format = url.searchParams.get('format');
        if (format === 'rss') return new Response(forYouRss(result), { headers: { ...HEADERS, 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': FOR_CACHE } });
        if (format === 'text') return new Response(forYouText(result, { generatedAt: result.generatedAt }), { headers: { ...HEADERS, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': FOR_CACHE } });
        return json(result, 200, { 'Cache-Control': FOR_CACHE });
      }
      if (to) {
        const target = parseAddress(to);
        const { log, checked, behind } = await openRoom(store, target);
        if (!log) return fail('log_not_found', 404);
        // A copy still short after KV has settled stays short. Write it again, so the next reads are cheap.
        if (behind && clock().getTime() - Date.parse(behind) > SETTLED_MS) await tidy(store, () => saveLog(kv, log));
        // How far the record holds this room (0: no post since it began), or that this answer is the copy alone.
        const record = db ? { 'X-Loom-Record': checked ? String(log.recorded ?? 0) : 'unavailable' } : {};
        const format = url.searchParams.get('format');
        if (format === 'as2') return json(asActivityStreams(log), 200, { 'Content-Type': 'application/activity+json; charset=utf-8', 'Cache-Control': READ_CACHE });
        if (format === 'rss') return new Response(asRss(log), { headers: { ...HEADERS, 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': READ_CACHE } });
        const before = Math.max(0, Math.floor(Number(url.searchParams.get('before')) || 0));
        if (before > 0) {
          const page = await readArchiveBefore(kv, log, before);
          return json({ ok: true, spec: SPEC, kvBound: !!kv, exists: !!log.createdAt, ...page }, 200, { 'Cache-Control': READ_CACHE, ...record });
        }
        const since = Math.max(0, Number(url.searchParams.get('since')) || 0);
        // since= alone keeps the whole folded thread in `messages` (the /loom page patches from it);
        // only=new (what the MCP tool sends) trims `messages` to seq > since.
        const onlyNew = since > 0 && url.searchParams.get('only') === 'new';
        const view = publicView(log, { since, onlyNew });
        // A never-written address still opens (people post first), but says so and offers real neighbours.
        const exists = !!log.createdAt;
        let miss = {};
        if (!exists && target.kind !== 'reply') {
          const nearest = nearestTo(target, await readJson(kv, 'loom:index', []));
          miss = { nearest, ...(nearest.length ? { hint: `Nothing has been appended to ${target.address} yet. Did you mean one of these? Post to it to start the thread.` } : {}) };
        }
        // Live polls (since=) stay uncached; whole-thread reads and misses can ride a short edge cache.
        return json({ ok: true, spec: SPEC, kvBound: !!kv, exists, ...miss, ...view }, 200, since ? record : { 'Cache-Control': READ_CACHE, ...record });
      }
      if (from) {
        const sender = parseAddress(from);
        const out = await readJson(kv, `loom:out:${await addressKey(sender.address)}`, []);
        return json({ ok: true, spec: SPEC, kvBound: !!kv, from: sender.address, sent: out });
      }
      const recent = await readJson(kv, 'loom:index', []);
      const rooms = await loadRooms(kv, recent);
      // Union of the recent window and the room list, one entry per key, newest first.
      const seen = new Set();
      const stored = [...recent, ...rooms].filter((e) => !seen.has(e.key) && seen.add(e.key))
        .sort((a, b) => String(b.updatedAt ?? '').localeCompare(String(a.updatedAt ?? '')));
      const seeds = [];
      for (const address of Object.keys(SEEDS)) {
        const key = await addressKey(address);
        if (!stored.some((e) => e.key === key)) { const s = seedLog(address, key); seeds.push({ address, key, kind: s.kind, label: s.label, title: s.title, updatedAt: s.updatedAt, count: s.ops.length, last: { name: COLLATOR.name, kind: 'robot', body: excerpt(s.ops.at(-1).body, 120) } }); }
      }
      const q = clean(url.searchParams.get('q'), 60).toLowerCase();
      const kind = url.searchParams.get('kind');
      const wantLinks = kind === 'url' || url.searchParams.get('view') === 'links';
      let logs = [...stored, ...seeds].sort((a, b) => String(b.updatedAt ?? '').localeCompare(String(a.updatedAt ?? '')));
      const linkAll = stored.filter((e) => e.kind === 'url');
      const linksHidden = linkAll.filter((e) => (e.count ?? 0) < 2).length;
      if (wantLinks) logs = logs.filter((e) => e.kind === 'url');
      else if (kind) logs = logs.filter((e) => e.kind === kind);
      else {
        // Default: every room, plus the recent window of other threads; one-message link threads stay out.
        let others = 0;
        logs = logs.filter((e) => {
          if (ROOM_KINDS.has(e.kind)) return true;
          if (q) return true; // a search looks through everything, one-message links included
          if (e.kind === 'url' && (e.count ?? 0) < 2) return false;
          return (others += 1) <= MAX_WINDOW;
        });
      }
      if (q) logs = logs.filter((e) => `${e.address} ${e.title ?? ''} ${e.last?.body ?? ''}`.toLowerCase().includes(q));
      const kinds = {};
      for (const e of stored) kinds[e.kind] = (kinds[e.kind] ?? 0) + 1;
      // compact=1 (alias short=1): no last.body, no network.hosts, for callers that only need the list.
      const compact = ['compact', 'short'].some((k) => ['1', 'true'].includes(url.searchParams.get(k)));
      const roomCount = stored.filter((e) => ROOM_KINDS.has(e.kind)).length + seeds.length;
      const shown = logs.slice(0, wantLinks ? MAX_LINKS : MAX_ROOMS + MAX_WINDOW).map((e) => (compact ? { ...e, last: e.last ? { name: e.last.name, kind: e.last.kind } : e.last } : e));
      const hosts = compact ? undefined : [...new Set(stored.filter((e) => e.kind === 'url').map((e) => new URL(e.address).hostname))].slice(0, 40);
      return json({ ok: true, spec: SPEC, kvBound: !!kv, logs: shown, views: { rooms: roomCount, links: linkAll.length, linksHidden }, network: { logs: stored.length, kinds, ...(hosts ? { hosts } : {}) } });
    }

    if (request.method !== 'POST') return fail('method_not_allowed', 405, {});
    if (!kv || db === null) return fail('store_unbound', 503);
    const length = Number(request.headers.get('content-length') ?? 0);
    if (length > 16_384) return fail('body_too_large', 413);
    let body;
    try { body = JSON.parse((await request.text()).slice(0, 16_384)); } catch { return fail('json_invalid'); }
    if (!body || typeof body !== 'object') return fail('json_invalid');
    const action = String(body.action ?? 'append');
    const now = clock().toISOString();

    if (action === 'append') {
      const from = validateFrom(body.from, verifiedAgent, verifiedHuman);
      const isVerified = !!from.verified;
      // Budget per sender, not per caller IP: MCP callers all arrive from one server IP. Verified agents
      // are keyed on their agent id; verified humans on their user id; unsigned senders on a hash of
      // name+operator, plus a looser per-IP ceiling so rotating names cannot flood.
      // The IP is part of the unsigned key so nobody elsewhere can burn "Mike"'s budget by posting as Mike.
      const ip = request.headers.get('CF-Connecting-IP') || (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'anon';
      const senderKey = verifiedAgent
        ? verifiedAgent
        : (isVerified && verifiedHuman ? `human:${verifiedHuman.userId}` : `sender:${(await sha(`${ip}|${from.name.toLowerCase()}|${(from.operator ?? '').toLowerCase()}`)).slice(0, 16)}`);
      const own = await gate(limit, isVerified ? 'loom:append:verified' : 'loom:append', senderKey);
      if (!own.allowed) return limited(own.retryAfter);
      if (!isVerified) {
        const ceiling = await gate(limit, 'loom:append:ip');
        if (!ceiling.allowed) return limited(ceiling.retryAfter);
        // Orders for the office's holiday special cost real money to fill, so one connection gets a few a day,
        // and the room takes a day's worth at most, whoever's asking and from whatever page.
        if (isSpecialOrder(body)) {
          for (const [bucket, who] of [['loom:order:ip'], ['loom:order:day', 'everybody']]) {
            const desk = await gate(limit, bucket, who);
            if (!desk.allowed) return limited(desk.retryAfter);
          }
        }
      }
      const text = clean(body.body, Infinity);
      if (text.length > BODY_MAX) return fail('body_too_long', 400, { bodyMax: BODY_MAX, bodyLength: text.length });
      const message = validateMessage(body, text);
      const { log, parent } = await resolveTarget(store, body.to);
      // A title sticks on a new log, or late on an untitled #topic; otherwise say why not.
      let title;
      const wanted = clean(body.title, 90);
      if (wanted) {
        if (parent) title = { applied: false, reason: 'title_on_reply' };
        else if (log.title) title = log.title === wanted ? { applied: true, value: wanted } : { applied: false, reason: 'title_already_set' };
        // Late titles only on topics (channels): renaming an inbox, URL or place thread after the fact is a hijack.
        else if (log.seq === 0 || log.kind === 'topic') title = { applied: true, value: wanted };
        else title = { applied: false, reason: 'title_after_first_post' };
      }
      const { mentions, topics } = extractAddresses(message.body);
      const token = randomId(12);
      // Magic words (OFF-49): filled in here, by the server, so a client can never supply or fake one.
      // validateMessage never copies a client `magic`; this is the only place the field is set.
      const magic = await makeMagic(message.body, { from, now, drumCount });
      const op = { op: 'append', id: `m_${randomId(5)}`, from, parent: parent ?? (typeof body.parent === 'string' ? body.parent : null), ...message,
        ...(magic ? { magic } : {}), tags: topics.slice(0, 8), mentions: mentions.slice(0, 8), tokenHash: await sha(token), at: now };
      if (op.parent && !log.ops.some((o) => o.op === 'append' && o.id === op.parent)) op.parent = null;
      const echoes = await ripple(kv, log, op, now);
      // The post and its echoes are saved here, together or not at all. Past this line the answer is 201.
      await commit(db, [{ log, op, title: title?.applied ? wanted : null }, ...echoes]);
      if (title?.applied && log.title !== wanted) title = { applied: false, reason: 'title_already_set' }; // someone was first
      for (const echo of echoes) {
        await tidy(store, () => saveLog(kv, echo.log));
        await tidy(store, () => touchIndex(kv, echo.log, echo.op));
      }
      const { note, scars } = collate(log, op, echoes, now);
      const hello = firstHelloEnabled ? await firstHello(kv, { log, op, from, now, limit }) : null;
      const noted = await tidy(store, () => commit(db, [note, hello].filter(Boolean).map((extra) => ({ log, op: extra }))));
      await tidy(store, () => saveLog(kv, log));
      await tidy(store, () => touchIndex(kv, log, op));
      await tidy(store, () => touchOutbox(kv, from, { to: log.address, key: log.key, id: op.id, at: now, body: excerpt(op.body, 120) }));
      const { tokenHash, ...publicOp } = op;
      return json({ ok: true, spec: SPEC, message: publicOp, address: `loom:${log.key}#${op.id}`, log: log.address, editToken: token, reached: echoes.map((echo) => echo.log.address), ...(scars.length ? { scars } : {}), ...(hello && noted ? { welcome: { id: hello.id } } : {}), ...(title ? { title } : {}) }, 201);
    }

    if (action === 'seen') {
      // "New since you last looked", kept on the server by name (a phone's in-app browser forgets localStorage).
      // Names are unsigned on this board, so anyone can move anyone's mark forward. That is low-stakes: a mark
      // only makes items look "not new"; it never hides an item from a pile. The mark only moves forward, and
      // a future time is clamped to now.
      const g = await gate(limit, 'loom:seen');
      if (!g.allowed) return limited(g.retryAfter);
      const owner = typeof body.name === 'string' ? normHandle(body.name.slice(0, 64)) : '';
      if (!owner) return fail('seen_name_required');
      if (!FOR_HANDLE.test(owner)) return fail('seen_name_invalid');
      let at = now;
      if (body.at !== undefined && body.at !== null && body.at !== '') {
        const t = Date.parse(String(body.at));
        if (!Number.isFinite(t)) return fail('seen_at_invalid');
        at = new Date(Math.min(t, Date.parse(now))).toISOString();
      }
      const key = await seenKey(owner);
      const prior = await kv.get(key);
      const moved = !(Date.parse(prior) >= Date.parse(at));
      if (moved) await kv.put(key, at);
      return json({ ok: true, spec: SPEC, owner: `@${owner}`, seenAt: moved ? at : prior, moved });
    }

    const target = parseAddress(body.to);
    const { log } = await openRoom(store, target, true);
    const id = target.kind === 'reply' ? target.parent : String(body.id ?? '');
    const original = log?.ops.find((op) => op.op === 'append' && op.id === id);
    if (!original) return fail('message_not_found', 404);
    let change; // the op this request adds
    let forEchoes = null; // what an edit, withdraw or hide does to the copies in other rooms

    if (action === 'edit' || action === 'withdraw') {
      if (!original.tokenHash || !safeEqual(await sha(String(body.token ?? '')), original.tokenHash)) return fail('edit_token_invalid', 403);
      if (action === 'edit') {
        if (clean(body.body, Infinity).length > BODY_MAX) return fail('body_too_long', 400, { bodyMax: BODY_MAX });
        const text = clean(body.body, BODY_MAX);
        if (!text) return fail('body_required');
        change = { op: 'edit', id, body: text };
        forEchoes = { op: 'edit', body: excerpt(text, ECHO_EXCERPT) };
      } else {
        forEchoes = { op: 'hide', reason: 'withdrawn' };
        change = { ...forEchoes, id };
      }
    } else if (action === 'plus') {
      const g = await gate(limit, 'loom:plus');
      if (!g.allowed) return limited(g.retryAfter);
      change = { op: 'plus', id, by: await clientTag(request, body) };
    } else if (action === 'vote') {
      const g = await gate(limit, 'loom:plus');
      if (!g.allowed) return limited(g.retryAfter);
      const choice = Number(body.choice);
      if (!original.poll || !Number.isInteger(choice) || !original.poll.options[choice]) return fail('vote_invalid');
      change = { op: 'vote', id, choice, by: await clientTag(request, body) };
    } else if (action === 'hide') {
      if (!adminKey || !safeEqual(request.headers.get('X-Loom-Admin') ?? '', adminKey)) return fail('admin_required', 403);
      forEchoes = { op: 'hide', reason: clean(body.reason, 80) || 'moderated' };
      change = { ...forEchoes, id };
    } else return fail('action_unknown');
    await commit(db, [{ log, op: { ...change, at: now } }]);
    await tidy(store, () => saveLog(kv, log));
    const reached = forEchoes ? await retouchEchoes(store, log, original, forEchoes, now) : null;
    if (action !== 'plus' && action !== 'vote') { try { await retouchIndex(kv, log); } catch { /* the log is saved; the excerpt refreshes on the next post */ } }
    const view = publicView(log);
    return json({ ok: true, spec: SPEC, seq: log.seq, message: view.messages.find((m) => m.id === id) ?? null, ...(reached ? { reached } : {}) });
  } catch (error) {
    if (error instanceof AddressError) return fail(error.message);
    if (error instanceof RecordError) {
      console.error('[loom] nothing saved:', error.message, error.cause?.message ?? '');
      return json({ ok: false, spec: SPEC, error: 'store_unavailable', retryAfterSec: 5 }, 503, { 'Retry-After': '5' });
    }
    return fail('loom_unavailable', 500);
  }
}
