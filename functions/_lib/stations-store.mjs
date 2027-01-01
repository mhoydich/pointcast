// Personal broadcast station persistence in D1 (AUTH_DB).
//
// Atomic PRIMARY KEY on station `code`, atomic compare-and-swap on
// (owner, genesis, height, tip_hash) for updates, and salted-daily-IP
// rate limits so no raw visitor IP is ever persisted.
import { StationError, checkContinuity, isReservedCode } from './station-protocol.mjs';

export const CLAIMS_PER_DAY = 6;
export const CLAIMS_PER_DAY_ALL = 200;
export const UPDATES_PER_DAY = 60;
export const UPDATES_PER_DAY_ALL = 2000;
export const MAX_FOLLOWS_PER_USER = 64;

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS personal_stations (
    code TEXT PRIMARY KEY,
    owner TEXT NOT NULL,
    pubkey TEXT NOT NULL,
    genesis TEXT NOT NULL,
    height INTEGER NOT NULL,
    tip_hash TEXT NOT NULL,
    state_root TEXT NOT NULL,
    pinned_post TEXT NOT NULL,
    show_count INTEGER NOT NULL,
    latest_title TEXT NOT NULL,
    latest_note TEXT NOT NULL,
    latest_at INTEGER NOT NULL,
    packet TEXT NOT NULL,
    user_id TEXT,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  'CREATE INDEX IF NOT EXISTS personal_stations_updated ON personal_stations (updated_at DESC)',
  'CREATE INDEX IF NOT EXISTS personal_stations_owner ON personal_stations (owner)',
  'CREATE INDEX IF NOT EXISTS personal_stations_user ON personal_stations (user_id)',
  `CREATE TABLE IF NOT EXISTS personal_station_salts (
    day TEXT PRIMARY KEY,
    salt TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS personal_station_limits (
    day TEXT NOT NULL,
    who TEXT NOT NULL,
    what TEXT NOT NULL,
    n INTEGER NOT NULL,
    PRIMARY KEY (day, who, what)
  )`,
  `CREATE TABLE IF NOT EXISTS personal_station_follows (
    user_scope TEXT NOT NULL,
    code TEXT NOT NULL,
    owner TEXT NOT NULL,
    genesis TEXT NOT NULL,
    followed_at INTEGER NOT NULL,
    PRIMARY KEY (user_scope, code)
  )`,
];

export const clock = { now: () => Date.now() };
const dayKey = () => new Date(clock.now()).toISOString().slice(0, 10);
const yesterdayKey = () => new Date(clock.now() - 86_400_000).toISOString().slice(0, 10);

const initialized = new WeakMap();
export async function ensureSchema(db) {
  if (!db) throw new StationError('storage-unavailable', 'Station storage is unavailable.', 503);
  if (!initialized.has(db)) {
    initialized.set(
      db,
      (async () => {
        for (const sql of SCHEMA) await db.prepare(sql).run();
      })().catch((err) => {
        initialized.delete(db);
        throw err;
      }),
    );
  }
  await initialized.get(db);
}

const hex = (bytes) => Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
async function sha256(text) {
  return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
}

async function callerId(db, ip) {
  const day = dayKey();
  const read = () => db.prepare('SELECT salt FROM personal_station_salts WHERE day = ?').bind(day).first();
  let row = await read();
  if (!row) {
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const old = yesterdayKey();
    await db.batch([
      db.prepare('INSERT INTO personal_station_salts (day, salt) VALUES (?, ?) ON CONFLICT(day) DO NOTHING').bind(day, salt),
      db.prepare('DELETE FROM personal_station_salts WHERE day < ?').bind(old),
      db.prepare('DELETE FROM personal_station_limits WHERE day < ?').bind(old),
    ]);
    row = await read();
  }
  return { day, id: await sha256(`${row.salt}:${ip || 'unknown'}`) };
}

async function spend(db, caller, who, what, cap) {
  return Boolean(await db.prepare(`
    INSERT INTO personal_station_limits (day, who, what, n) VALUES (?, ?, ?, 1)
    ON CONFLICT(day, who, what) DO UPDATE SET n = n + 1 WHERE personal_station_limits.n < ?
    RETURNING n
  `).bind(caller.day, who, what, cap).first());
}

async function refund(db, caller, who, what) {
  await db.prepare(
    'UPDATE personal_station_limits SET n = n - 1 WHERE day = ? AND who = ? AND what = ? AND n > 0',
  ).bind(caller.day, who, what).run();
}

const isUniqueConflict = (err) => /UNIQUE|PRIMARY KEY|constraint/i.test(String(err?.message));

