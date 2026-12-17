/**
 * GET /api/pins  Public tallies for Paint Chips: how many people opened each Pinterest board
 * through /pin/<slug>, by source and by day. Counts only; no visitor data.
 */
import { PIN_BOARDS, PIN_KEY_PREFIX, type PinTally } from '../_lib/pin-boards.ts';

interface Env { VISITS?: KVNamespace }

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const boards = await Promise.all(PIN_BOARDS.map(async b => {
    const t = env.VISITS ? await env.VISITS.get<PinTally>(PIN_KEY_PREFIX + b.slug, 'json') : null;
    return { slug: b.slug, name: b.name, board: b.url, link: `https://pointcast.xyz/pin/${b.slug}`, toy: `https://pointcast.xyz/chips/${b.slug}/`,
      total: t?.total || 0, from: t?.from || {}, days: t?.days || {} };
  }));
  return new Response(JSON.stringify({
    title: 'Paint Chips: boards opened from the toys and posters',
    note: 'Counts people who opened a Pinterest board through a Paint Chips link. Pinterest view counts are not public.',
    total: boards.reduce((s, b) => s + b.total, 0),
    boards,
  }, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=30' } });
};
