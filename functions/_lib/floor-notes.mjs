// Notes on officenoun.xyz/market/floor, each one signed by a wallet that holds the coin.
// The wallet signs words. Nothing here builds, asks for or accepts a transaction.
const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export const DAY = 86400000, WINDOW = 5 * 60000, LONGEST = 200, LEAST = 1, STALE = 10 * 60000;
export const isKey = (s) => typeof s === 'string' && /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(s);

// A Solana address is the public key itself.
export function keyBytes(address) {
  if (!isKey(address)) return null;
  let v = 0n; for (const c of address) v = v * 58n + BigInt(B58.indexOf(c));
  const out = []; while (v > 0n) { out.unshift(Number(v & 255n)); v >>= 8n; }
  for (const c of address) { if (c !== '1') break; out.unshift(0); }
  return out.length === 32 ? Uint8Array.from(out) : null;
}
export function sigBytes(text) {
  if (typeof text !== 'string' || !/^[A-Za-z0-9+/]{86}==$/.test(text)) return null;
  return Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
}

// Exactly what the wallet shows and signs. The server writes it out again from the parts, so there's nothing to misread.
const HEAD = 'officenoun.xyz, the trading floor';
export const noteWords = ({ coin, note, wallet, time }) => `${HEAD}\n\nI'm signing a note. This costs nothing and moves nothing.\n\nNote: ${note}\nCoin: ${coin}\nWallet: ${wallet}\nTime: ${time}`;
export const downWords = ({ id, wallet, time }) => `${HEAD}\n\nI'm taking my note down. This costs nothing and moves nothing.\n\nNote: ${id}\nWallet: ${wallet}\nTime: ${time}`;

export const tidy = (s) => String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
const HIDDEN = /[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u180e\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff\ufff9-\ufffb]|[\u{e0000}-\u{e007f}]/u;
const LINK = /https?:|www\.|\bt\.me\b|@[\w.]|(?:^|[^\d\s])[\w-]*\.(?:com|xyz|fun|io|net|org|app|gg|me|co|site|live|trade|finance|link|ai|dev|lol|wtf|bio|page|shop|top|vip|pro|info|cc|ly|sol|eth|online|store|cash|money|club|world|pw|ru|cn)\b/i;
const LONG_KEY = /[1-9A-HJ-NP-Za-km-z]{30,}/;
const PROMISE = /\b\d[\d,.]*\s*x\b|guarant|risk[- ]?free|can'?t lose|to the moon|moonshot|稳赚|包赚|保证赚|必涨|百倍|千倍|万倍/i;
const RUDE = /n[i1!]gg|f[a@]gg?[o0]t|k[i1]ke|ch[i1]nk|sp[i1]c\b|tr[a@]nn|h[i1]tler|r[a@]pe|cunt|ped[o0]/i;
// null when it can go up. Otherwise a word for why not.
export function fault(note) {
  if (typeof note !== 'string' || !note || note !== tidy(note)) return 'words';
  if ([...note].length > LONGEST) return 'long';
  if (HIDDEN.test(note) || LINK.test(note) || LONG_KEY.test(note) || PROMISE.test(note) || RUDE.test(note)) return 'words';
  return /\p{L}/u.test(note) ? null : 'words';
}

