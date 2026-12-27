// What the Telegram bot keeps, in D1 (AUTH_DB): the update numbers it has taken, with the sealed message
// if there was one, and short counts under hashes. D1 because a busy group would use up KV's writes.

export const BOX_SECONDS = 48 * 3600;
export const PAGE = 200;

export const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS telegram_box (update_id INTEGER PRIMARY KEY, at INTEGER, sealed TEXT)',
  'CREATE TABLE IF NOT EXISTS telegram_counts (k TEXT, slot INTEGER, n INTEGER, PRIMARY KEY (k, slot))',
];

const made = new WeakMap();
export async function ensureSchema(db) {
  if (!made.has(db)) made.set(db, (async () => { for (const sql of SCHEMA) await db.prepare(sql).run(); })().catch((e) => { made.delete(db); throw e; }));
  await made.get(db);
}

/** False if this update has been here before. One write: it marks it seen and keeps the message. */
export async function take(db, updateId, at, sealed) {
  return Boolean(await db.prepare('INSERT INTO telegram_box (update_id, at, sealed) VALUES (?, ?, ?) ON CONFLICT DO NOTHING RETURNING update_id')
    .bind(updateId, at, sealed).first());
}

/** Takes one of `max` for this window. False when they're gone; a refusal counts nothing. */
export async function spend(db, k, now, window, max) {
  return Boolean(await db.prepare(`INSERT INTO telegram_counts (k, slot, n) VALUES (?, ?, 1)
    ON CONFLICT (k, slot) DO UPDATE SET n = n + 1 WHERE telegram_counts.n < ? RETURNING n`)
    .bind(k, now - (now % window), max).first());
}

/** True at most once in any `seconds`. Here the slot is the moment it happened. */
export async function once(db, k, now, seconds) {
  return Boolean(await db.prepare(`INSERT INTO telegram_counts (k, slot, n)
    SELECT ?, ?, 1 WHERE NOT EXISTS (SELECT 1 FROM telegram_counts WHERE k = ? AND slot > ?)
    ON CONFLICT (k, slot) DO NOTHING RETURNING n`).bind(k, now, k, now - seconds).first());
}

export async function clear(db, now) {
  await db.prepare('DELETE FROM telegram_box WHERE at < ?').bind(now - BOX_SECONDS).run();
  await db.prepare('DELETE FROM telegram_counts WHERE slot < ?').bind(now - 3600).run();
}

/** The sealed messages after one update number, oldest first. */
export async function box(db, after, now) {
  const { results } = await db.prepare(`SELECT update_id AS id, sealed FROM telegram_box
    WHERE update_id > ? AND sealed IS NOT NULL AND at >= ? ORDER BY update_id LIMIT ?`)
    .bind(after, now - BOX_SECONDS, PAGE).all();
  return results.map(({ id, sealed }) => ({ id, sealed }));
}
