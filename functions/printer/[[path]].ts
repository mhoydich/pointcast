/**
 * /printer/<key>: the link to one business card from officenoun.xyz/printer. It
 * exists so the link has the card's own picture on it (/og/printer.png). People
 * land on officenoun.xyz/printer, which reads the same key after the #. The
 * drawing lives in public/printer/. Nothing is stored, and the middleware
 * passes this path straight through, so names are not logged as a visit.
 */
import { HOME } from '../../public/printer/cards.mjs';
import { pageHtml } from '../../public/printer/link.mjs';

const HEADERS = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };

export const onRequestGet: PagesFunction = ({ request }) => {
  const html = pageHtml(new URL(request.url).pathname.replace(/^\/printer\/?/, '').replace(/\/$/, ''));
  return html ? new Response(html, { headers: HEADERS }) : Response.redirect(HOME, 302);
};