export function summarizeRow(row) {
  const base = `/s/${row.code}/`;
  return {
    code: row.code,
    owner: row.owner,
    genesis: row.genesis,
    height: row.height,
    tip_hash: row.tip_hash,
    state_root: row.state_root,
    pinned_post: row.pinned_post,
    shows: row.show_count,
    latest_title: row.latest_title,
    latest_note: row.latest_note,
    latest_at: new Date(row.latest_at).toISOString(),
    created_at: new Date(row.created_at).toISOString(),
    updated_at: new Date(row.updated_at).toISOString(),
    url: base,
    signed_file: `${base}station.json`,
    latest_url: `${base}latest.json`,
    feed_url: `${base}feed.xml`,
  };
}

export async function getStationRow(db, code) {
  await ensureSchema(db);
  return db.prepare(`
    SELECT code, owner, pubkey, genesis, height, tip_hash, state_root, pinned_post,
           show_count, latest_title, latest_note, latest_at, packet, created_at, updated_at
    FROM personal_stations WHERE code = ?
  `).bind(code).first();
}

export async function listStations(db, { limit = 50, offset = 0, owner = null, userId = null } = {}) {
  await ensureSchema(db);
  const safeLimit = Math.max(1, Math.min(100, Number.isFinite(limit) ? Math.floor(limit) : 50));
  const safeOffset = Math.max(0, Number.isFinite(offset) ? Math.floor(offset) : 0);

  let stmt;
  if (userId) {
    stmt = db.prepare(`
      SELECT code, owner, genesis, height, tip_hash, state_root, pinned_post,
             show_count, latest_title, latest_note, latest_at, created_at, updated_at
      FROM personal_stations WHERE user_id = ?
      ORDER BY updated_at DESC, code ASC LIMIT ? OFFSET ?
    `).bind(userId, safeLimit, safeOffset);
  } else if (owner) {
    stmt = db.prepare(`
      SELECT code, owner, genesis, height, tip_hash, state_root, pinned_post,
             show_count, latest_title, latest_note, latest_at, created_at, updated_at
      FROM personal_stations WHERE owner = ?
      ORDER BY updated_at DESC, code ASC LIMIT ? OFFSET ?
    `).bind(owner, safeLimit, safeOffset);
  } else {
    stmt = db.prepare(`
      SELECT code, owner, genesis, height, tip_hash, state_root, pinned_post,
             show_count, latest_title, latest_note, latest_at, created_at, updated_at
      FROM personal_stations
      ORDER BY updated_at DESC, code ASC LIMIT ? OFFSET ?
    `).bind(safeLimit, safeOffset);
  }
  const { results } = await stmt.all();
  return (results ?? []).map(summarizeRow);
}

// The Ring Road visits stations in the order they were claimed, so a new
// arrival never reshuffles the neighbors people already link to.
// at: a claimed code, or null for either end. Returns the next code or null.
export async function ringNeighbor(db, at, forward = true) {
  await ensureSchema(db);
  const [cmp, dir] = forward ? ['>', 'ASC'] : ['<', 'DESC'];
  const order = `ORDER BY created_at ${dir}, code ${dir} LIMIT 1`;
  if (at == null) return (await db.prepare(`SELECT code FROM personal_stations ${order}`).first())?.code ?? null;
  const here = await db.prepare('SELECT created_at FROM personal_stations WHERE code = ?').bind(at).first();
  if (!here) return undefined;
  return (await db.prepare(`
    SELECT code FROM personal_stations
    WHERE created_at ${cmp} ? OR (created_at = ? AND code ${cmp} ?) ${order}
  `).bind(here.created_at, here.created_at, at).first())?.code ?? null;
}

export async function ringAt(db, index) {
  await ensureSchema(db);
  return (await db.prepare('SELECT code FROM personal_stations ORDER BY created_at ASC, code ASC LIMIT 1 OFFSET ?')
    .bind(index).first())?.code ?? null;
}

export async function countStations(db) {
  await ensureSchema(db);
  const row = await db.prepare('SELECT COUNT(*) AS n FROM personal_stations').first();
  return Number(row?.n ?? 0);
}

