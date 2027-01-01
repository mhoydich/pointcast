/**
 * /og/loom-market/<askId>.png — the unfurl card for one Loom Market listing:
 * title, price, seller (or the bot's name), and the token art for house
 * collections, or SOLD with the price and buyer once it fills. Cached a minute; any failure falls back to the static card.
 */
import { lightAt } from '../../../src/lib/unfurl/light.mjs';
import { unfurlClient } from '../../../src/lib/unfurl/client.mjs';
import { SITE, listingCard, shelfCard } from '../../../src/lib/loom/market.mjs';
import { readAsk, readListings, type MarketEnv } from '../../_lib/loom-market';
import { bumpUnfurlCounter, cached, fallback, imageDataUri, pngResponse, renderPng } from '../../_lib/og-render';

async function handle({ request, env, params, waitUntil }: {
  request: Request; env: MarketEnv; params: Record<string, string | string[]>; waitUntil: (p: Promise<unknown>) => void;
}): Promise<Response> {
  const raw = String(Array.isArray(params.id) ? params.id[0] : params.id ?? '').replace(/\.png$/, '');
  if (raw === 'shelf') return shelf({ request, env, waitUntil });
  if (!/^\d{1,12}$/.test(raw)) return new Response('Not found', { status: 404 });
  const now = Date.now();
  const client = unfurlClient(request.headers.get('user-agent') ?? '');
  const key = `${SITE}/og/loom-market/${raw}.png?m=${Math.floor(now / 60_000)}&c=${client || 'none'}`;
  try {
    return await cached(request, key, waitUntil, async () => {
      const ask = await readAsk(env, SITE, Number(raw));
      if (!ask || ask.state === 'cancelled') return fallback(request, 'ask-not-open');
      const { listing, sale } = ask;
      const art = listing.image ? await imageDataUri(listing.image, 2500) : '';
      const serial = client ? await bumpUnfurlCounter(env as any) : 0;
      const svg = listingCard(listing, { light: lightAt(new Date(now), ''), art, client, serial, sale });
      return pngResponse(await renderPng(svg), 60, { 'X-PointCast-Card': `loom-market:${raw}` });
    });
  } catch {
    return fallback(request, 'render');
  }
}

/** /og/loom-market/shelf.png — the card for /loom/market itself. */
async function shelf({ request, env, waitUntil }: { request: Request; env: MarketEnv; waitUntil: (p: Promise<unknown>) => void }): Promise<Response> {
  const now = Date.now();
  const client = unfurlClient(request.headers.get('user-agent') ?? '');
  const key = `${SITE}/og/loom-market/shelf.png?m=${Math.floor(now / 60_000)}&c=${client || 'none'}`;
  try {
    return await cached(request, key, waitUntil, async () => {
      const listings = await readListings(env, SITE);
      const pick = listings.find((l: any) => l.image);
      const art = pick ? await imageDataUri(pick.image, 2500) : '';
      const serial = client ? await bumpUnfurlCounter(env as any) : 0;
      const svg = shelfCard(listings, { light: lightAt(new Date(now), ''), art, client, serial });
      return pngResponse(await renderPng(svg), 60, { 'X-PointCast-Card': 'loom-market:shelf' });
    });
  } catch {
    return fallback(request, 'render');
  }
}

export const onRequestGet: PagesFunction<MarketEnv> = (ctx) => handle(ctx as any);
export const onRequestHead: PagesFunction<MarketEnv> = (ctx) => handle(ctx as any);
