/**
 * /two/<key>: the link one person posts when they tell two others about a stop
 * on the network. It exists so the link has its own picture: whose Noun is
 * talking, and which two are listening (/og/two.png). People land on
 * officenoun.xyz/two, which reads the same key after the #. The rules and the
 * drawing live in public/two/core.mjs. Nothing is stored, and the middleware
 * passes this path straight through, so the names are not logged as a visit.
 */
import { HOME, pageHtml } from '../../public/two/core.mjs';

const HEADERS = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };

export const onRequestGet: PagesFunction = ({ request }) => {
  const html = pageHtml(new URL(request.url).pathname.replace(/^\/two\/?/, '').replace(/\/$/, ''));
  return html ? new Response(html, { headers: HEADERS }) : Response.redirect(HOME, 302);
};
