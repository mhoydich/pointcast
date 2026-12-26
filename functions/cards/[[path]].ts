/**
 * /cards/                                 the rack: 52 small films and two jokers
 * /cards/juniper?set=brother&from=alex    a box of them for juniper. ?set= is a ready-made box, or cards joined with dots
 * The names are only ever in the link. They aren't saved.
 */
import { boxPage, rackPage, readCards } from '../_lib/for-film/box.mjs';
import { boxPath } from '../_lib/for-film/film.mjs';

const handle: PagesFunction = async ({ request }) => {
  const box = readCards(request.url);
  if (box.deep) return new Response(null, { status: 302, headers: { Location: box.name ? boxPath(box) : '/cards/' } });
  const headers: Record<string, string> = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': box.name ? 'private, max-age=300' : 'public, max-age=300' };
  if (box.name) headers['X-Robots-Tag'] = 'noindex';
  return new Response(request.method === 'HEAD' ? null : box.name ? boxPage(box) : rackPage(), { headers });
};
export const onRequestGet = handle;
export const onRequestHead = handle;
