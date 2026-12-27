// The big board on officenoun.xyz/market/floor, remembered hour by hour, so the page can say how much money came into or
// went out of each coin's pools in a day. Jupiter says what's in there now; this keeps what was. The first reader in each
// hour has it taken down.
const HOUR = 3600000, KEEP = 40 * 24;
export const hourOf = (now) => Math.floor(now / HOUR);
const made = new WeakSet();
async function ready(db) {
  if (made.has(db)) return;
  await db.prepare('CREATE TABLE IF NOT EXISTS floor_board (hour INTEGER PRIMARY KEY, asked INTEGER NOT NULL, at INTEGER, want INTEGER, coins TEXT)').run();
  made.add(db);
}

const get = async (url, ask) => { const r = await ask(url, { signal: AbortSignal.timeout(8000), headers: { accept: 'application/json' } }); if (!r.ok) throw new Error('said ' + r.status); return r.json(); };
const whole = (n) => (Number.isFinite(n) && n >= 0 ? Math.round(n) : null);
const sum = (a, b) => (a === undefined && b === undefined ? NaN : (a || 0) + (b || 0));
// What each coin's worth on paper, the money in it, what's traded in a day, and how much of that didn't come through a bot.
// What Jupiter doesn't say goes down as null, never as nothing: a gap mustn't look like money leaving.
export async function count(ask = fetch) {
  const { coins } = await get('https://officenoun.xyz/market/floor/board.json', ask), ids = coins.map((c) => c.mint).filter((m) => /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(m)).slice(0, 99);
  const list = await get('https://lite-api.jup.ag/tokens/v2/search?query=' + ids.join(','), ask), out = {};
  for (const t of list) {
    if (!ids.includes(t.id) || whole(t.liquidity) === null) continue;
    const d = t.stats24h || {}, traded = whole(sum(d.buyVolume, d.sellVolume));
    out[t.id] = [whole(t.mcap), whole(t.liquidity), traded, traded === null ? null : whole(sum(d.buyOrganicVolume, d.sellOrganicVolume)) ?? 0];
  }
  if (Object.keys(out).length < ids.length * 0.8) throw new Error('only ' + Object.keys(out).length);
  return { want: ids.length, coins: out };
}

// One reader an hour gets to do it. If it goes wrong, another can try a minute later.
export async function take(db, now, ask = fetch) {
  await ready(db); const hour = hourOf(now);
  const mine = await db.prepare('INSERT INTO floor_board (hour, asked) VALUES (?1, ?2) ON CONFLICT(hour) DO UPDATE SET asked = ?2 WHERE coins IS NULL AND asked <= ?2 - 60000 RETURNING hour').bind(hour, now).first(); if (!mine) return false;
  const { want, coins } = await count(ask);
  await db.prepare('UPDATE floor_board SET at = ?, want = ?, coins = ? WHERE hour = ?').bind(now, want, JSON.stringify(coins), hour).run();
  await db.prepare('DELETE FROM floor_board WHERE hour < ?').bind(hour - KEEP).run(); return true;
}
// The board as it was about this many hours ago: the nearest one we have, within a tenth of that.
export async function ago(db, now, hours) {
  await ready(db); const want = hourOf(now) - hours, slack = Math.max(1, Math.round(hours / 10));
  const r = await db.prepare('SELECT at, coins FROM floor_board WHERE coins IS NOT NULL AND hour BETWEEN ? AND ? ORDER BY ABS(hour - ?) LIMIT 1').bind(want - slack, want + slack, want).first();
  return r ? { at: Math.round(r.at / 1000), coins: JSON.parse(r.coins) } : null;
}
// Every hour's totals over all the coins, oldest first. An hour that's missing a coin is left out, and so is a total that is.
export async function totals(db, now, hours) {
  await ready(db); const rows = (await db.prepare('SELECT at, want, coins FROM floor_board WHERE coins IS NOT NULL AND hour > ? ORDER BY hour').bind(hourOf(now) - hours).all()).results;
  return rows.map((r) => ({ at: r.at, want: r.want, c: Object.values(JSON.parse(r.coins)) })).filter((r) => r.c.length === r.want)
    .map((r) => [Math.round(r.at / 1000), r.want, ...[0, 1, 2, 3].map((k) => (r.c.some((x) => x[k] === null) ? null : r.c.reduce((n, x) => n + x[k], 0)))]);
}
