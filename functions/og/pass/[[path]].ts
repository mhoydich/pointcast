/**
 * /og/pass/alex/sam.png     the picture a text message shows for a song that's being passed on: everybody on it, and an empty place
 * /og/pass/start.png        the same with nobody on it yet
 */
import { passPath, passSvg, readPass } from '../../_lib/for-film/pass.mjs';
import light from '../../_lib/for-film/jost-light.bin';
import small from '../../_lib/for-film/jost-small.bin';
import { cached, fallback, pngResponse, renderPng } from '../../_lib/og-render';

const handle: PagesFunction = async ({ request, waitUntil }) => {
  const path = new URL(request.url).pathname; if (!path.endsWith('.png')) return new Response('no such picture', { status: 404 });
  const song = path === '/og/pass/start.png' ? { names: [] as string[] } : readPass(request.url);
  try {
    return await cached(request, `https://pointcast.xyz/og${song.names.length ? passPath(song.names) : '/pass/start'}.png?c=2`, (p) => waitUntil(p), async () => pngResponse(await renderPng(passSvg(song), [new Uint8Array(light), new Uint8Array(small)]), 86400, { 'X-PointCast-Card': 'pass-it-on', ...(song.names.length && { 'X-Robots-Tag': 'noindex' }) }));
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
