// The desks, in D1 (AUTH_DB). D1 because sitting has to be atomic: the number is
// the primary key, and the floor's count changes in the same batch.
// The desks table holds nothing about anybody's ip.
import {
  CHANGES_A_DAY, FLOOR_PAGE, HIDDEN_URL, IN_SECONDS, KEPT_TOP, KEPT_URL, LATEST, LUNCHBOX, SEEN_GAP, SITS_A_DAY, SITS_A_DAY_ALL, THINGS, TOTAL, WAVES_A_DAY, WAVES_SHOWN, WAVE_GAP, beside, floorOf, isKept,
} from './desks.mjs';

export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS desks (
    n INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    line TEXT NOT NULL,
    thing INTEGER NOT NULL,
    kind TEXT NOT NULL,
    at INTEGER NOT NULL,
    seen INTEGER NOT NULL,
    key_hash TEXT NOT NULL,
    reports INTEGER NOT NULL DEFAULT 0
  )`,
  'CREATE INDEX IF NOT EXISTS desks_at ON desks (at)',
  'CREATE INDEX IF NOT EXISTS desks_seen ON desks (seen)',
  'CREATE TABLE IF NOT EXISTS desk_floors (floor INTEGER PRIMARY KEY, n INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS desk_salts (day TEXT PRIMARY KEY, salt TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS desk_counts (day TEXT NOT NULL, who TEXT NOT NULL, what TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, who, what))',
  'CREATE TABLE IF NOT EXISTS desk_reports (n INTEGER NOT NULL, who TEXT NOT NULL, day TEXT NOT NULL, PRIMARY KEY (n, who))',
  'CREATE TABLE IF NOT EXISTS desk_waves (to_n INTEGER NOT NULL, from_n INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (to_n, from_n))',
  'CREATE INDEX IF NOT EXISTS desk_waves_from ON desk_waves (from_n)',
];

export const io = { now: () => Date.now(), fetch: (...args) => fetch(...args) };
export const seconds = () => Math.floor(io.now() / 1000);
const today = () => new Date(io.now()).toISOString().slice(0, 10);
const yesterday = () => new Date(io.now() - 86_400_000).toISOString().slice(0, 10);

const made = new WeakMap();
export async function ensureSchema(db) {
  if (!db) throw new Error('no database');
  if (!made.has(db)) made.set(db, (async () => { for (const sql of SCHEMA) await db.prepare(sql).run(); })().catch((e) => { made.delete(db); throw e; }));
  await made.get(db);
}

// ---- hidden words ----

let hidden = { at: -Infinity, set: new Set() };
export function forgetHidden() { hidden = { at: -Infinity, set: new Set() }; }

/** Numbers whose words we've taken down. Five minutes in memory; the last good copy if the read fails. */
export async function hiddenSet() {
  if (io.now() - hidden.at < 300_000) return hidden.set;
  hidden.at = io.now();
  try {
    const res = await io.fetch(HIDDEN_URL, { signal: AbortSignal.timeout(2000) });
    const list = res.ok ? (await res.json()).hidden : null;
    if (Array.isArray(list)) hidden.set = new Set(list.map(Number));
  } catch { /* keep what we had */ }
  return hidden.set;
}

let kept = { at: -Infinity, names: {}, held: new Map() };
export function forgetKept() { kept = { at: -Infinity, names: {}, held: new Map() }; }

/** Names on the first 999 desks. If the list can't be read they are simply kept. */
export async function keptNames() {
  if (io.now() - kept.at < 120_000) return kept.names;
  kept.at = io.now();
  try {
    const res = await io.fetch(KEPT_URL, { signal: AbortSignal.timeout(2000) });
    const file = res.ok ? await res.json() : null;
    const names = file?.kept;
    if (names && typeof names === 'object' && !Array.isArray(names)) kept.names = names;
    if (file?.held && typeof file.held === 'object') kept.held = readHeld(file.held);
  } catch { /* keep what we had */ }
  return kept.names;
}

/** {"4204269": ["mo", 1798121000]}: somebody said a number, so we turned the lamp on and wrote their name down. */
function readHeld(list) {
  const out = new Map();
  for (const [k, v] of Object.entries(list)) {
    const n = /^\d{4,10}$/.test(k) ? Number(k) : NaN;
    if (!(n > KEPT_TOP && n <= TOTAL) || !Array.isArray(v) || typeof v[0] !== 'string' || !v[0].trim()) continue;
    out.set(n, { n, name: [...v[0].trim()].slice(0, 40).join(''), line: HELD_LINE, thing: n % THINGS, kind: 'person', at: Number.isInteger(v[1]) ? v[1] : 0, in: 0 });
  }
  return out;
}
export const HELD_LINE = 'said a number, so we turned the lamp on.';

/** Desks we've lit for people who asked for them by number. Nobody else can sit there. */
export async function heldDesks() { await keptNames(); return kept.held; }
export const spokenFor = async (n) => (isKept(n) ? 'kept' : (await heldDesks()).has(n) ? 'taken' : null);

const veil = (set, d) => (set.has(d.n) ? { ...d, name: 'somebody', line: '' } : d);

// ---- reading ----

const inNow = (seen) => (seen > seconds() - IN_SECONDS ? 1 : 0);
const COLUMNS = 'n, name, line, thing, kind, at, seen';
const show = (set, row) => {
  const d = veil(set, row);
  return { n: d.n, name: d.name, line: d.line, thing: d.thing, kind: d.kind, at: d.at, in: inNow(d.seen) };
};

export async function totals(db) {
  const set = await hiddenSet();
  const floors = {};
  let total = 0;
  for (const f of (await db.prepare('SELECT floor, n FROM desk_floors WHERE n > 0 ORDER BY floor').all()).results) {
    floors[f.floor] = f.n;
    total += f.n;
  }
  for (const n of (await heldDesks()).keys()) {
    floors[floorOf(n)] = (floors[floorOf(n)] ?? 0) + 1;
    total += 1;
  }
  const here = await db.prepare('SELECT COUNT(*) AS n FROM desks WHERE seen > ?').bind(seconds() - IN_SECONDS).first();
  const latest = (await db.prepare('SELECT n, name, at FROM desks ORDER BY at DESC, n DESC LIMIT ?').bind(LATEST).all()).results
    .map((d) => veil(set, d)).map((d) => [d.n, d.name, d.at]);
  return { total, in: here.n, floors, latest };
}

export async function floor(db, f) {
  const set = await hiddenSet();
  const rows = (await db.prepare(`SELECT ${COLUMNS} FROM desks WHERE n >= ? AND n < ? ORDER BY n LIMIT ?`)
    .bind(f * 1_000_000, (f + 1) * 1_000_000, FLOOR_PAGE + 1).all()).results;
  const lit = [...(await heldDesks()).values()].filter((d) => floorOf(d.n) === f && !rows.some((r) => r.n === d.n)).map((d) => veil(set, d));
  return {
    floor: f,
    desks: [...rows.slice(0, FLOOR_PAGE).map((r) => show(set, r)), ...lit].map((d) => [d.n, d.name, d.line, d.thing, d.kind, d.at, d.in]),
    more: rows.length > FLOOR_PAGE,
  };
}

/** The desk and whoever is on either side of it. */
export async function around(db, n) {
  const set = await hiddenSet();
  const { left, right } = beside(n);
  const rows = (await db.prepare(`SELECT ${COLUMNS} FROM desks WHERE n IN (?, ?, ?)`).bind(n, left ?? -1, right ?? -1).all()).results;
  const early = (m) => m !== null && m >= 1 && m <= KEPT_TOP;
  const names = [n, left, right].some(early) ? await keptNames() : {};
  const held = await heldDesks();
  const at = (m) => {
    if (early(m)) {
      const name = Object.hasOwn(names, m) && typeof names[m] === 'string' ? [...names[m]].slice(0, 40).join('') : '';
      return name ? veil(set, { n: m, name, line: '', thing: LUNCHBOX, kind: 'person', at: 0, in: 0 }) : null;
    }
    const row = rows.find((r) => r.n === m);
    return row ? show(set, row) : held.has(m) ? veil(set, held.get(m)) : null;
  };
  return { desk: at(n), left: at(left), right: at(right) };
}

/** Who has waved at a desk: how many, and the last few by name. */
export async function waves(db, n) {
  const set = await hiddenSet();
  const all = await db.prepare('SELECT COUNT(*) AS n FROM desk_waves WHERE to_n = ?').bind(n).first();
  if (!all?.n) return { n: 0, latest: [] };
  const rows = (await db.prepare('SELECT w.from_n AS n, d.name, w.at FROM desk_waves w JOIN desks d ON d.n = w.from_n WHERE w.to_n = ? ORDER BY w.at DESC, w.from_n LIMIT ?')
    .bind(n, WAVES_SHOWN).all()).results;
  return { n: all.n, latest: rows.map((d) => veil(set, d)).map((d) => [d.n, d.name, d.at]) };
}

// ---- keys, salts and limits ----

const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
export const sha256 = async (text) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
export const newKey = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(18)))).replace(/\+/g, '-').replace(/\//g, '_');

/** A person for today: their ip hashed with a salt made fresh each day. */
export async function who(db, ip) {
  const day = today();
  const read = () => db.prepare('SELECT salt FROM desk_salts WHERE day = ?').bind(day).first();
  let row = await read();
  if (!row) {
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const old = yesterday();
    await db.batch([
      db.prepare('INSERT INTO desk_salts (day, salt) VALUES (?, ?) ON CONFLICT(day) DO NOTHING').bind(day, salt),
      ...['desk_salts', 'desk_counts', 'desk_reports'].map((t) => db.prepare(`DELETE FROM ${t} WHERE day < ?`).bind(old)),
    ]);
    row = await read();
  }
  return { day, id: await sha256(`${row.salt}:${ip}`) };
}

/** Takes one from today's allowance, in one statement. False when it's used up. */
async function spend(db, me, id, what, cap) {
  return Boolean(await db.prepare(`INSERT INTO desk_counts (day, who, what, n) VALUES (?, ?, ?, 1)
    ON CONFLICT(day, who, what) DO UPDATE SET n = n + 1 WHERE desk_counts.n < ? RETURNING n`).bind(me.day, id, what, cap).first());
}

async function refund(db, me, id, what) {
  await db.prepare('UPDATE desk_counts SET n = n - 1 WHERE day = ? AND who = ? AND what = ? AND n > 0').bind(me.day, id, what).run();
}

const taken = (error) => /UNIQUE|PRIMARY KEY|constraint/i.test(String(error?.message));

// ---- writing: each returns null when done, or why not ----

export async function sit(db, ip, n, d, kind) {
  const me = await who(db, ip);
  if (!await spend(db, me, me.id, 'sit', SITS_A_DAY)) return { why: 'slow' };
  if (!await spend(db, me, '*', 'sit', SITS_A_DAY_ALL)) {
    await refund(db, me, me.id, 'sit');
    return { why: 'full' };
  }
  const giveBack = async () => { await refund(db, me, me.id, 'sit'); await refund(db, me, '*', 'sit'); };
  const key = newKey();
  const now = seconds();
  try {
    await db.batch([
      db.prepare('INSERT INTO desks (n, name, line, thing, kind, at, seen, key_hash) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .bind(n, d.name, d.line, d.thing, kind, now, now, await sha256(key)),
      db.prepare('INSERT INTO desk_floors (floor, n) VALUES (?, 1) ON CONFLICT(floor) DO UPDATE SET n = n + 1').bind(floorOf(n)),
    ]);
  } catch (error) {
    await giveBack();
    if (taken(error)) return { why: 'taken' };
    throw error;
  }
  return { key };
}

export async function holds(db, n, key) {
  if (typeof key !== 'string' || key.length < 1 || key.length > 100) return null;
  const hash = await sha256(key);
  return await db.prepare('SELECT n FROM desks WHERE n = ? AND key_hash = ?').bind(n, hash).first() ? hash : null;
}

export async function change(db, ip, n, hash, d) {
  const me = await who(db, ip);
  if (!await spend(db, me, me.id, 'change', CHANGES_A_DAY)) return { why: 'slow' };
  const row = await db.prepare('UPDATE desks SET name = ?, line = ?, thing = ? WHERE n = ? AND key_hash = ? RETURNING n')
    .bind(d.name, d.line, d.thing, n, hash).first();
  if (row) return null;
  await refund(db, me, me.id, 'change');
  return { why: 'key' };
}

// The count statements run first and only if the desk is still theirs; D1 runs a batch as one transaction.
const MINE = 'EXISTS (SELECT 1 FROM desks WHERE n = ? AND key_hash = ?)';
const lower = (db, n, hash) => db.prepare(`UPDATE desk_floors SET n = n - 1 WHERE floor = ? AND ${MINE}`).bind(floorOf(n), n, hash);

export async function move(db, ip, n, hash, to) {
  const me = await who(db, ip);
  if (!await spend(db, me, me.id, 'change', CHANGES_A_DAY)) return { why: 'slow' };
  let done;
  try {
    done = await db.batch([
      lower(db, n, hash),
      db.prepare(`INSERT INTO desk_floors (floor, n) SELECT ?, 1 WHERE ${MINE} ON CONFLICT(floor) DO UPDATE SET n = n + 1`)
        .bind(floorOf(to), n, hash),
      db.prepare(`UPDATE OR REPLACE desk_reports SET n = ? WHERE n = ? AND ${MINE}`).bind(to, n, n, hash),
      db.prepare(`UPDATE OR REPLACE desk_waves SET to_n = ? WHERE to_n = ? AND ${MINE}`).bind(to, n, n, hash),
      db.prepare(`UPDATE OR REPLACE desk_waves SET from_n = ? WHERE from_n = ? AND ${MINE}`).bind(to, n, n, hash),
      db.prepare('UPDATE desks SET n = ? WHERE n = ? AND key_hash = ? RETURNING n').bind(to, n, hash),
    ]);
  } catch (error) {
    await refund(db, me, me.id, 'change');
    if (taken(error)) return { why: 'taken' };
    throw error;
  }
  if (done.at(-1).results.length) return null;
  await refund(db, me, me.id, 'change');
  return { why: 'key' };
}

export async function leave(db, n, hash) {
  const done = await db.batch([
    lower(db, n, hash),
    db.prepare(`DELETE FROM desk_reports WHERE n = ? AND ${MINE}`).bind(n, n, hash),
    db.prepare(`DELETE FROM desk_waves WHERE (to_n = ? OR from_n = ?) AND ${MINE}`).bind(n, n, n, hash),
    db.prepare('DELETE FROM desks WHERE n = ? AND key_hash = ? RETURNING n').bind(n, hash),
  ]);
  return done.at(-1).results.length ? null : { why: 'key' };
}

export async function seen(db, n, hash) {
  const now = seconds();
  await db.prepare('UPDATE desks SET seen = ? WHERE n = ? AND key_hash = ? AND seen <= ?').bind(now, n, hash, now - SEEN_GAP).run();
}

/** From one desk to another. There are no words in it, so there's nothing to check. */
export async function wave(db, ip, n, to) {
  const there = (await heldDesks()).has(to) || await db.prepare('SELECT n FROM desks WHERE n = ?').bind(to).first();
  if (n === to || !there) return { why: 'number' };
  const before = await db.prepare('SELECT at FROM desk_waves WHERE to_n = ? AND from_n = ?').bind(to, n).first();
  const now = seconds();
  if (before && now - before.at < WAVE_GAP) return null;
  const me = await who(db, ip);
  if (!await spend(db, me, me.id, 'wave', WAVES_A_DAY)) return { why: 'slow' };
  await db.prepare('INSERT INTO desk_waves (to_n, from_n, at) VALUES (?, ?, ?) ON CONFLICT(to_n, from_n) DO UPDATE SET at = excluded.at').bind(to, n, now).run();
  return null;
}

/** Adds to a desk's count, once per person. Hides nothing by itself. */
export async function report(db, ip, n) {
  if (!await db.prepare('SELECT n FROM desks WHERE n = ?').bind(n).first()) return;
  const me = await who(db, ip);
  const first = await db.prepare('INSERT INTO desk_reports (n, who, day) VALUES (?, ?, ?) ON CONFLICT(n, who) DO NOTHING RETURNING n')
    .bind(n, me.id, me.day).first();
  if (first) await db.prepare('UPDATE desks SET reports = reports + 1 WHERE n = ?').bind(n).run();
}
