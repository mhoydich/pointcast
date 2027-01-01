/**
 * /sign/                                          start a card for somebody
 * /sign/juniper/alex/sam?say=birthday             the card so far. Sign it and pass it on
 * /sign/juniper/alex/sam?say=birthday&sealed=1    it's done, and this is the link juniper gets
 * The names are only ever in the link. They aren't saved.
 */
import { readSign, signPage, signPath } from '../_lib/for-film/sign.mjs';

const handle: PagesFunction = async ({ request }) => {
  const card = readSign(request.url);
  if (!card.tidy) return new Response(null, { status: 302, headers: { Location: card.to ? signPath(card) : '/sign/' } });
  const headers: Record<string, string> = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': card.to ? 'private, max-age=300' : 'public, max-age=300' };
  if (card.to) headers['X-Robots-Tag'] = 'noindex';
  return new Response(request.method === 'HEAD' ? null : signPage(card), { headers });
};
export const onRequestGet = handle;
export const onRequestHead = handle;
