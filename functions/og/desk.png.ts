/**
 * /og/desk.png?n=<number>&v=<hash>: the picture on a /d/<number> link. The hash
 * names what is on the card, so a change gets a new address. Lettering is Jost
 * Bold (SIL Open Font License), Latin subset.
 */
import { PLAIN_CARD, SITE, cardHash, facts, parseNumber, tongue } from '../_lib/desks.mjs';
import * as store from '../_lib/desks-store.mjs';
import { cardSvg } from '../_lib/desk-card.mjs';
import art from '../_lib/desk-staff-data.json';
import things from '../_lib/desk-things.json';
import { cached, fallback, pngResponse, renderPng } from '../_lib/og-render';
import jost from './two/jost-700-latin.bin';

const handle: PagesFunction<{ AUTH_DB?: D1Database }> = async ({ request, env, waitUntil }) => {
  try {
    const q = new URL(request.url).searchParams;
    const n = parseNumber(q.get('n') ?? '');
    if (n === null) return Response.redirect(PLAIN_CARD, 302);
    await store.ensureSchema(env.AUTH_DB!);
    const f = facts(n, await store.around(env.AUTH_DB!, n));
    const hash = cardHash(f), l = f.state === 'lamp' ? tongue(q.get('l') ?? 'en') : 'en';
    // An old or made-up hash still gets today's card, but not for long.
    const age = q.get('v') === hash ? 86400 : 60;
    return await cached(request, `${SITE}/og/desk.png?n=${n}&v=${hash}&a=${age}${l === 'en' ? '' : `&l=${l}`}`, (p) => waitUntil(p), async () =>
      pngResponse(await renderPng(cardSvg(art, things, f, l), [new Uint8Array(jost)]), age, { 'X-PointCast-Card': 'desk' }));
  } catch {
    return fallback(request, 'render', PLAIN_CARD);
  }
};
export const onRequestGet = handle;
export const onRequestHead = handle;
