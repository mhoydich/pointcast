/**
 * The Loom's record: every op, one row each, in D1 (AUTH_DB). A post is saved once its row is in here.
 *
 * A room's log is also one KV value, and on its own that loses posts. A KV read can be a minute old or more
 * in another city, and KV has no "write only if nobody else has". Two posts to one room inside that minute
 * both started from the same old log and took the same seq, and the later save erased the earlier post after
 * its sender had been told 201 (#officenoun-crew, 2026-12-23, seq 606 and 615).
 *
 * D1 runs one transaction at a time, so the INSERT below hands out the next seq itself and no two ops in a
 * room can share one. The KV log stays as the copy that reads start from. `recorded` on a copy is the seq up
 * to which it matches the record: a read asks for the rows after it, usually none, and every post writes the
 * copy again, complete. So it never matters which copy lands last in KV.
 *
 * Nothing to run by hand. The first post makes the table, and a room from before moves in with its next post,
 * every seq and id as it was. Without this file the old code reads the same KV logs; posts made meanwhile
 * move in the same way once it is back.
 */

/** Keep in step with migrations/auth/0037_loom_ops.sql, which is there to read, not to run. */
export const SCHEMA = `CREATE TABLE IF NOT EXISTS loom_ops (
  log_key TEXT NOT NULL,
  seq INTEGER NOT NULL,
  uid TEXT NOT NULL,
  address TEXT NOT NULL,
  title TEXT,
  op TEXT NOT NULL,
  PRIMARY KEY (log_key, seq),
  UNIQUE (log_key, uid)
)`;

// ?2 is the highest seq in the copy, so a room carries on from where it was. NOT EXISTS makes sending the
// same op twice harmless, which is what lets save() try again after an answer that never came.
const ADD = `INSERT INTO loom_ops (log_key, seq, uid, address, title, op)
  SELECT ?1, MAX(?2, COALESCE((SELECT MAX(seq) FROM loom_ops WHERE log_key = ?1), 0)) + 1, ?3, ?4, ?5, ?6
  WHERE NOT EXISTS (SELECT 1 FROM loom_ops WHERE log_key = ?1 AND uid = ?3)`;

// Ops a copy has from before the record (or from while it was turned off) go in at the seq they have...
const MOVE_IN = `INSERT OR IGNORE INTO loom_ops (log_key, seq, uid, address, title, op)
  SELECT ?1, value ->> 's', value ->> 'u', ?2, value ->> 't', value ->> 'o' FROM json_each(?3)`;
// ...and one whose seq already belongs to another op goes to the end instead. Nothing is dropped.
const MOVE_IN_REST = `INSERT INTO loom_ops (log_key, seq, uid, address, title, op)
  SELECT ?1, (SELECT MAX(seq) FROM loom_ops WHERE log_key = ?1) + ROW_NUMBER() OVER (ORDER BY value ->> 's'),
    value ->> 'u', ?2, value ->> 't', value ->> 'o'
  FROM json_each(?3) WHERE value ->> 'u' NOT IN (SELECT uid FROM loom_ops WHERE log_key = ?1)`;

// One question for any number of rooms: [[key, after], ...]. CROSS JOIN keeps the rooms on the outside, so each
// is one step into the primary key and a room with nothing new costs next to nothing.
export const ROWS_AFTER = `SELECT o.log_key, o.seq, o.uid, o.address, o.title, o.op
  FROM json_each(?1) AS want CROSS JOIN loom_ops AS o
    ON o.log_key = want.value ->> 0 AND o.seq > want.value ->> 1
  ORDER BY o.log_key, o.seq`;

/** Cloudflare says a KV write can take 60 seconds or more to show everywhere. After this long it has. */
export const SETTLED_MS = 2 * 60_000;
const READ_WAIT_MS = 2500;
const TRIES = 4;
const RETRY_FOR_MS = 6000;
const CHUNK_CHARS = 500_000; // D1 takes 2 MB in one value; a character is at most 3 bytes

/** The record could not be asked, or did not confirm. */
export class RecordError extends Error {}

const noTableYet = (error) => /no such table/i.test(String(error?.message));
const pause = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
const rowsAfter = (db, logs) => db.prepare(ROWS_AFTER).bind(JSON.stringify(logs.map((log) => [log.key, log.recorded ?? 0])));

/** What makes an op itself: a message's id, or for the rest all it says. Never the seq, which can change on moving in. */
const uidOf = ({ seq, ...op }) => (op.op === 'append' ? op.id : JSON.stringify(op));

/** Logs whose KV copy the old way wrote last, and when the record got ahead of that copy. */
const oldCopies = new WeakMap();

function byRoom(rows) {
  const rooms = new Map();
  for (const row of rows ?? []) {
    if (!rooms.has(row.log_key)) rooms.set(row.log_key, []);
    rooms.get(row.log_key).push(row);
  }
  return rooms;
}

/**
 * Add what the record has to a copy, in place. Returns since when the record has been ahead of it, or null. If the
 * old way wrote ops of its own into the copy, that is counted from after the last of those.
 */
