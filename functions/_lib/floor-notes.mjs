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

// One line, single spaces, nothing you can't see. The joiners inside an emoji stay, and so do the ones Arabic, Hindi and
// Bengali are written with. The page has the same few lines, in public/market/floor/numbers.js of mhoydich/officenoun.
const UNSEEN = /(\p{Extended_Pictographic}[\ufe0e\ufe0f\u{1f3fb}-\u{1f3ff}]*(?:\u200d\p{Extended_Pictographic}[\ufe0f\u{1f3fb}-\u{1f3ff}]*)*|[0-9#*]\ufe0f\u20e3|(?=[\p{L}\p{M}])[\p{Script_Extensions=Arabic}\p{Script_Extensions=Devanagari}\p{Script_Extensions=Bengali}][\u200c\u200d](?=(?=[\p{L}\p{M}])[\p{Script_Extensions=Arabic}\p{Script_Extensions=Devanagari}\p{Script_Extensions=Bengali}]))|(?!\s)[\p{Cc}\p{Cf}\p{Co}\p{Cs}\p{Default_Ignorable_Code_Point}\u2800]/gu;
export const tidy = (s) => String(s ?? '').replace(UNSEEN, (_, keep) => keep ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
// Looked for in the plain form of the words, so full-width letters and dots count too.
const LINK = [/https?:|www\.|@[\p{L}\p{N}_.]/iu, /[\p{L}\p{N}][.。](?:com|xyz|fun|io|net|org|app|gg|me|co|site|live|trade|finance|link|ai|dev|lol|wtf|bio|page|shop|top|vip|pro|info|cc|ly|sol|eth|online|store|cash|money|club|world|pw|ru|cn)(?![\p{L}\p{N}])/iu, /[\p{L}\p{N}]\.(?![A-Z][a-z]+(?![\p{L}\p{N}]))[A-Za-z]{2,}(?![\p{L}\p{N}])|\b[a-z0-9-]+。[a-z]{2,}(?![\p{L}\p{N}])/u];
const LONG_KEY = /[1-9A-HJ-NP-Za-km-z]{30,}/, PILED = /\p{M}{5,}/u;
const PROMISE = /\b\d[\d,.]*\s*x\b|guarant|risk[- ]?free|can'?t lose|to the moon|moonshot|稳赚|包赚|保证赚|必涨|百倍|千倍|万倍/i;
const RUDE = /n[i1!]gg|f[a@]gg?[o0]t|k[i1]ke|\bch[i1]nks?\b|\bsp[i1]cs?\b|tr[a@]nn[iy]|h[i1]tler|\br[a@]p(?:e[ds]?|ist|ing)\b|\bcunt|\bped[o0]s?\b|pedoph/i;
// null when it can go up. Otherwise a word for why not.
export function fault(note) {
  if (typeof note !== 'string' || !note || note !== tidy(note)) return 'words';
  if ([...note].length > LONGEST) return 'long';
  const plain = note.normalize('NFKC');
  if ([...LINK, LONG_KEY, PILED, PROMISE, RUDE].some((r) => r.test(plain))) return 'words';
  return /\p{L}/u.test(note) ? null : 'words';
}

export async function signed(wallet, signature, text) {
  const key = keyBytes(wallet), sig = sigBytes(signature); if (!key || !sig) return false;
  try { return await crypto.subtle.verify({ name: 'Ed25519' }, await crypto.subtle.importKey('raw', key, { name: 'Ed25519' }, false, ['verify']), sig, new TextEncoder().encode(text)); } catch { return false; }
}
// From the signature itself, not the letters it was sent in: the last of those can be written sixteen ways.
export async function idOf(signature) {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', sigBytes(signature)));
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
    db.prepare("CREATE TABLE IF NOT EXISTS floor_notes (id TEXT PRIMARY KEY, coin TEXT NOT NULL, wallet TEXT NOT NULL, note TEXT NOT NULL, at INTEGER NOT NULL, had REAL NOT NULL, price REAL NOT NULL, now TEXT NOT NULL DEFAULT 'holds', checked INTEGER NOT NULL, asked INTEGER NOT NULL, down INTEGER NOT NULL DEFAULT 0)"),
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
// One note a day on each coin, six a day from one wallet, four hundred a day in all. If you take yours down you can
// write another, up to the six. Asked first, so nobody waits on Jupiter for nothing, and again as it's written.
const FREE = `(SELECT COUNT(*) FROM floor_notes WHERE wallet = ?1 AND coin = ?2 AND at > ?3 AND down = 0) = 0
  AND (SELECT COUNT(*) FROM floor_notes WHERE wallet = ?1 AND at > ?3) < 6 AND (SELECT COUNT(*) FROM floor_notes WHERE at > ?3) < 400`;
export async function room(db, wallet, coin, now) {
  await ready(db);
  return !!(await db.prepare(`SELECT ${FREE} AS free`).bind(wallet, coin, now - DAY).first())?.free;
}
export async function put(db, r) {
  await ready(db);
  const done = await db.prepare(`INSERT INTO floor_notes (id, coin, wallet, note, at, had, price, now, checked, asked) SELECT ?4, ?2, ?1, ?5, ?6, ?7, ?8, 'holds', ?6, ?6 WHERE ${FREE} ON CONFLICT(id) DO NOTHING RETURNING id`)
    .bind(r.wallet, r.coin, r.at - DAY, r.id, r.note, r.at, r.had, r.price).first();
  return done ? out({ ...r, now: 'holds', checked: r.at }) : null;
}
// The words go. The empty row stays, so the same signature can't put them back.
export async function takeDown(db, id, wallet) {
  await ready(db);
  const row = await db.prepare('SELECT id FROM floor_notes WHERE id = ? AND wallet = ? AND down = 0').bind(id, wallet).first(); if (!row) return false;
  await db.prepare("UPDATE floor_notes SET down = 1, note = '' WHERE id = ? AND wallet = ?").bind(id, wallet).run(); return true;
}
// Look again at the two that haven't been asked about for longest. Whoever marks it as asked does the asking, so a crowd
// reading at once costs one question, and when Jupiter's busy we leave it alone for ten minutes.
export async function lookAgain(db, rows, now, get = fetch) {
  for (const r of rows.filter((r) => now - r.asked > STALE && r.now !== 'gone').sort((a, b) => a.asked - b.asked).slice(0, 2)) {
    if (!(await db.prepare('UPDATE floor_notes SET asked = ? WHERE id = ? AND asked = ? RETURNING id').bind(now, r.id, r.asked).first())) continue;
    const has = await amount(r.wallet, r.coin, get); if (has === null) return;
    await db.prepare('UPDATE floor_notes SET now = ?, checked = ? WHERE id = ?').bind(standing(r.had, has), now, r.id).run();
  }
}
export const show = out;
