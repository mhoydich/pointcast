/**
 * /og/hired.png?n=<name>&h=<head>&v=<roll>: the share card for one Get Hired badge.
 * With no name it draws the "now hiring" card. Rules live in public/hired/core.mjs.
 */
import art from '../../public/nouns-money/workshop/assets/image-data.json';
import { cardSvg, cleanName, hire, hirePath } from '../../public/hired/core.mjs';
import { cached, fallback, pngResponse, renderPng } from '../_lib/og-render';

const handle: PagesFunction = async ({ request, waitUntil }) => {
  try {
    const q = new URL(request.url).searchParams;
    const blank = !cleanName(q.get('n'));
    const h = hire(art, blank ? 'pointcast' : q.get('n'), { head: q.get('h') ?? '', roll: q.get('v') ?? 0 });
    const key = `https://pointcast.xyz/og/hired.png?c=1&p=${encodeURIComponent(blank ? '' : hirePath(h))}`;
    return await cached(request, key, (p) => waitUntil(p), async () =>
      pngResponse(await renderPng(cardSvg(art, h, { blank })), 86400, { 'X-PointCast-Card': 'hired' }));
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
