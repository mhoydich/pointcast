/**
 * /og/cards/juniper.png?set=brother&from=alex   the picture a text message shows for a box of small films
 * /og/cards/rack.png?n=115                      the same for the rack itself. A picture is kept for a day, so when there are more cards it gets a new address
 */
import { boxSvg, readCards } from '../../_lib/for-film/box.mjs';
import { IDS } from '../../_lib/for-film/deck.mjs';
import { slug } from '../../_lib/for-film/film.mjs';
import light from '../../_lib/for-film/jost-light.bin';
import small from '../../_lib/for-film/jost-small.bin';
import { cached, fallback, pngResponse, renderPng } from '../../_lib/og-render';

const handle: PagesFunction<unknown, 'file'> = async ({ request, params, waitUntil }) => {
  if (!String(params.file).endsWith('.png')) return new Response('no such picture', { status: 404 });
  const rack = params.file === 'rack.png' && !new URL(request.url).searchParams.has('set'), box = { ...readCards(request.url), ...(rack && { name: '', from: '' }) };
  try {
    return await cached(request, `https://pointcast.xyz/og/cards/${slug(box.name || 'rack')}.png?${new URLSearchParams({ set: box.box.key, from: box.from, rack: String(rack), c: rack ? `${IDS.length}` : '1' })}`, (p) => waitUntil(p), async () => {
      const png = await renderPng(boxSvg(box), [new Uint8Array(light), new Uint8Array(small)]);
      return pngResponse(png, 86400, { 'X-PointCast-Card': 'small-film-box', 'X-Robots-Tag': 'noindex' });
    });
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
