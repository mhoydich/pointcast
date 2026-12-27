// Only UTC days, event names, and aggregate counts. No visitor records.
export const readEvent = (value) => ['open', 'done', 'sent'].includes(value) ? value : null;
const made = new WeakSet();
async function ready(db) {
  if (made.has(db)) return;
  await db.prepare("CREATE TABLE IF NOT EXISTS beat_counts (day TEXT NOT NULL, event TEXT NOT NULL CHECK(event IN ('open', 'done', 'sent')), n INTEGER NOT NULL, PRIMARY KEY(day, event))").run();
  made.add(db);
}
const dayAt = (now) => new Date(now).toISOString().slice(0, 10);
export async function add(db, event, now = Date.now()) {
  await ready(db);
  await db.prepare('INSERT INTO beat_counts (day, event, n) VALUES (?, ?, 1) ON CONFLICT(day, event) DO UPDATE SET n = n + 1').bind(dayAt(now), event).run();
}
export async function tally(db, now = Date.now()) {
  await ready(db);
  const today = dayAt(now), yesterday = dayAt(now - 86400000);
  const { results } = await db.prepare('SELECT day, event, n FROM beat_counts WHERE day IN (?, ?)').bind(today, yesterday).all();
  const counts = (day) => ({ day, open: 0, done: 0, sent: 0, ...Object.fromEntries(results.filter((r) => r.day === day).map((r) => [r.event, r.n])) });
  return { today: counts(today), yesterday: counts(yesterday) };
}
