// What everybody had for lunch (officenoun.xyz/lunch/): fifteen things on the counter, one number each, by date.
// A tap adds one. Who tapped isn't kept.
import { ensureSchema as desks, who } from './desks-store.mjs';

export const FOODS = ['soup', 'bread', 'noodles', 'rice', 'potatoes', 'greens', 'fish', 'chicken', 'eggs', 'pizza', 'pot', 'leftovers', 'cake', 'coffee', 'nothing'];
export const A_DAY = 6; // per connection: a kitchen table can share one
const DAY = 86400000;

/** The date where the person is. Noon on one date happens inside one UTC day, give or take an hour, so a day either side is plenty. */
export function readDay(d, now = Date.now()) {
  if (typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
  const at = Date.parse(`${d}T00:00:00Z`);
  if (Number.isNaN(at) || new Date(at).toISOString().slice(0, 10) !== d) return null;
  return Math.abs(at - Math.floor(now / DAY) * DAY) <= DAY ? d : null;
}
export const readFood = (f) => (FOODS.includes(f) ? f : null);

const TABLE = 'CREATE TABLE IF NOT EXISTS lunches (day TEXT NOT NULL, food TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (day, food))';
const made = new WeakSet();

async function ready(db) {
  if (made.has(db)) return;
  await desks(db); // today's salt and today's allowances live with the desks, and are gone in a day or two
  await db.prepare(TABLE).run();
  made.add(db);
}

/** True when it was counted, false when this connection has had enough lunches for one day. */
export async function add(db, ip, day, food) {
  await ready(db);
  const me = await who(db, ip);
  const ok = await db.prepare(`INSERT INTO desk_counts (day, who, what, n) VALUES (?, ?, 'lunch', 1)
    ON CONFLICT(day, who, what) DO UPDATE SET n = n + 1 WHERE desk_counts.n < ? RETURNING n`).bind(me.day, me.id, A_DAY).first();
  if (!ok) return false;
  await db.prepare('INSERT INTO lunches (day, food, n) VALUES (?, ?, 1) ON CONFLICT(day, food) DO UPDATE SET n = n + 1').bind(day, food).run();
  return true;
}

const add_up = (rows) => rows.reduce((sum, r) => sum + r.n, 0);
/** One day's board, and everything anybody has ever had. */
export async function board(db, day) {
  await ready(db);
  const { results: today } = await db.prepare('SELECT food, n FROM lunches WHERE day = ? ORDER BY n DESC, food').bind(day).all();
  const { results: ever } = await db.prepare('SELECT food, SUM(n) AS n FROM lunches GROUP BY food ORDER BY n DESC, food').all();
  const as = (rows) => Object.fromEntries(rows.map((r) => [r.food, r.n]));
  return { day, lunches: add_up(today), foods: as(today), ever: add_up(ever), all: as(ever) };
}
