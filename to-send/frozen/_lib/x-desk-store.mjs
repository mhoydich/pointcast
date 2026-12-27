/**
 * The X desk's memory, in D1 (AUTH_DB). D1 and not KV on purpose: a claim has to
 * be atomic so a reply is sent once, and a rotated refresh token has to be read
 * back at once from anywhere. KV promises neither.
 */

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS x_desk_state (
    k TEXT PRIMARY KEY,
    v TEXT NOT NULL,
    expires_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS x_desk_items (
    id TEXT PRIMARY KEY,
    reply_to TEXT UNIQUE,
    state TEXT NOT NULL,
    posted_id TEXT,
    fingerprint TEXT,
    tries INTEGER NOT NULL DEFAULT 0,
    at INTEGER NOT NULL
  )`,
];

export const FOREVER = 8_640_000_000_000_000;

export async function ensureSchema(db) {
  for (const sql of SCHEMA) await db.prepare(sql).run();
}

export async function read(db, key, now) {
  const row = await db.prepare('SELECT v FROM x_desk_state WHERE k = ? AND expires_at > ?').bind(key, now).first();
  return row?.v ?? null;
}

export async function write(db, key, value, expiresAt = FOREVER) {
  await db.prepare(`INSERT INTO x_desk_state (k, v, expires_at) VALUES (?, ?, ?)
    ON CONFLICT(k) DO UPDATE SET v = excluded.v, expires_at = excluded.expires_at`)
    .bind(key, value, expiresAt).run();
}

/** Replace only if nobody else has since. */
export async function swap(db, key, before, after) {
  return Boolean(await db.prepare('UPDATE x_desk_state SET v = ? WHERE k = ? AND v = ? RETURNING k')
    .bind(after, key, before).first());
}

export async function remove(db, key) {
  await db.prepare('DELETE FROM x_desk_state WHERE k = ?').bind(key).run();
}

/** Read and delete in one statement, so a value is used once. */
export async function take(db, key, now) {
  const row = await db.prepare('DELETE FROM x_desk_state WHERE k = ? RETURNING v, expires_at').bind(key).first();
  return row && row.expires_at > now ? row.v : null;
}

/** True for exactly one caller until the lock expires. */
export async function acquire(db, key, now, ttlMs) {
  return Boolean(await db.prepare(`INSERT INTO x_desk_state (k, v, expires_at) VALUES (?, '1', ?)
    ON CONFLICT(k) DO UPDATE SET expires_at = excluded.expires_at WHERE x_desk_state.expires_at <= ?
    RETURNING k`).bind(key, now + ttlMs, now).first());
}

/** Sum of the unexpired numbers under a prefix, dropping the expired ones. */
export async function total(db, prefix, now) {
  await db.prepare('DELETE FROM x_desk_state WHERE k LIKE ? AND expires_at <= ?').bind(`${prefix}%`, now).run();
  const row = await db.prepare('SELECT COALESCE(SUM(CAST(v AS INTEGER)), 0) AS n FROM x_desk_state WHERE k LIKE ?')
    .bind(`${prefix}%`).first();
  return row.n;
}

/** The unexpired values under a prefix after a key, oldest first, dropping the expired ones. */
export async function list(db, prefix, after, now) {
  await db.prepare('DELETE FROM x_desk_state WHERE k LIKE ? AND expires_at <= ?').bind(`${prefix}%`, now).run();
  return (await db.prepare('SELECT k, v FROM x_desk_state WHERE k LIKE ? AND k > ? ORDER BY k')
    .bind(`${prefix}%`, `${prefix}${after}`).all()).results;
}

export async function allItems(db) {
  return (await db.prepare('SELECT id, reply_to, state, fingerprint, tries, posted_id, at FROM x_desk_items').all()).results;
}

/**
 * Claim an item and the tweet it answers. False if either is already taken.
 * Only a row that is known not to have left ('refused' here, or 'waiting') can be claimed again.
 */
export async function claim(db, item, print, now) {
  try {
    return Boolean(await db.prepare(`INSERT INTO x_desk_items (id, reply_to, state, fingerprint, at)
      VALUES (?, ?, 'sending', ?, ?)
      ON CONFLICT(id) DO UPDATE SET reply_to = excluded.reply_to, state = 'sending',
        fingerprint = excluded.fingerprint, at = excluded.at
      WHERE x_desk_items.state IN ('refused', 'waiting')
      RETURNING id`).bind(item.id, item.to, print, now).first());
  } catch (error) {
    if (/UNIQUE/iu.test(String(error?.message))) return false;
    throw error;
  }
}

export async function settle(db, id, state, now, postedId = null) {
  await db.prepare('UPDATE x_desk_items SET state = ?, posted_id = ?, at = ? WHERE id = ?')
    .bind(state, postedId, now, id).run();
}

export async function sweep(db) {
  await db.prepare("UPDATE x_desk_items SET state = 'unsure' WHERE state = 'sending'").run();
}

/** Nothing reached X's timeline: give the tweet back and count the try. */
export async function release(db, id, state, tries, now) {
  await db.prepare('UPDATE x_desk_items SET state = ?, reply_to = NULL, fingerprint = NULL, tries = ?, at = ? WHERE id = ?')
    .bind(state, tries, now, id).run();
}

/** A refusal by our own rules. Holds no claim, so a corrected item is looked at again. */
export async function noteRefused(db, id, now) {
  await db.prepare(`INSERT INTO x_desk_items (id, state, at) VALUES (?, 'refused', ?)
    ON CONFLICT(id) DO NOTHING`).bind(id, now).run();
}

export async function recent(db, limit) {
  return (await db.prepare('SELECT id, state, posted_id, at FROM x_desk_items ORDER BY at DESC LIMIT ?')
    .bind(limit).all()).results;
}

export async function countsSince(db, since) {
  return (await db.prepare('SELECT state, COUNT(*) AS n FROM x_desk_items WHERE at > ? GROUP BY state')
    .bind(since).all()).results;
}
