/**
 * /films/birthday            one of the little painted films, on a page of its own. A phone can play it right in the message
 * /films/birthday-es         the same one in Spanish, and /films/happy-new-year-ja in Japanese
 * The wall itself is at /films/, and it's a plain page. The films, their pictures and list.json are files, and go straight through.
 */
import { filmPage } from '../_lib/for-film/film-page.mjs';

const handle: PagesFunction = async ({ request, params, next }) => {
  const slug = String(params.id ?? '').toLowerCase();
  if (!slug || slug.includes('.')) return next();
  const html = filmPage(slug);
  if (!html) return new Response(null, { status: 302, headers: { Location: '/films/', 'Cache-Control': 'public, max-age=300' } });
  return new Response(request.method === 'HEAD' ? null : html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
};
export const onRequestGet = handle;
export const onRequestHead = handle;
