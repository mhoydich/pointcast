/**
 * GET /api/listen  Public tallies for the Mixtapes posters: how many people opened each playlist
 * through /listen/<slug>, by source and by day. Counts only; no visitor data.
 */
import { LISTEN_KEY_PREFIX, LISTEN_PLAYLISTS, spotifyUrl, type ListenTally } from '../_lib/listen-playlists.ts';

interface Env { VISITS?: KVNamespace }

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const playlists = await Promise.all(LISTEN_PLAYLISTS.map(async p => {
    const t = env.VISITS ? await env.VISITS.get<ListenTally>(LISTEN_KEY_PREFIX + p.slug, 'json') : null;
    return { slug: p.slug, name: p.name, spotify: spotifyUrl(p), link: `https://pointcast.xyz/listen/${p.slug}`,
      total: t?.total || 0, from: t?.from || {}, days: t?.days || {} };
  }));
  return new Response(JSON.stringify({
    title: 'Mixtapes: listens from the posters',
    note: 'Counts people who opened a playlist through a poster link. Spotify play counts are not public.',
    total: playlists.reduce((s, p) => s + p.total, 0),
    playlists,
  }, null, 2), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=30' } });
};
