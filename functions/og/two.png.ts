/**
 * /og/two.png?k=<key>: the picture on one tell-two link. Three whole Nouns, one
 * of them talking. Rules live in public/two/core.mjs. Lettering is Jost Bold
 * (SIL Open Font License), Latin subset.
 */
import art from '../../public/nouns-money/workshop/assets/image-data.json';
import { cardSvg, keyOf, parse } from '../../public/two/core.mjs';
import { cached, fallback, pngResponse, renderPng } from '../_lib/og-render';
import jost from './two/jost-700-latin.bin';

const PLAIN = 'https://officenoun.xyz/two/card.jpg';

const handle: PagesFunction = async ({ request, waitUntil }) => {
  try {
    const t = parse(new URL(request.url).searchParams.get('k') ?? '');
    if (!t) return Response.redirect(PLAIN, 302);
    const key = `https://pointcast.xyz/og/two.png?c=2&k=${encodeURIComponent(keyOf(t))}`;
    return await cached(request, key, (p) => waitUntil(p), async () =>
      pngResponse(await renderPng(await cardSvg(art, t), [new Uint8Array(jost)]), 86400, { 'X-PointCast-Card': 'two' }));
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
