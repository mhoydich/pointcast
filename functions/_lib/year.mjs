// Everybody's year, by Rembrandt (officenoun.xyz/year/): how often each of the
// sixteen faces was picked for each month. Twelve letters come in and twelve
// counters go up. The year itself isn't kept, and neither is who sent it.
import { ensureSchema as desks, who } from './desks-store.mjs';

export const A_DAY = 20;
export const SHOWN_FROM = 5; // fewer sheets than this and the counts would nearly be somebody's year
export const readYear = (y) => (typeof y === 'string' && /^[a-p]{12}$/.test(y) ? y : null);

const TABLE = 'CREATE TABLE IF NOT EXISTS year_faces (month INTEGER NOT NULL, face TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (month, face))';
const UP = 'INSERT INTO year_faces (month, face, n) VALUES (?, ?, 1) ON CONFLICT(month, face) DO UPDATE SET n = n + 1';
const made = new WeakSet();

async function ready(db) {
  if (made.has(db)) return;
  await desks(db); // today's salt and today's allowances live with the desks, and are gone in a day or two
  await db.prepare(TABLE).run();
  made.add(db);
}

/** True when it was counted, false when this connection has sent enough for one day. */
export async function add(db, ip, year) {
  await ready(db);
  const me = await who(db, ip);
  const ok = await db.prepare(`INSERT INTO desk_counts (day, who, what, n) VALUES (?, ?, 'year', 1)
    ON CONFLICT(day, who, what) DO UPDATE SET n = n + 1 WHERE desk_counts.n < ? RETURNING n`).bind(me.day, me.id, A_DAY).first();
  if (!ok) return false;
  // month 12 is the pile of sheets
  await db.batch([...[...year].map((face, month) => db.prepare(UP).bind(month, face)), db.prepare(UP).bind(12, '*')]);
  return true;
}

export async function tally(db) {
  await ready(db);
  const { results } = await db.prepare('SELECT month, face, n FROM year_faces ORDER BY month, n DESC, face').all();
  const sheets = results.find((r) => r.month === 12)?.n ?? 0;
  if (sheets < SHOWN_FROM) return { sheets };
  const months = Array.from({ length: 12 }, (_, m) => Object.fromEntries(results.filter((r) => r.month === m).map((r) => [r.face, r.n])));
  return { sheets, most: months.map((m) => Object.keys(m)[0]), months };
}
