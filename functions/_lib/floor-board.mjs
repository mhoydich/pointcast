// The big board on officenoun.xyz/market/floor, remembered hour by hour, so the page can say how much money came into or
// went out of each coin's pools in a day. The money is read off the chain: board.json over there lists the accounts those
// pools keep their SOL, dollars and PUMP in. (Jupiter's "liquidity" won't do: it counts a coin's own tokens wherever other
// coins are paired with it.) The first reader in each hour has it taken down.
const HOUR = 3600000, KEEP = 40 * 24, SOL = 'So11111111111111111111111111111111111111112', PUMP = 'pumpCmXqMfrsAkQ5r49WcJnRayYRqmXz6ae8H7H9Dfn';
// Free ways to read the chain, and how many accounts each takes at once. Plenty of others don't talk to Cloudflare at all.
const CHAIN = [['https://solana-mainnet.gateway.tatum.io', 100], ['https://solana.api.pocket.network', 50], ['https://solana-rpc.publicnode.com', 10], ['https://solana.publicnode.com', 10]];
export const hourOf = (now) => Math.floor(now / HOUR);
const made = new WeakSet();
async function ready(db) {
  if (made.has(db)) return;
  await db.prepare('CREATE TABLE IF NOT EXISTS floor_pools (hour INTEGER PRIMARY KEY, asked INTEGER NOT NULL, at INTEGER, board TEXT)').run();
  made.add(db);
}

const get = async (url, ask) => { const r = await ask(url, { signal: AbortSignal.timeout(8000), headers: { accept: 'application/json' } }); if (!r.ok) throw new Error('said ' + r.status); return r.json(); };
const whole = (n) => (Number.isFinite(n) && n >= 0 ? Math.round(n) : null);
const add = (a, b) => (a === undefined && b === undefined ? NaN : (a || 0) + (b || 0));
const amount = (data) => Number(new DataView(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)).buffer).getBigUint64(0, true));
const keys = (list) => (Array.isArray(list) ? list : []).filter((k) => /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(k));