function merge(log, found = []) {
  const rows = found.filter((row) => row.seq >= (log.trimmedBefore ?? 0)); // the rest is in the copy's archive already
  if (!rows.length) return null;
  const mark = log.recorded ?? 0;
  const inRecord = new Set(rows.map((row) => row.uid));
  const had = new Set(log.ops.filter((op) => op.seq > mark).map(uidOf));
  const kept = log.ops.filter((op) => op.seq <= mark || !inRecord.has(uidOf(op)));
  const ops = rows.map((row) => ({ ...JSON.parse(row.op), seq: row.seq }));
  const from = had.size ? log.updatedAt ?? '' : '';
  const ahead = ops.find((op, i) => !had.has(rows[i].uid) && op.at >= from);
  if (had.size && !oldCopies.has(log)) oldCopies.set(log, ahead?.at ?? from);
  log.ops = [...kept, ...ops].sort((a, b) => a.seq - b.seq);
  const newest = log.ops[log.ops.length - 1];
  log.seq = Math.max(log.seq, newest.seq);
  log.updatedAt = newest.at;
  log.createdAt ??= log.ops[0].at;
  log.address ??= rows[0].address;
  log.title ??= rows.find((row) => row.title)?.title ?? null;
  // An op the record has not taken in yet keeps the mark where it is, so the next post still moves it in.
  if (!kept.some((op) => op.seq > mark)) log.recorded = rows[rows.length - 1].seq;
  delete log.seed;
  return ahead?.at ?? null;
}

/**
 * Bring copies up to date, one query for all of them. Returns, copy by copy, since when it was behind (null when
 * it was not). Throws RecordError when the record cannot answer soon.
 */
export async function catchUp(db, logs) {
  if (!logs.length) return [];
  let timer, rows = [];
  try {
    const slow = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('slow')), READ_WAIT_MS); });
    rows = (await Promise.race([rowsAfter(db, logs).all(), slow])).results;
  } catch (error) {
    if (!noTableYet(error)) throw new RecordError('record_unreadable', { cause: error });
  } finally { clearTimeout(timer); }
  const rooms = byRoom(rows);
  return logs.map((log) => merge(log, rooms.get(log.key)));
}

/** One transaction. Safe to repeat: D1 can save and then fail to say so, and every statement here allows for it. */
async function save(db, statements) {
  const started = Date.now();
  let makeTable = false;
  for (let tries = 1; ; tries += 1) {
    try {
      if (makeTable) await db.prepare(SCHEMA).run();
      return await db.batch(statements);
    } catch (error) {
      if (tries === TRIES || Date.now() - started > RETRY_FOR_MS) throw error;
      makeTable = noTableYet(error);
      if (!makeTable) await pause(100 * tries ** 2);
    }
  }
}

function* chunks(items) {
  let batch = [], size = 0;
  for (const text of items.map((item) => JSON.stringify(item))) {
    if (batch.length && size + text.length > CHUNK_CHARS) { yield `[${batch}]`; batch = []; size = 0; }
    batch.push(text);
    size += text.length + 1;
  }
  if (batch.length) yield `[${batch}]`;
}

/**
 * Save ops, all of them or none, and bring their logs up to date with everything the record has.
 * `entries` is [{ log, op, title? }]; each op gets its seq here. When this returns they are saved. When it
 * throws RecordError nobody may be told they were.
 *
 * A log that moved in less than SETTLED_MS ago comes back marked `settling`: its KV copy must not be written yet.
 * The old way may have saved something there seconds ago that this place cannot see, and it would be gone.
 */
export async function appendOps(db, entries) {
  const logs = [...new Set(entries.map((entry) => entry.log))];
  const moveIn = [], rest = [];
  for (const log of logs) {
    const old = log.ops.filter((op) => op.seq > (log.recorded ?? 0));
    for (const chunk of chunks(old.map((op, i) => ({ s: op.seq, u: uidOf(op), t: i ? undefined : log.title ?? undefined, o: JSON.stringify(op) })))) {
      moveIn.push(db.prepare(MOVE_IN).bind(log.key, log.address, chunk));
      rest.push(db.prepare(MOVE_IN_REST).bind(log.key, log.address, chunk));
    }
  }
  const added = entries.map(({ log, op, title }) => ({ log, op, title: title || null, uid: uidOf(op), text: JSON.stringify(op) }));
  let results;
  try {
    results = await save(db, [...moveIn, ...rest,
      ...added.map((a) => db.prepare(ADD).bind(a.log.key, a.log.seq, a.uid, a.log.address, a.title, a.text)),
      rowsAfter(db, logs)]);
  } catch (error) { throw new RecordError('record_unavailable', { cause: error }); }
  const rooms = byRoom(results[results.length - 1].results);
  for (const a of added) {
    // Look, don't assume: what is stored under this id has to be this op.
    const row = rooms.get(a.log.key)?.find((r) => r.uid === a.uid);
    if (row?.op !== a.text) throw new RecordError('record_not_confirmed');
    a.op.seq = row.seq;
  }
  for (const log of logs) {
    merge(log, rooms.get(log.key));
    if (oldCopies.has(log) && !(Date.parse(log.updatedAt) - Date.parse(oldCopies.get(log)) >= SETTLED_MS)) log.settling = true;
  }
}
