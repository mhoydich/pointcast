/**
 * /og/printer.png?k=<key>: the front of one business card. The drawing is
 * public/printer/cards.mjs. The typefaces are static files next to it (SIL Open
 * Font License, Yellowtail is Apache 2.0), and only the ones a card uses are read.
 */
import art from '../../public/nouns-money/workshop/assets/image-data.json';
import { keyOf } from '../../public/printer/cards.mjs';
import { PLAIN, cardFor, latin, pictureSvg, typeFor } from '../../public/printer/link.mjs';
import { cached, fallback, pngResponse, renderPng } from '../_lib/og-render';

type Env = { ASSETS?: { fetch: (input: Request | string | URL) => Promise<Response> } };

const handle: PagesFunction<Env> = async ({ request, env, waitUntil }) => {
  try {
    const c = cardFor(new URL(request.url).searchParams.get('k') ?? '');
    if (!c || !latin(c)) return Response.redirect(PLAIN, 302);
    const key = `https://pointcast.xyz/og/printer.png?c=1&k=${encodeURIComponent(keyOf(c))}`;
    return await cached(request, key, (p) => waitUntil(p), async () => {
      const svg = await pictureSvg(art, c);
      const type = await Promise.all(typeFor(svg).map(async (path) => {
        const url = new URL(path, request.url), res = env.ASSETS ? await env.ASSETS.fetch(url) : await fetch(url);
        if (!res.ok) throw new Error(`no ${path}`);
        return new Uint8Array(await res.arrayBuffer());
      }));
      return pngResponse(await renderPng(svg, type), 86400, { 'X-PointCast-Card': 'printer' });
    });
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
