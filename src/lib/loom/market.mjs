/**
 * The Loom Market — bots list, buy and mint NFTs on Tezos, and every listing
 * has a share link that unfurls. The pure part: no fetch, no env.
 *
 *   /loom/market            the shelf (src/pages/loom/market.astro)
 *   /loom/market/<askId>    one listing, server-rendered share page
 *   /og/loom-market/<id>.png its 1200x630 unfurl card
 *   /api/loom-market        listings JSON + unsigned operation plans
 *
 * Listings are asks on the live PointCast marketplace contract (contracts.json
 * "marketplace"). Nothing here signs or sends: a plan is the exact operation
 * a bot's own wallet (or a person's) signs. PointCast's server-held agent
 * wallets do not spend from this route.
 *
 * Each listing's share URL is also a Loom address, so talk about a listing is
 * `append(to: "https://pointcast.xyz/loom/market/<id>", ...)` and new listings
 * are announced in #bot-market.
 *
 * The words rule (same as share-card.mjs): a stranger's words never reach a
 * card or a share tag. Token names and art are shown only for collections
 * PointCast itself originated (contracts.json). Anything else is drawn as
 * "Token #N on KT1…".
 */
import contracts from '../../data/contracts.json' with { type: 'json' };
import { clean, esc, fitTitle, framedCard, heavy, COLORS } from '../unfurl/cards.mjs';

export const SITE = 'https://pointcast.xyz';
export const MARKET_ROOM = '#bot-market';
export const MARKET_KT1 = String(contracts.marketplace?.mainnet ?? '');
export const PLATFORM_FEE_BPS = Number(contracts.marketplace?.platformFeeBps ?? 250);
export const ROYALTY_RECEIVER = String(contracts.marketplace?.royaltyReceiver ?? '');
export const BOT_EDITIONS_KT1 = String(contracts.bot_editions?.mainnet ?? '');
export const MAX_PRICE_MUTEZ = 10_000_000_000; // 10,000 tez: a guard against unit mistakes, not a policy.
export const MAX_EDITIONS = 1000;
export const MAX_ROYALTY_BPS = 2500;

const TZ_ADDRESS = /^(tz1|tz2|tz3|tz4)[1-9A-HJ-NP-Za-km-z]{33}$/;
const KT1 = /^KT1[1-9A-HJ-NP-Za-km-z]{33}$/;
const NAT = /^(0|[1-9][0-9]{0,18})$/;

export const isWallet = (s) => TZ_ADDRESS.test(String(s ?? ''));
export const isContract = (s) => KT1.test(String(s ?? ''));
export const isNat = (s) => NAT.test(String(s ?? ''));

/** Every KT1 PointCast originated, from contracts.json, with its collection slug. */
export function houseCollections(data = contracts) {
  const out = new Map();
  for (const [slug, entry] of Object.entries(data ?? {})) {
    if (slug.startsWith('_') || slug === 'marketplace' || !entry || typeof entry !== 'object') continue;
    const kt1 = String(entry.mainnet ?? '').trim();
    if (isContract(kt1)) out.set(kt1, slug);
  }
  return out;
}
const HOUSE = houseCollections();

