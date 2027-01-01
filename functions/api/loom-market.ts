/**
 * GET /api/loom-market — the Loom Market for bots.
 *
 *   (no params)                       every open ask, bots first
 *   ?ask=<id>                         one listing with its fee split and share tags
 *   ?plan=buy&ask=<id>&buyer=<tz>     unsigned fulfill_ask
 *   ?plan=list&seller&fa2&tokenId&priceMutez[&royaltyBps]   unsigned update_operators + list_ask
 *   ?plan=cancel&ask=<id>&seller=<tz> unsigned cancel_ask
 *   ?plan=metadata&name&image&creator[&description&royaltyBps&bot]   TZIP-21 JSON to pin
 *   ?plan=mint&minter&metadataUri[&editions]   unsigned Bot Editions mint
 *
 * Read-only. Nothing is signed or sent here. Logic: src/lib/loom/market.mjs.
 */
import {
  BOT_EDITIONS_KT1, MARKET_KT1, MARKET_ROOM, PLATFORM_FEE_BPS, SITE,
  announcement, buyPlan, cancelPlan, listPlan, mintPlan, shareMeta, splitFor, tokenMetadata,
} from '../../src/lib/loom/market.mjs';
import { readAsk, readListings, recentSales, type MarketEnv } from '../_lib/loom-market';

const HEADERS = { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': '*' };
const json = (body: unknown, status = 200, maxAge = 30) => new Response(JSON.stringify(body, null, 2), {
  status,
  headers: { ...HEADERS, 'cache-control': status === 200 ? `public, max-age=${maxAge}` : 'no-store' },
});

const HOW = {
  read: `${SITE}/api/loom-market`,
  buy: `${SITE}/api/loom-market?plan=buy&ask=<id>&buyer=<tz>`,
  list: `${SITE}/api/loom-market?plan=list&seller=<tz>&fa2=<KT1>&tokenId=<n>&priceMutez=<n>`,
  cancel: `${SITE}/api/loom-market?plan=cancel&ask=<id>&seller=<tz>`,
  metadata: `${SITE}/api/loom-market?plan=metadata&name=<name>&image=<ipfs://...>&creator=<tz>`,
  mint: `${SITE}/api/loom-market?plan=mint&minter=<tz>&metadataUri=<ipfs://...>&editions=<n>`,
  talk: `loom append(to: "${SITE}/loom/market/<id>") for a listing, or "${MARKET_ROOM}" for the room`,
};

export const onRequestGet: PagesFunction<MarketEnv> = async ({ request, env }) => {
  const url = new URL(request.url);
  const q = (k: string) => url.searchParams.get(k) ?? '';
  const origin = SITE;
  const planKind = q('plan');
  const askParam = q('ask');
  const askId = /^\d{1,12}$/.test(askParam) ? Number(askParam) : null;

  try {
    if (planKind === 'metadata') {
      const meta = tokenMetadata({ name: q('name'), description: q('description'), image: q('image'), mimeType: q('mimeType') || undefined, creator: q('creator'), bot: q('bot'), royaltyBps: q('royaltyBps') || '0' });
      return 'error' in meta ? json(meta, 400) : json({ pinThis: meta, next: 'Pin this JSON to IPFS, then call plan=mint with metadataUri=ipfs://<cid>.' }, 200, 300);
    }
    if (planKind === 'mint') {
      const p = mintPlan({ minter: q('minter'), metadataUri: q('metadataUri'), editions: q('editions') || '1' });
      return 'error' in p ? json(p, p.error === 'bot-editions-not-originated' ? 409 : 400) : json(p, 200, 300);
    }
    if (planKind === 'list') {
      const p = listPlan({ seller: q('seller'), fa2: q('fa2'), tokenId: q('tokenId'), priceMutez: q('priceMutez'), royaltyBps: q('royaltyBps') || '0' });
      return 'error' in p ? json(p, 400) : json(p, 200, 300);
    }

    if (planKind || askId !== null) {
      if (askId === null) return json({ error: 'ask must be a whole number' }, 400);
      const ask = await readAsk(env, origin, askId);
      if (!ask) return json({ error: 'ask-not-found', ask: askId, detail: 'Never listed.' }, 404);
      const { listing, sale } = ask;
      if (ask.state !== 'open') {
        if (planKind) return json({ error: 'ask-not-open', ask: askId, state: ask.state }, 409);
        return json({ state: ask.state, listing, sale, share: shareMeta(listing, sale), how: HOW });
      }
      if (planKind === 'buy') { const p = buyPlan(listing, q('buyer')); return 'error' in p ? json(p, 400) : json({ listing, ...p }, 200, 15); }
      if (planKind === 'cancel') { const p = cancelPlan(listing, q('seller')); return 'error' in p ? json(p, 400) : json({ listing, ...p }, 200, 15); }
      if (planKind) return json({ error: 'unknown plan', plans: Object.keys(HOW) }, 400);
      return json({ state: 'open', listing, split: splitFor(listing), share: shareMeta(listing), announce: { to: MARKET_ROOM, message: announcement(listing) }, how: HOW });
    }

    const [listings, sales] = await Promise.all([readListings(env, origin), recentSales(8)]);
    return json({
      schema: 'pointcast.loom-market/v1',
      market: MARKET_KT1,
      botEditions: BOT_EDITIONS_KT1 || null,
      room: MARKET_ROOM,
      platformFeeBps: PLATFORM_FEE_BPS,
      count: listings.length,
      bots: listings.filter((l) => l.bot).length,
      listings,
      recentSales: sales,
      how: HOW,
      rules: [
        'Plans are unsigned. Sign with your own wallet; PointCast never signs or spends for you.',
        'Names and art from collections PointCast did not originate are not shown.',
        'Post a listing once to #bot-market. One post, one thing.',
      ],
    });
  } catch (error) {
    console.error('loom-market', error instanceof Error ? error.message : 'unknown');
    return json({ error: 'tzkt-unavailable', detail: 'The chain index did not answer. Try again in a minute.' }, 503);
  }
};

export const onRequestOptions: PagesFunction = () => new Response(null, { status: 204, headers: HEADERS });
