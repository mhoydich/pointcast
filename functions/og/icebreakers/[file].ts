/**
 * /og/icebreakers/cake-or-pie.png              the picture a text message or a post shows for a question. ?a=pie&from=sam is an answer
 * /og/icebreakers/all.png                      the same for the page of questions
 */
import { boxSvg } from '../../_lib/for-film/box.mjs';
import { cardSvg, readAsk, readBox, stillFor } from '../../_lib/for-film/film.mjs';
import light from '../../_lib/for-film/jost-light.bin';
import small from '../../_lib/for-film/jost-small.bin';
import { cached, fallback, imageDataUri, pngResponse, renderPng } from '../../_lib/og-render';

const handle: PagesFunction<unknown, 'file'> = async ({ request, params, waitUntil }) => {
  if (!String(params.file).endsWith('.png')) return new Response('no such picture', { status: 404 });
  const film = readAsk(request.url);
  if (!film.say && params.file !== 'all.png') return new Response('no such picture', { status: 404 });
  try {
    return await cached(request, `https://pointcast.xyz/og/icebreakers/${film.say || 'all'}.png?${new URLSearchParams({ a: film.a || '', from: film.from, c: '1' })}`, (p) => waitUntil(p), async () => {
      const still = film.say ? await imageDataUri(new URL(stillFor(film), request.url), 2500) : '';
      const svg = film.say ? cardSvg(film, still) : boxSvg({ name: '', from: '', box: readBox('cake.hotdog.how.window.mugs.real'), rack: { name: 'icebreakers', line: 'small films that ask', size: 500 } });
      const png = await renderPng(svg, [new Uint8Array(light), new Uint8Array(small)]);
      return pngResponse(png, still || !film.say ? 86400 : 120, { 'X-PointCast-Card': 'small-film', ...(film.from && { 'X-Robots-Tag': 'noindex' }) });
    });
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