export async function signed(wallet, signature, text) {
  const key = keyBytes(wallet), sig = sigBytes(signature); if (!key || !sig) return false;
  try { return await crypto.subtle.verify({ name: 'Ed25519' }, await crypto.subtle.importKey('raw', key, { name: 'Ed25519' }, false, ['verify']), sig, new TextEncoder().encode(text)); } catch { return false; }
}
export async function idOf(signature) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(signature)));
  return [...h.slice(0, 9)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// How much of the coin a wallet has. null when nobody will say.
const JUP = 'https://lite-api.jup.ag';
const ask = async (url, get) => { const r = await get(url, { signal: AbortSignal.timeout(6000), headers: { accept: 'application/json' } }); if (!r.ok) throw new Error('said ' + r.status); return r.json(); };
export async function amount(wallet, coin, get = fetch) {
  try { const j = await ask(`${JUP}/ultra/v1/holdings/${wallet}`, get); return (j.tokens?.[coin] || []).reduce((n, a) => n + (Number(a.uiAmount) || 0), 0); } catch { return null; }
}
export async function price(coin, get = fetch) {
  try { const p = Number((await ask(`${JUP}/price/v3?ids=${coin}`, get))?.[coin]?.usdPrice); return p > 0 ? p : null; } catch { return null; }
}
// Selling a tenth of it is still holding it. Down to a fiftieth is gone.
export const standing = (had, has) => (has >= had * 0.9 ? 'holds' : has > had * 0.02 ? 'less' : 'gone');

const made = new WeakSet();
async function ready(db) {
  if (made.has(db)) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS floor_notes (id TEXT PRIMARY KEY, coin TEXT NOT NULL, wallet TEXT NOT NULL, note TEXT NOT NULL, at INTEGER NOT NULL, had REAL NOT NULL, price REAL NOT NULL, now TEXT NOT NULL DEFAULT 'holds', checked INTEGER NOT NULL, down INTEGER NOT NULL DEFAULT 0)"),
    db.prepare('CREATE INDEX IF NOT EXISTS floor_notes_coin ON floor_notes (coin, at)'),
    db.prepare('CREATE INDEX IF NOT EXISTS floor_notes_wallet ON floor_notes (wallet, at)'),
  ]);
  made.add(db);
}
const out = (r) => ({ id: r.id, coin: r.coin, wallet: r.wallet, note: r.note, at: Math.round(r.at / 1000), price: r.price, now: r.now, checked: Math.round(r.checked / 1000) });
export async function list(db, coin) {
  await ready(db);
  const q = coin ? db.prepare('SELECT * FROM floor_notes WHERE coin = ? AND down = 0 ORDER BY at DESC LIMIT 30').bind(coin) : db.prepare('SELECT * FROM floor_notes WHERE down = 0 ORDER BY at DESC LIMIT 300');
  return (await q.all()).results;
}
// One note a day on each coin, six a day from one wallet, four hundred a day in all.
export async function room(db, wallet, coin, now) {
  await ready(db);
  const since = now - DAY, n = async (sql, ...a) => (await db.prepare(sql).bind(...a).first())?.n || 0;
  if (await n('SELECT COUNT(*) AS n FROM floor_notes WHERE wallet = ? AND coin = ? AND at > ?', wallet, coin, since)) return 'day';
  if (await n('SELECT COUNT(*) AS n FROM floor_notes WHERE wallet = ? AND at > ?', wallet, since) >= 6) return 'day';
  return await n('SELECT COUNT(*) AS n FROM floor_notes WHERE at > ?', since) >= 400 ? 'full' : null;
}
export async function put(db, r) {
  await ready(db);
  await db.prepare("INSERT INTO floor_notes (id, coin, wallet, note, at, had, price, now, checked) VALUES (?, ?, ?, ?, ?, ?, ?, 'holds', ?) ON CONFLICT(id) DO NOTHING").bind(r.id, r.coin, r.wallet, r.note, r.at, r.had, r.price, r.at).run();
  return out({ ...r, now: 'holds', checked: r.at });
}
// The words go. The empty row stays, so the same signature can't put them back.
export async function takeDown(db, id, wallet) {
  await ready(db);
  const row = await db.prepare('SELECT id FROM floor_notes WHERE id = ? AND wallet = ? AND down = 0').bind(id, wallet).first(); if (!row) return false;
  await db.prepare("UPDATE floor_notes SET down = 1, note = '' WHERE id = ? AND wallet = ?").bind(id, wallet).run(); return true;
}
// Look again at the two that haven't been looked at for longest.
export async function lookAgain(db, rows, now, get = fetch) {
  for (const r of rows.filter((r) => now - r.checked > STALE && r.now !== 'gone').sort((a, b) => a.checked - b.checked).slice(0, 2)) {
    const has = await amount(r.wallet, r.coin, get); if (has === null) return;
    await db.prepare('UPDATE floor_notes SET now = ?, checked = ? WHERE id = ?').bind(standing(r.had, has), now, r.id).run();
  }
}
export const show = out;
