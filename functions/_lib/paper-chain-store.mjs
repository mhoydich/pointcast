// The paper chain, in D1 (AUTH_DB). A strip's number is the primary key and `prev`
// is unique, so two people gluing at once can't both get the same end of it.
import { io, sha256 as hash, ensureSchema as desks, seconds, who } from './desks-store.mjs';
import { HIDDEN_URL, PAGE, STRIPS_A_DAY, STRIPS_A_DAY_ALL, fingerprint, firstStrip } from './paper-chain.mjs';

export { io };
export const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS paper_strips (
    n INTEGER PRIMARY KEY,
    prev TEXT NOT NULL UNIQUE,
    print TEXT NOT NULL,
    at INTEGER NOT NULL,
    name TEXT NOT NULL,
    line TEXT NOT NULL
  )`,
  'CREATE TABLE IF NOT EXISTS paper_reports (n INTEGER NOT NULL, who TEXT NOT NULL, PRIMARY KEY (n, who))',
];

const made = new WeakMap();
export async function ensureSchema(db) {
  await desks(db);                                   // the daily salts and counts live with the desks
  if (!made.has(db)) made.set(db, (async () => { for (const sql of SCHEMA) await db.prepare(sql).run(); })().catch((e) => { made.delete(db); throw e; }));
  await made.get(db);
}

let hidden = { at: -Infinity, set: new Set() };
export function forgetHidden() { hidden = { at: -Infinity, set: new Set() }; }
/** Strips we've turned round. Five minutes in memory; the last good copy if the read fails. */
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

const COLUMNS = 'n, prev, print, at, name, line';
/** The strip somebody would be gluing to. */
export async function end(db) {
  return await db.prepare(`SELECT ${COLUMNS} FROM paper_strips ORDER BY n DESC LIMIT 1`).first() ?? await firstStrip();
}

/** [n, at, name, line, print], oldest first. One that's been turned round has no words, but it keeps its fingerprint, so the chain holds. */
const show = (set, s) => (set.has(s.n) ? [s.n, s.at, '', '', s.print, 1] : [s.n, s.at, s.name, s.line, s.print]);
export async function strips(db, before = null) {
  const set = await hiddenSet(), top = await end(db), first = await firstStrip();
  const from = before === null ? top.n + 1 : Math.min(before, top.n + 1);
  const rows = (await db.prepare(`SELECT ${COLUMNS} FROM paper_strips WHERE n < ? ORDER BY n DESC LIMIT ?`).bind(from, PAGE).all()).results.reverse();
  const all = rows.length < PAGE && from > 0 ? [first, ...rows] : rows;
  return { long: top.n + 1, end: top.print, start: all[0]?.prev ?? null, strips: all.map((s) => show(set, s)) };
}

/** Takes one from today's allowance, in one statement. False when it's used up. */
const spend = async (db, day, id, cap) => Boolean(await db.prepare(`INSERT INTO desk_counts (day, who, what, n) VALUES (?, ?, 'paper', 1)
  ON CONFLICT(day, who, what) DO UPDATE SET n = n + 1 WHERE desk_counts.n < ? RETURNING n`).bind(day, id, cap).first());
const refund = (db, day, id) => db.prepare("UPDATE desk_counts SET n = n - 1 WHERE day = ? AND who = ? AND what = 'paper' AND n > 0").bind(day, id).run();
const taken = (error) => /UNIQUE|PRIMARY KEY|constraint/i.test(String(error?.message));

/** Glue one on. If somebody else got there first, it goes on after theirs. */
export async function glue(db, ip, { name, line }) {
  const me = await who(db, ip);
  const last = await end(db);
  if (last.n > 0 && last.name === name && last.line === line) return { strip: last, again: true };      // a double tap is one strip
  if (!await spend(db, me.day, me.id, STRIPS_A_DAY)) return { why: 'slow' };
  if (!await spend(db, me.day, 'everybody', STRIPS_A_DAY_ALL)) { await refund(db, me.day, me.id); return { why: 'full' }; }
  for (let go = 0; go < 8; go++) {
    const before = go ? await end(db) : last;
    const strip = { n: before.n + 1, prev: before.print, at: seconds(), name, line };
    strip.print = await fingerprint(strip);
    try {
      await db.prepare(`INSERT INTO paper_strips (${COLUMNS}) VALUES (?, ?, ?, ?, ?, ?)`).bind(strip.n, strip.prev, strip.print, strip.at, strip.name, strip.line).run();
      return { strip };
    } catch (error) { if (!taken(error)) throw error; }
  }
  await refund(db, me.day, me.id); await refund(db, me.day, 'everybody');
  return { why: 'full' };
}

/** Somebody thinks a strip shouldn't be up. Counted once for each of them; a person or the desk decides. */
export async function report(db, ip, n) {
  const me = await who(db, ip);
  await db.prepare('INSERT INTO paper_reports (n, who) SELECT ?, ? WHERE EXISTS (SELECT 1 FROM paper_strips WHERE n = ?) ON CONFLICT DO NOTHING').bind(n, await hash(`paper:${me.id}`), n).run();
}
export const reported = async (db) => (await db.prepare('SELECT n, COUNT(*) AS times FROM paper_reports GROUP BY n ORDER BY times DESC, n LIMIT 50').all()).results.map((r) => [r.n, r.times]);