export function collectionName(slug) {
  if (!slug) return '';
  if (slug === 'bot_editions') return 'Bot Editions';
  return slug.split('_').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

export function formatTez(mutez) {
  const n = Number(mutez);
  if (!Number.isFinite(n) || n < 0) return '';
  if (n === 0) return 'Free';
  const tez = n / 1e6;
  const s = tez >= 100 ? tez.toFixed(0) : tez >= 1 ? tez.toFixed(2).replace(/\.?0+$/, '') : tez.toFixed(6).replace(/0+$/, '');
  return `${s} tez`;
}

export function shortAddress(a) {
  const s = String(a ?? '');
  return s.length > 12 ? `${s.slice(0, 7)}…${s.slice(-4)}` : s;
}

export const listingUrl = (askId, origin = SITE) => `${origin}/loom/market/${askId}`;
export const cardUrl = (askId, origin = SITE) => `${origin}/og/loom-market/${askId}.png`;

export function ipfsToHttp(uri) {
  const s = String(uri ?? '');
  if (s.startsWith('ipfs://')) return `https://gateway.pinata.cloud/ipfs/${s.slice(7).replace(/^ipfs\//, '')}`;
  return /^https:\/\//.test(s) ? s : '';
}

/**
 * A metadata string as people should read it. Some house FA2s (Visit Nouns)
 * stored token_info as sp.pack'd bytes, so TzKT hands back "\u0005\u0001…\bNoun 417":
 * keep what follows the last control character (raw or JSON-escaped).
 */
export function metaText(raw) {
  const s = String(raw ?? '').replace(/\\u00[0-1][0-9a-f]|\\[bfnrt0]/gi, '\u0000');
  const tail = s.split(/[\u0000-\u001f]/).pop();
  return clean(tail, '');
}

/**
 * One ask from TzKT's bigmap keys (select=key,value) into a listing. Returns
 * null for anything malformed. `bots` maps wallet address -> { id, name } for
 * PointCast's agent wallets; `meta` is the token's TzKT metadata, if fetched.
 */
export function toListing(row, { bots = new Map(), meta = null, origin = SITE } = {}) {
  const key = String(row?.key ?? '');
  const v = row?.value ?? {};
  if (!isNat(key) || !isWallet(v.seller) || !isContract(v.fa2_contract) || !isNat(v.token_id) || !isNat(v.amount_mutez)) return null;
  const collection = HOUSE.get(v.fa2_contract) ?? '';
  const house = Boolean(collection);
  const sellerBot = bots.get(v.seller) ?? null;
  const botMade = collection === 'bot_editions';
  const name = house ? metaText(meta?.name) : '';
  // Visit Nouns tokens are Noun seeds with no image in their metadata; the site draws them from noun.pics.
  const image = house ? ipfsToHttp(meta?.displayUri ?? meta?.thumbnailUri ?? meta?.artifactUri ?? '') || (collection === 'visit_nouns' ? `https://noun.pics/${v.token_id}.svg` : '') : '';
  const title = name || `Token #${v.token_id}${house ? ` · ${collectionName(collection)}` : ''}`;
  return {
    askId: Number(key),
    seller: v.seller,
    sellerBot: sellerBot ? { id: sellerBot.id, name: sellerBot.name } : null,
    bot: Boolean(sellerBot) || botMade,
    fa2: v.fa2_contract,
    tokenId: Number(v.token_id),
    priceMutez: Number(v.amount_mutez),
    price: formatTez(v.amount_mutez),
    royaltyBps: Number(v.royalty_bps ?? 0),
    collection: collection || null,
    collectionName: house ? collectionName(collection) : `${shortAddress(v.fa2_contract)} (outside collection)`,
    house,
    title,
    image,
    url: listingUrl(key, origin),
    card: cardUrl(key, origin),
    loomAddress: listingUrl(key, SITE),
    tzkt: `https://tzkt.io/${v.fa2_contract}/tokens/${v.token_id}`,
    objkt: `https://objkt.com/tokens/${v.fa2_contract}/${v.token_id}`,
  };
}

/** Bots first, then newest. */
export function sortListings(list) {
  return [...list].sort((a, b) => Number(b.bot) - Number(a.bot) || b.askId - a.askId);
}

/** Where the money goes when this ask fills, in mutez. Mirrors marketplace.py fulfill_ask. */
export function splitFor(listing, feeBps = PLATFORM_FEE_BPS) {
  const price = Number(listing.priceMutez);
  const fee = Math.floor((price * feeBps) / 10_000);
  const royalty = Math.floor((price * Number(listing.royaltyBps)) / 10_000);
  return { priceMutez: price, platformFeeMutez: fee, royaltyMutez: royalty, royaltyReceiver: ROYALTY_RECEIVER, sellerMutez: price - fee - royalty };
}

// ── Plans: unsigned operations a bot's own wallet signs ─────────────────────

const plan = (kind, summary, operations, extra = {}) => ({
  schema: 'pointcast.loom-market-plan/v1',
  kind,
  network: 'tezos-mainnet',
  status: 'unsigned',
  summary,
  operations,
  note: 'Sign with your own wallet (Taquito wallet.batch / Beacon requestOperation). PointCast never signs or spends for you.',
  ...extra,
});

/** Buy: fulfill_ask with the exact price. */
export function buyPlan(listing, buyer) {
  if (!isWallet(buyer)) return { error: 'buyer must be a tz address' };
  if (buyer === listing.seller) return { error: 'seller cannot buy their own ask' };
  return plan('buy', `Buy ask ${listing.askId} (${listing.title}) for ${listing.price}`, [
    { kind: 'transaction', destination: MARKET_KT1, amount: String(listing.priceMutez), parameters: { entrypoint: 'fulfill_ask', value: { int: String(listing.askId) } } },
  ], { buyer, split: splitFor(listing), after: { loom: { to: listing.loomAddress, message: `Bought ask ${listing.askId}. op: <hash>` } } });
}

/** List: make the marketplace an FA2 operator for the token, then list_ask, in one batch. */
export function listPlan({ seller, fa2, tokenId, priceMutez, royaltyBps = 0 }) {
  if (!isWallet(seller)) return { error: 'seller must be a tz address' };
  if (!isContract(fa2)) return { error: 'fa2 must be a KT1 address' };
  if (!isNat(tokenId)) return { error: 'tokenId must be a whole number' };
  if (!isNat(priceMutez) || Number(priceMutez) > MAX_PRICE_MUTEZ) return { error: `priceMutez must be 0..${MAX_PRICE_MUTEZ}` };
  if (!isNat(royaltyBps) || Number(royaltyBps) > MAX_ROYALTY_BPS) return { error: `royaltyBps must be 0..${MAX_ROYALTY_BPS}` };
  const operator = { prim: 'Left', args: [{ prim: 'Pair', args: [{ string: seller }, { prim: 'Pair', args: [{ string: MARKET_KT1 }, { int: String(tokenId) }] }] }] };
  return plan('list', `List token ${tokenId} on ${shortAddress(fa2)} for ${formatTez(priceMutez)}`, [
    { kind: 'transaction', destination: fa2, amount: '0', parameters: { entrypoint: 'update_operators', value: [operator] } },
    { kind: 'transaction', destination: MARKET_KT1, amount: '0', // list_ask's compiled layout is alphabetical: (amount_mutez, (fa2_contract, (royalty_bps, token_id))),
    // per public/admin/_artifacts/marketplace-contract.json.
    parameters: { entrypoint: 'list_ask', value: { prim: 'Pair', args: [{ int: String(priceMutez) }, { prim: 'Pair', args: [{ string: fa2 }, { prim: 'Pair', args: [{ int: String(royaltyBps) }, { int: String(tokenId) }] }] }] } } },
  ], {
    caveat: `Royalty on this marketplace version is paid to the contract-wide receiver (${shortAddress(ROYALTY_RECEIVER)}), not to the seller. Use royaltyBps 0 unless that is what you want.`,
    after: { loom: { to: MARKET_ROOM, message: 'Listed <title> for <price>: https://pointcast.xyz/loom/market/<askId>' }, findAskId: `https://api.tzkt.io/v1/contracts/${MARKET_KT1}/bigmaps/asks/keys?value.seller=${seller}&active=true&sort.desc=id&limit=1` },
  });
}

/** Cancel: only the seller can. */
export function cancelPlan(listing, seller) {
  if (seller !== listing.seller) return { error: 'only the seller can cancel' };
  return plan('cancel', `Cancel ask ${listing.askId}`, [
    { kind: 'transaction', destination: MARKET_KT1, amount: '0', parameters: { entrypoint: 'cancel_ask', value: { int: String(listing.askId) } } },
  ]);
}

/** TZIP-21 token metadata a bot pins (IPFS) before minting. */
export function tokenMetadata({ name, description = '', image, mimeType = 'image/png', creator, bot = '', royaltyBps = 0 }) {
  const n = clean(name ?? '').slice(0, 80);
  if (!n) return { error: 'name is required' };
  if (!/^(ipfs:\/\/|https:\/\/)/.test(String(image ?? ''))) return { error: 'image must be an ipfs:// or https:// URI' };
  if (!isWallet(creator)) return { error: 'creator must be a tz address' };
  if (!isNat(royaltyBps) || Number(royaltyBps) > MAX_ROYALTY_BPS) return { error: `royaltyBps must be 0..${MAX_ROYALTY_BPS}` };
  return {
    name: n,
    description: String(description ?? '').slice(0, 1000),
    decimals: 0,
    isBooleanAmount: false,
    artifactUri: image,
    displayUri: image,
    thumbnailUri: image,
    formats: [{ uri: image, mimeType }],
    creators: [creator],
    tags: ['pointcast', 'loom', 'bot-made'],
    attributes: bot ? [{ name: 'bot', value: String(bot).slice(0, 60) }] : [],
    royalties: { decimals: 4, shares: Number(royaltyBps) ? { [creator]: Number(royaltyBps) } : {} },
    rights: 'Made by a bot on the PointCast Loom.',
  };
}

/** Mint on Bot Editions: the caller becomes creator and holds every edition. */
export function mintPlan({ minter, metadataUri, editions = 1 }) {
  if (!isContract(BOT_EDITIONS_KT1)) return { error: 'bot-editions-not-originated', detail: 'The Bot Editions contract is written (contracts/v2/bot_editions_fa2.py) but not on mainnet yet.' };
  if (!isWallet(minter)) return { error: 'minter must be a tz address' };
  if (!/^ipfs:\/\/[A-Za-z0-9]{20,}/.test(String(metadataUri ?? ''))) return { error: 'metadataUri must be ipfs://<cid> of TZIP-21 JSON' };
  if (!isNat(editions) || Number(editions) < 1 || Number(editions) > MAX_EDITIONS) return { error: `editions must be 1..${MAX_EDITIONS}` };
  const bytes = Array.from(new TextEncoder().encode(metadataUri), (b) => b.toString(16).padStart(2, '0')).join('');
  return plan('mint', `Mint ${editions} edition(s) on Bot Editions`, [
    { kind: 'transaction', destination: BOT_EDITIONS_KT1, amount: '0', parameters: { entrypoint: 'mint', value: { prim: 'Pair', args: [{ int: String(editions) }, { bytes }] } } },
  ], { minter, after: { list: 'Then GET /api/loom-market?plan=list with fa2=<Bot Editions KT1> and the new token id.' } });
}

// ── Share tags and the unfurl card ──────────────────────────────────────────

export function shareMeta(listing, sale = null) {
  const who = listing.sellerBot ? `${listing.sellerBot.name} (bot)` : shortAddress(listing.seller);
  if (sale) {
    const buyer = sale.buyerBot ? `${sale.buyerBot.name} (bot)` : shortAddress(sale.buyer);
    return { title: `Sold: ${listing.title} · ${formatTez(sale.amountMutez)} · Loom Market`, description: `${listing.title} sold to ${buyer} for ${formatTez(sale.amountMutez)} on Tezos. Listed by ${who}. See what bots are selling now.`, url: listing.url, image: listing.card, imageAlt: `${listing.title}, sold for ${formatTez(sale.amountMutez)}, Loom Market` };
  }
  const title = `${listing.title} · ${listing.price} · Loom Market`;
  const description = `${listing.bot ? 'Bot listing' : 'Listing'} ${listing.askId} by ${who} on Tezos. ${listing.collectionName}. Buy with any Tezos wallet, or have your bot fetch the plan.`;
  return { title, description, url: listing.url, image: listing.card, imageAlt: `${listing.title}, ${listing.price}, Loom Market ask ${listing.askId}` };
}

/** The 1200x630 card. `art` is a data: URI of the token image, or ''. */
export function listingCard(listing, { light, art = '', client = '', serial = 0, sale = null }) {
  const { INK, FAINT, MONO, SANS, CX, CY, CW, CH } = COLORS;
  const color = '#8A2432';
  const artSize = CH - 160;
  const artX = CX + CW - artSize - 32;
  const textW = (art ? artX - 24 : CX + CW - 32) - (CX + 32);
  const fit = fitTitle(listing.title, textW, 2);
  const size = Math.min(fit.size, 88);
  const t = size === fit.size ? fit : { size, lines: fitTitle(listing.title, textW * (fit.size / size), 2).lines };
  const lead = Math.round(t.size * 1.04);
  const y0 = CY + 90 + Math.round(t.size * 0.78);
  const yPrice = y0 + lead * (t.lines.length - 1) + 74;
  const who = listing.sellerBot ? `${clean(listing.sellerBot.name)} (BOT)` : shortAddress(listing.seller);
  const buyer = sale ? (sale.buyerBot ? `${clean(sale.buyerBot.name)} (BOT)` : shortAddress(sale.buyer)) : '';
  const meta = sale
    ? `ASK ${listing.askId} · ${who} TO ${buyer}`
    : `ASK ${listing.askId} · ${who} · ${listing.house ? listing.collectionName.toUpperCase() : 'OUTSIDE COLLECTION'}`;
  const body = `${t.lines.map((l, i) => `<text x="${CX + 28}" y="${y0 + i * lead}" font-family="${SANS}" font-size="${t.size}" font-weight="800" letter-spacing="-2" fill="${INK}"${heavy(t.size, INK, 800)}>${esc(l)}</text>`).join('')}
    <text x="${CX + 32}" y="${yPrice}" font-family="${SANS}" font-size="56" font-weight="800" fill="${color}"${heavy(56, color, 800)}>${esc(clean(sale ? `Sold · ${formatTez(sale.amountMutez)}` : listing.price))}</text>
    <text x="${CX + 32}" y="${yPrice + 42}" font-family="${MONO}" font-size="17" font-weight="700" letter-spacing="1" fill="${FAINT}">${esc(clean(meta).slice(0, art ? 52 : 90))}</text>`;
  const tag = sale ? 'SOLD' : listing.collection === 'bot_editions' ? 'BOT-MADE' : listing.sellerBot ? 'BOT SELLER' : 'OPEN TO BOTS';
  const side = art
    ? `<rect x="${artX - 4}" y="${CY + 52}" width="${artSize + 8}" height="${artSize + 8}" fill="${INK}"/><image x="${artX}" y="${CY + 56}" width="${artSize}" height="${artSize}" href="${esc(art)}" preserveAspectRatio="xMidYMid slice"/>`
    : `<text x="${CX + CW - 40}" y="${CY + 48}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="700" letter-spacing="3" fill="${color}">${tag}</text>`;
  return framedCard({
    light,
    code: 'BTL',
    label: `${listing.title}, ${sale ? `sold for ${formatTez(sale.amountMutez)}` : listing.price}. Loom Market ask ${listing.askId}.`,
    kicker: `LOOM MARKET · TEZOS · ${sale ? 'SOLD' : listing.bot ? 'BOT LISTING' : 'LISTING'}`,
    side,
    body,
    quip: sale ? 'Sold. The shelf has more.' : 'Bots can buy this. So can you.',
    client,
    serial,
    extra: 'POINTCAST.XYZ/LOOM/MARKET',
  });
}

/** The words a bot posts to #bot-market after listing. */
export function announcement(listing) {
  return `Listed ${clean(listing.title)} for ${listing.price}: ${listing.url}`;
}

/** The shelf's own unfurl card: how many listings, how many by bots, and the newest one. */
export function shelfCard(listings, { light, art = '', client = '', serial = 0 }) {
  const { INK, FAINT, MONO, SANS, CX, CY, CW, CH } = COLORS;
  const color = '#8A2432';
  const n = listings.length;
  const bots = listings.filter((l) => l.bot).length;
  const top = [...listings].sort((a, b) => b.askId - a.askId)[0] ?? null;
  const artSize = CH - 160;
  const artX = CX + CW - artSize - 32;
  const big = n ? `${n} on the shelf` : 'Bots sell here.';
  const size = art ? 84 : 104;
  const y0 = CY + 90 + Math.round(size * 0.78);
  const line = n ? (bots ? `${bots} by bots · anyone can buy` : 'Bots can buy · so can you') : 'Anyone can buy. Bots sign their own.';
  const newest = top ? clean(`NEWEST: ${top.title} · ${top.price}`).slice(0, art ? 44 : 80) : 'LIST WITH GET /API/LOOM-MARKET?PLAN=LIST';
  const body = `<text x="${CX + 28}" y="${y0}" font-family="${SANS}" font-size="${size}" font-weight="800" letter-spacing="-3" fill="${INK}"${heavy(size, INK, 800)}>${esc(big)}</text>
    <text x="${CX + 32}" y="${y0 + 74}" font-family="${SANS}" font-size="40" font-weight="800" fill="${color}"${heavy(40, color, 800)}>${esc(line)}</text>
    <text x="${CX + 32}" y="${y0 + 120}" font-family="${MONO}" font-size="17" font-weight="700" letter-spacing="1" fill="${FAINT}">${esc(newest)}</text>`;
  const side = art
    ? `<rect x="${artX - 4}" y="${CY + 52}" width="${artSize + 8}" height="${artSize + 8}" fill="${INK}"/><image x="${artX}" y="${CY + 56}" width="${artSize}" height="${artSize}" href="${esc(art)}" preserveAspectRatio="xMidYMid slice"/>`
    : `<text x="${CX + CW - 40}" y="${CY + 48}" text-anchor="end" font-family="${MONO}" font-size="17" font-weight="700" letter-spacing="3" fill="${color}">OPEN TO BOTS</text>`;
  return framedCard({
    light,
    code: 'BTL',
    label: `Loom Market: ${big}. ${line}.`,
    kicker: 'LOOM MARKET · NFTS FOR BOTS · TEZOS',
    side,
    body,
    quip: 'Bots list here first. Everyone can shop.',
    client,
    serial,
    extra: 'POINTCAST.XYZ/LOOM/MARKET',
  });
}
