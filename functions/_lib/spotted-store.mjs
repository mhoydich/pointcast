// The sheets and the sightings, in D1 (AUTH_DB). The daily salts and counts live with the desks.
import { ensureSchema as desks, io, seconds, sha256 as hash, who } from './desks-store.mjs';
import { HIDDEN_URL, LATEST, SHEETS_A_DAY, SHEETS_A_DAY_ALL, SPOTS_A_DAY, SPOTS_A_DAY_ALL } from './spotted.mjs';

export { io };
export const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS spotted_sheets (n INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, at INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS spotted_sightings (id INTEGER PRIMARY KEY AUTOINCREMENT, sheet INTEGER NOT NULL, at INTEGER NOT NULL, place TEXT NOT NULL, name TEXT NOT NULL)',
  'CREATE INDEX IF NOT EXISTS spotted_by_sheet ON spotted_sightings (sheet, id)',
  'CREATE TABLE IF NOT EXISTS spotted_reports (id INTEGER NOT NULL, who TEXT NOT NULL, PRIMARY KEY (id, who))',
];

const made = new WeakMap();
export async function ensureSchema(db) {
  await desks(db);
  if (!made.has(db)) made.set(db, (async () => { for (const sql of SCHEMA) await db.prepare(sql).run(); })().catch((e) => { made.delete(db); throw e; }));
  await made.get(db);
}

let hidden = { at: -Infinity, set: new Set() };
export function forgetHidden() { hidden = { at: -Infinity, set: new Set() }; }
/** Sightings we've taken down. Five minutes in memory; the last good copy if the read fails. */
async function hiddenSet() {
  if (io.now() - hidden.at < 300_000) return hidden.set;
  hidden.at = io.now();
  try {
    const res = await io.fetch(HIDDEN_URL, { signal: AbortSignal.timeout(2000) });
    const list = res.ok ? (await res.json()).hidden : null;
    if (Array.isArray(list)) hidden.set = new Set(list.map(Number));
  } catch { /* keep what we had */ }
  return hidden.set;
}

const spend = async (db, day, id, what, cap) => Boolean(await db.prepare(`INSERT INTO desk_counts (day, who, what, n) VALUES (?, ?, ?, 1)
  ON CONFLICT(day, who, what) DO UPDATE SET n = n + 1 WHERE desk_counts.n < ? RETURNING n`).bind(day, id, what, cap).first());
const refund = (db, day, id, what) => db.prepare('UPDATE desk_counts SET n = n - 1 WHERE day = ? AND who = ? AND what = ? AND n > 0').bind(day, id, what).run();

/** One from this person's allowance and one from everybody's. Null when that's fine, or why not. */
async function allow(db, ip, what, mine, all) {
  const me = await who(db, ip);
  if (!await spend(db, me.day, me.id, what, mine)) return 'slow';
  if (await spend(db, me.day, 'everybody', what, all)) return null;
  await refund(db, me.day, me.id, what);
  return 'full';
}

/** A fresh sheet gets the next number. */
export async function sheet(db, ip, kind) {
  const why = await allow(db, ip, 'sheet', SHEETS_A_DAY, SHEETS_A_DAY_ALL);
  if (why) return { why };
  return { n: (await db.prepare('INSERT INTO spotted_sheets (kind, at) VALUES (?, ?) RETURNING n').bind(kind, seconds()).first()).n };
}

export const find = (db, n) => db.prepare('SELECT n, kind, at FROM spotted_sheets WHERE n = ?').bind(n).first();

export async function spot(db, ip, n, { place, name }) {
  if (!await find(db, n)) return { why: 'sheet' };
  const last = await db.prepare('SELECT id, at, place, name FROM spotted_sightings WHERE sheet = ? ORDER BY id DESC LIMIT 1').bind(n).first();
  if (last && last.place === place && last.name === name && seconds() - last.at < 600) return { id: last.id, again: true };      // a double tap is one sighting
  const why = await allow(db, ip, 'spot', SPOTS_A_DAY, SPOTS_A_DAY_ALL);
  if (why) return { why };
  return { id: (await db.prepare('INSERT INTO spotted_sightings (sheet, at, place, name) VALUES (?, ?, ?, ?) RETURNING id').bind(n, seconds(), place, name).first()).id };
}

/** [id, sheet, at, place, name], newest first, without the ones we've taken down. */
async function list(db, where = '', ...args) {
  const set = await hiddenSet();
  const { results } = await db.prepare(`SELECT id, sheet, at, place, name FROM spotted_sightings ${where} ORDER BY id DESC LIMIT ?`).bind(...args, LATEST + Math.min(set.size, 200)).all();
  return results.filter((r) => !set.has(r.id)).slice(0, LATEST).map((r) => [r.id, r.sheet, r.at, r.place, r.name]);
}

export async function all(db) {
  const count = async (table) => (await db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).first()).n;
  return { printed: await count('spotted_sheets'), spotted: await count('spotted_sightings'), latest: await list(db) };
}
export async function one(db, n) {
  const s = await find(db, n);
  return s && { n: s.n, kind: s.kind, printed: s.at, latest: await list(db, 'WHERE sheet = ?', n) };
}

/** Somebody thinks one shouldn't be up. Counted once for each of them; the desk decides. */
export async function report(db, ip, id) {
  const me = await who(db, ip);
  await db.prepare('INSERT INTO spotted_reports (id, who) SELECT ?, ? WHERE EXISTS (SELECT 1 FROM spotted_sightings WHERE id = ?) ON CONFLICT DO NOTHING').bind(id, await hash(`spotted:${me.id}`), id).run();
}
