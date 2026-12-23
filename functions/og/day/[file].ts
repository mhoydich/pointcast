/**
 * /og/day/2026-12-22-48213.png       the page to post, 1200 by 1500
 * /og/day/2026-12-22-48213-wide.png  the same result as a link card, 1200 by 630
 * Pictures for the day machine at officenoun.xyz/day. The name is a date and a number from 1 to 115,200, and
 * nothing else is accepted, so every picture says something from the fixed lists in _lib/office-day/core.js.
 */
import { readKey, sheetSvg, wideSvg } from '../../_lib/office-day/core.js';
import { cached, fallback, pngResponse, renderPng } from '../../_lib/og-render';

const handle: PagesFunction<unknown, 'file'> = async ({ request, params, waitUntil }) => {
  const name = /^(.+?)(-wide)?\.png$/.exec(String(params.file));
  const hit = name && readKey(name[1]);
  if (!hit) return new Response('no such day', { status: 404, headers: { 'Cache-Control': 'public, max-age=300' } });
  try {
    return await cached(request, `https://pointcast.xyz/og/day/${name[1]}${name[2] ?? ''}.png?c=1`, (p) => waitUntil(p), async () =>
      pngResponse(await renderPng((name[2] ? wideSvg : sheetSvg)(hit.p, hit.d)), 604800, { 'X-PointCast-Card': 'office-day' }));
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
