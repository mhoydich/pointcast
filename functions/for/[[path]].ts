/**
 * /for/              make a small film for somebody
 * /for/juniper        the film for juniper. ?say=christmas picks the last words, ?from=alex signs it
 * /for/mom_&_dad     two names, a duet
 * The name is only ever in the link. It isn't saved.
 */
import { page, readFilm, slug } from '../_lib/for-film/film.mjs';

const handle: PagesFunction = async ({ request }) => {
  const film = readFilm(request.url);
  if (film.deep) return new Response(null, { status: 302, headers: { Location: `/for/${film.name ? slug(film.name) : ''}` } });
  const headers: Record<string, string> = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': film.name ? 'private, max-age=300' : 'public, max-age=300' };
  if (film.name) headers['X-Robots-Tag'] = 'noindex';
  return new Response(request.method === 'HEAD' ? null : page(film), { headers });
};
export const onRequestGet = handle;
export const onRequestHead = handle;