// What's in each of these accounts. From Cloudflare any of the servers can say no, so each one's asked for whatever the ones
// before it didn't tell us, four questions at a time, twice round. `until` is when it has to be done by: what a reader sets
// off in the background gets thirty seconds, and it still has to be written down after this.
async function held(all, ask, until) {
  const out = {}; let spare = 40;
  for (const [url, most] of [...CHAIN, ...CHAIN]) {
    const need = all.filter((k) => !(k in out)), left = Array.from({ length: Math.ceil(need.length / most) }, (_, i) => need.slice(i * most, (i + 1) * most)); if (!need.length) return out;
    const one = async () => {
      for (let some; (some = left.shift()); ) {
        const rest = until - Date.now(); if (rest < 250 || spare-- <= 0) return;
        try {
          const r = await ask(url, { method: 'POST', signal: AbortSignal.timeout(Math.min(5000, rest)), headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getMultipleAccounts', params: [some, { encoding: 'base64', dataSlice: { offset: 64, length: 8 }, commitment: 'confirmed' }] }) });
          const v = r.ok && (await r.json())?.result?.value; if (!Array.isArray(v) || v.length !== some.length) continue;
          const got = v.map((a) => (a ? amount(a.data[0]) : 0)); some.forEach((k, i) => { out[k] = got[i]; });
        } catch { /* somebody else might tell us */ }
      }
    };
    await Promise.all([one(), one(), one(), one()]);
  }
  if (all.some((k) => !(k in out))) throw new Error('nobody would say'); return out;
}

// For each coin: the SOL, the dollars and the PUMP in its pools, what it's worth on paper, what's traded in a day, and how
// much of that didn't come through a bot. The last three are Jupiter's, and what Jupiter doesn't say goes down as null.
// All of the pools are counted or none are: a gap mustn't look like money leaving.
export async function count(ask = fetch, until = Date.now() + 22000) {
  const board = await get('https://officenoun.xyz/market/floor/board.json', ask);
  const coins = board.coins.filter((c) => keys([c.mint]).length).slice(0, 97).map((c) => ({ mint: c.mint, sol: keys(c.sol), usd: keys(c.usd), pump: keys(c.pump) })), all = coins.flatMap((c) => [...c.sol, ...c.usd, ...c.pump]);
  if (!coins.length || coins.some((c) => !(c.sol.length + c.usd.length + c.pump.length)) || all.length > 200) throw new Error('no accounts to read');
  const [list, has] = await Promise.all([get('https://lite-api.jup.ag/tokens/v2/search?query=' + [SOL, PUMP, ...coins.map((c) => c.mint)].join(','), ask), held(all, ask, until)]);
  const by = new Map(list.map((t) => [t.id, t])), sol = by.get(SOL)?.usdPrice, pump = by.get(PUMP)?.usdPrice; if (!(sol > 0 && pump > 0)) throw new Error('no price');
  const sum = (l, unit) => Math.round((l.reduce((n, k) => n + has[k], 0) / unit) * 1000) / 1000, out = {};
  for (const c of coins) {
    const t = by.get(c.mint) || {}, d = t.stats24h || {}, traded = whole(add(d.buyVolume, d.sellVolume));
    out[c.mint] = [sum(c.sol, 1e9), sum(c.usd, 1e6), sum(c.pump, 1e6), whole(t.mcap), traded, traded === null ? null : whole(add(d.buyOrganicVolume, d.sellOrganicVolume)) ?? 0];
  }
  return { sol, pump, pools: String(board.pools ?? ''), coins: out };
}

// One reader an hour gets to do it. If it goes wrong, another can try a minute later.
export async function take(db, now, ask = fetch) {
  await ready(db); const hour = hourOf(now);
  const mine = await db.prepare('INSERT INTO floor_pools (hour, asked) VALUES (?1, ?2) ON CONFLICT(hour) DO UPDATE SET asked = ?2 WHERE board IS NULL AND asked <= ?2 - 60000 RETURNING hour').bind(hour, now).first(); if (!mine) return false;
  const board = await count(ask);
  await db.prepare('UPDATE floor_pools SET at = ?, board = ? WHERE hour = ?').bind(now, JSON.stringify(board), hour).run();
  await db.prepare('DELETE FROM floor_pools WHERE hour < ?').bind(hour - KEEP).run(); return true;
}
// The board as it was about this many hours ago: the nearest one we have, within a tenth of that.
export async function ago(db, now, hours) {
  await ready(db); const want = hourOf(now) - hours, slack = Math.max(1, Math.round(hours / 10));
  const r = await db.prepare('SELECT at, board FROM floor_pools WHERE board IS NOT NULL AND hour BETWEEN ? AND ? ORDER BY ABS(hour - ?) LIMIT 1').bind(want - slack, want + slack, want).first();
  return r ? { at: Math.round(r.at / 1000), ...JSON.parse(r.board) } : null;
}
// Every hour's totals over all the coins, oldest first, in that hour's dollars. A total that's missing a coin is null. The
// last one says which list of accounts was counted, because two hours only compare if it's the same one.
export async function totals(db, now, hours) {
  await ready(db); const rows = (await db.prepare('SELECT at, board FROM floor_pools WHERE board IS NOT NULL AND hour > ? ORDER BY hour').bind(hourOf(now) - hours).all()).results;
  return rows.map((r) => {
    const b = JSON.parse(r.board), c = Object.values(b.coins), all = (k) => (c.some((x) => x[k] === null) ? null : c.reduce((n, x) => n + x[k], 0));
    return [Math.round(r.at / 1000), c.length, all(3), Math.round(all(0) * b.sol + all(1) + all(2) * b.pump), all(4), all(5), b.pools];
  });
}
