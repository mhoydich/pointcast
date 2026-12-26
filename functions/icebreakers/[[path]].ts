/**
 * /icebreakers/                              pick a question and send it. ?for=alex&from=sam fills in the names
 * /icebreakers/cake-or-pie                   one question, for nobody in particular
 * /icebreakers/cake-or-pie?a=pie&from=sam    sam's answer to it
 * /icebreakers/today                         today's question. /icebreakers/today.json is the same with the next six, for anybody who posts one
 * With a name on it a question is a card like any other: /for/alex?say=cake&from=sam. Nothing about who asks or answers is saved.
 */
import { askPage } from '../_lib/for-film/box.mjs';
import { askPath, page, readAsk } from '../_lib/for-film/film.mjs';
import { dayThere, feed, questionOn } from '../_lib/for-film/today.mjs';

const handle: PagesFunction = async ({ request }) => {
  const path = new URL(request.url).pathname;
  if (path === '/icebreakers/today.json') return new Response(request.method === 'HEAD' ? null : JSON.stringify(feed(), null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
  if (path === '/icebreakers/today') return new Response(null, { status: 302, headers: { Location: askPath({ say: questionOn(dayThere()) }), 'Cache-Control': 'public, max-age=300' } });
  const film = readAsk(request.url);
  if (film.deep) return new Response(null, { status: 302, headers: { Location: '/icebreakers/' } });
  const named = Boolean(film.from || film.to || film.a), headers: Record<string, string> = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': named ? 'private, max-age=300' : 'public, max-age=300' };
  if (named) headers['X-Robots-Tag'] = 'noindex';
  return new Response(request.method === 'HEAD' ? null : film.say ? page(film) : askPage(film), { headers });
};
export const onRequestGet = handle;
export const onRequestHead = handle;