export async function publishVerifiedStation(db, verified, { ip = 'unknown', userId = null } = {}) {
  await ensureSchema(db);
  if (isReservedCode(verified.code)) {
    throw new StationError('reserved-code', `Station code ${verified.code} is reserved on PointCast.`, 409);
  }

  const existing = await getStationRow(db, verified.code);
  const change = checkContinuity(existing, verified);

  // Idempotent retry: identical tip and height succeeds without burning rate limit.
  if (change === 'same') {
    return { change: 'same', station: summarizeRow(existing) };
  }

  const caller = await callerId(db, ip);
  const isNew = change === 'created';
  const bucket = isNew ? 'claim' : 'update';
  const capOne = isNew ? CLAIMS_PER_DAY : UPDATES_PER_DAY;
  const capAll = isNew ? CLAIMS_PER_DAY_ALL : UPDATES_PER_DAY_ALL;

  if (!await spend(db, caller, caller.id, bucket, capOne)) {
    throw new StationError('rate-limited', 'Daily publish limit reached for this network. Try again tomorrow.', 429);
  }
  if (!await spend(db, caller, '*', bucket, capAll)) {
    await refund(db, caller, caller.id, bucket);
    throw new StationError('daily-cap', 'PointCast reached today’s new-station cap. Your signed file is still yours locally.', 429);
  }
  const giveBack = async () => {
    await refund(db, caller, caller.id, bucket);
    await refund(db, caller, '*', bucket);
  };

  const now = clock.now();
  const latest = verified.shows.at(-1);

  if (isNew) {
    try {
      await db.prepare(`
        INSERT INTO personal_stations (
          code, owner, pubkey, genesis, height, tip_hash, state_root, pinned_post,
          show_count, latest_title, latest_note, latest_at, packet, user_id, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        verified.code,
        verified.owner,
        verified.pubkey,
        verified.genesis,
        verified.height,
        verified.tip_hash,
        verified.state_root,
        verified.pinned_post,
        verified.shows.length,
        latest.title,
        latest.note,
        latest.created,
        verified.raw,
        userId,
        now,
        now,
      ).run();
    } catch (err) {
      await giveBack();
      if (isUniqueConflict(err)) {
        const raced = await getStationRow(db, verified.code);
        if (raced && checkContinuity(raced, verified) === 'same') {
          return { change: 'same', station: summarizeRow(raced) };
        }
        throw new StationError('code-taken', `Station code ${verified.code} was just claimed.`, 409);
      }
      throw err;
    }
    const created = await getStationRow(db, verified.code);
    return { change: 'created', station: summarizeRow(created) };
  }

  // Atomic compare-and-swap extension on (code, owner, genesis, height, tip_hash).
  const updated = await db.prepare(`
    UPDATE personal_stations
    SET height = ?, tip_hash = ?, state_root = ?, pinned_post = ?, show_count = ?,
        latest_title = ?, latest_note = ?, latest_at = ?, packet = ?,
        user_id = COALESCE(user_id, ?), updated_at = ?
    WHERE code = ? AND owner = ? AND genesis = ? AND height = ? AND tip_hash = ?
    RETURNING code
  `).bind(
    verified.height,
    verified.tip_hash,
    verified.state_root,
    verified.pinned_post,
    verified.shows.length,
    latest.title,
    latest.note,
    latest.created,
    verified.raw,
    userId,
    now,
    verified.code,
    existing.owner,
    existing.genesis,
    existing.height,
    existing.tip_hash,
  ).first();

  if (!updated) {
    await giveBack();
    const raced = await getStationRow(db, verified.code);
    if (raced && checkContinuity(raced, verified) === 'same') {
      return { change: 'same', station: summarizeRow(raced) };
    }
    throw new StationError(
      'conflict',
      'This station changed in another tab or device. Reload before broadcasting again.',
      409,
    );
  }

  const fresh = await getStationRow(db, verified.code);
  return { change: 'extended', station: summarizeRow(fresh) };
}

// ---- Account station bookmarks (signed-in listeners) ----

export async function userScopeFor(userId) {
  return sha256(`pointcast:stations:v1:${userId}`);
}

export async function listUserFollows(db, userScope) {
  await ensureSchema(db);
  const { results } = await db.prepare(`
    SELECT code, owner, genesis, followed_at
    FROM personal_station_follows
    WHERE user_scope = ?
    ORDER BY followed_at DESC, code ASC
  `).bind(userScope).all();
  return (results ?? []).map((r) => ({
    code: r.code,
    owner: r.owner,
    genesis: r.genesis,
    followed_at: new Date(r.followed_at).toISOString(),
  }));
}

export async function addUserFollow(db, userScope, { code, owner, genesis }) {
  await ensureSchema(db);
  const existing = await db.prepare(
    'SELECT code, owner, genesis FROM personal_station_follows WHERE user_scope = ? AND code = ?',
  ).bind(userScope, code).first();
  if (existing) {
    if (existing.owner !== owner || existing.genesis !== genesis) {
      throw new StationError('key-mismatch', 'You already follow a different station key under this code.', 409);
    }
    return { following: true };
  }
  const count = await db.prepare(
    'SELECT COUNT(*) AS n FROM personal_station_follows WHERE user_scope = ?',
  ).bind(userScope).first();
  if (Number(count?.n ?? 0) >= MAX_FOLLOWS_PER_USER) {
    throw new StationError('follow-limit', `Account bookmarks are capped at ${MAX_FOLLOWS_PER_USER} stations.`, 400);
  }
  await db.prepare(`
    INSERT INTO personal_station_follows (user_scope, code, owner, genesis, followed_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_scope, code) DO NOTHING
  `).bind(userScope, code, owner, genesis, clock.now()).run();
  return { following: true };
}

export async function removeUserFollow(db, userScope, code) {
  await ensureSchema(db);
  await db.prepare(
    'DELETE FROM personal_station_follows WHERE user_scope = ? AND code = ?',
  ).bind(userScope, code).run();
  return { following: false };
}
