/** /og/clips/get-well-soon.png     the wide picture a post shows for a video. A text message gets the video itself */
import { clipNamed, split } from '../../_lib/for-film/clip-files.mjs';
import { cardSvg, stillFor } from '../../_lib/for-film/film.mjs';
import light from '../../_lib/for-film/jost-light.bin';
import small from '../../_lib/for-film/jost-small.bin';
import { cached, fallback, imageDataUri, pngResponse, renderPng } from '../../_lib/og-render';

const handle: PagesFunction<unknown, 'file'> = async ({ request, params, waitUntil }) => {
  const id = clipNamed(String(params.file).replace(/\.png$/, '')), { say, name: made } = split(id), film = { name: '', from: '', say, solo: true, made };
  if (!id || !String(params.file).endsWith('.png')) return new Response('no such picture', { status: 404 });
  try {
    return await cached(request, `https://pointcast.xyz/og/clips/${id}.png?c=1`, (p) => waitUntil(p), async () => {
      const still = await imageDataUri(new URL(stillFor(film), request.url), 2500);
      return pngResponse(await renderPng(cardSvg(film, still), [new Uint8Array(light), new Uint8Array(small)]), still ? 86400 : 120, { 'X-PointCast-Card': 'small-film' });
    });
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
