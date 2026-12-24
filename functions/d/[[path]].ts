/**
 * /d/<n>: the link to one desk in "a billion desks". It has its own title and
 * picture (/og/desk.png), then the person goes on to officenoun.xyz/desks/#<n>.
 * The middleware passes this path straight through.
 */
import { HOME, facts, pageHtml, parseNumber } from '../_lib/desks.mjs';
import * as store from '../_lib/desks-store.mjs';

const HEADERS = { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=60', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };

export const onRequestGet = async ({ request, env }: { request: Request; env: { AUTH_DB?: D1Database } }) => {
  const n = parseNumber(new URL(request.url).pathname.replace(/^\/d\/?/, '').replace(/\/$/, ''));
  if (n === null) return Response.redirect(HOME, 302);
  try {
    await store.ensureSchema(env.AUTH_DB!);
    return new Response(pageHtml(facts(n, await store.around(env.AUTH_DB!, n))), { headers: HEADERS });
  } catch {
    // Better no card than one that calls a taken desk empty.
    return Response.redirect(`${HOME}#${n}`, 302);
  }
};
export const onRequestHead = onRequestGet;
