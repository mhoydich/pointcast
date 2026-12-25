/**
 * /og/for/juniper.png?from=alex   the picture a text message shows for pointcast.xyz/for/juniper
 * A still from the film with the name lettered on it, 1200 by 630. ?say= picks the card, and so who is in the picture with him. &a= is an answer to a card that asks. Names go through the same cleaning as the page.
 */
import { cardSvg, readFilm, slug, stillFor } from '../../_lib/for-film/film.mjs';
import light from '../../_lib/for-film/jost-light.bin';
import small from '../../_lib/for-film/jost-small.bin';
import { cached, fallback, imageDataUri, pngResponse, renderPng } from '../../_lib/og-render';

const handle: PagesFunction<unknown, 'file'> = async ({ request, params, waitUntil }) => {
  if (!String(params.file).endsWith('.png')) return new Response('no such picture', { status: 404 });
  const film = readFilm(request.url);
  try {
    return await cached(request, `https://pointcast.xyz/og/for/${slug(film.name || 'someone')}.png?from=${encodeURIComponent(film.from)}&say=${film.name ? film.say : ''}&a=${film.a || ''}&c=3`, (p) => waitUntil(p), async () => {
      const still = await imageDataUri(new URL(stillFor(film), request.url), 2500);
      const png = await renderPng(cardSvg(film, still), [new Uint8Array(light), new Uint8Array(small)]);
      return pngResponse(png, still ? 86400 : 120, { 'X-PointCast-Card': 'small-film', 'X-Robots-Tag': 'noindex' });
    });
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
