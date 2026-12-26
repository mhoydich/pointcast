/**
 * /pass/                     start a song
 * /pass/alex/sam/juniper     the song so far. Put your name on the end and pass it on. Eight names and it's finished
 * The names are only ever in the link. They aren't saved.
 */
import { passPage, passPath, readPass } from '../_lib/for-film/pass.mjs';

const handle: PagesFunction = async ({ request }) => {
  const song = readPass(request.url);
  if (!song.tidy) return new Response(null, { status: 302, headers: { Location: song.names.length ? passPath(song.names) : '/pass/' } });
  const headers: Record<string, string> = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': song.names.length ? 'private, max-age=300' : 'public, max-age=300' };
  if (song.names.length) headers['X-Robots-Tag'] = 'noindex';
  return new Response(request.method === 'HEAD' ? null : passPage(song), { headers });
};
export const onRequestGet = handle;
export const onRequestHead = handle;
