/**
 * /og/sign/juniper/alex/sam.png?say=birthday     the picture a text message shows for a card that's going round
 * /og/sign/start.png                             the same for one nobody has started
 */
import light from '../../_lib/for-film/jost-light.bin';
import small from '../../_lib/for-film/jost-small.bin';
import { readSign, signPath, signSvg } from '../../_lib/for-film/sign.mjs';
import { cached, fallback, pngResponse, renderPng } from '../../_lib/og-render';

const handle: PagesFunction = async ({ request, waitUntil }) => {
  const path = new URL(request.url).pathname; if (!path.endsWith('.png')) return new Response('no such picture', { status: 404 });
  const card = path === '/og/sign/start.png' ? { to: '', names: [] as string[], say: 'birthday', sealed: false } : readSign(request.url);
  try {
    return await cached(request, `https://pointcast.xyz/og${card.names.length ? `${signPath(card)}&` : '/sign/start?'}c=1`, (p) => waitUntil(p), async () => pngResponse(await renderPng(signSvg(card), [new Uint8Array(light), new Uint8Array(small)]), 86400, { 'X-PointCast-Card': 'signed-card', ...(card.names.length && { 'X-Robots-Tag': 'noindex' }) }));
  } catch {
    return fallback(request, 'render');
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
