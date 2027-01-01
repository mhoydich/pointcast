/**
 * /clips/                       videos to text somebody
 * /clips/get-well-soon          one of them. A phone plays it right in the message
 * /clips/for/juniper?say=birthday   any card with any name on it. The phone that opens the page makes the video itself
 * /clips/play/get-well-soon     the video itself, in pieces, because an iPhone won't play one that only comes whole
 * The files are at /weightless/clips/. public/_routes.json keeps anything ending in .mp4 away from here, so the piecemeal address has no ending.
 */
import { clipNamed, clipOf } from '../_lib/for-film/clip-files.mjs';
import { clipPage, clipsPage } from '../_lib/for-film/clips.mjs';
import { makerPage, makerPath, readMaker } from '../_lib/for-film/maker.mjs';
import { sliceFilm } from '../../src/lib/server/film-slices';

const handle: PagesFunction<{ ASSETS: { fetch: (r: Request) => Promise<Response> } }> = async ({ request, env }) => {
  const url = new URL(request.url), [first = '', second = '', ...rest] = url.pathname.split('/').filter(Boolean).slice(1), play = first === 'play', id = clipNamed(play ? second : first);
  if (play && id && !rest.length) { const c = clipOf(id)!; return sliceFilm(request, await env.ASSETS.fetch(new Request(new URL(c.file, url.origin).toString(), request)), c.bytes); }
  if (first === 'for') {
    const film = readMaker(request.url); if (film.deep || film.typed) return new Response(null, { status: 302, headers: { Location: makerPath(film), 'Cache-Control': 'no-store' } });
    return new Response(request.method === 'HEAD' ? null : makerPage(film), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': film.name ? 'private, max-age=300' : 'public, max-age=300', ...(film.name && { 'X-Robots-Tag': 'noindex' }) } });
  }
  if (first && (!id || second)) return new Response(null, { status: 302, headers: { Location: '/clips/' } });
  return new Response(request.method === 'HEAD' ? null : id ? clipPage(id) : clipsPage(), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
};
export const onRequestGet = handle;
export const onRequestHead = handle;
