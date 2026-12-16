/**
 * GET /listen/<slug>?from=qr  Counts one visit to a Mixtapes poster's playlist, then redirects to Spotify.
 * Bots and link previews are sent on without being counted. Nothing about the visitor is stored:
 * only a per-playlist total, a per-source count and a per-day count.
 */
import { classifyUA } from '../api/visit.ts';
import { LISTEN_KEY_PREFIX, addVisit, findPlaylist, sourceOf, spotifyUrl, type ListenTally } from '../_lib/listen-playlists.ts';

interface Env { VISITS?: KVNamespace }

export const onRequestGet: PagesFunction<Env> = async ({ request, env, params, waitUntil }) => {
  const playlist = findPlaylist(String(params.slug || ''));
  if (!playlist) return new Response('Playlist not found.', { status: 404 });
  const url = new URL(request.url);
  const human = classifyUA(request.headers.get('user-agent') || '') === 'human';
  if (human && env.VISITS) {
    const key = LISTEN_KEY_PREFIX + playlist.slug;
    const day = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
    waitUntil((async () => {
      try {
        const prev = await env.VISITS!.get<ListenTally>(key, 'json');
        await env.VISITS!.put(key, JSON.stringify(addVisit(prev, sourceOf(url.searchParams.get('from')), day)));
      } catch { /* counting is best-effort; the redirect always happens */ }
    })());
  }
  return new Response(null, {
    status: 302,
    headers: { location: spotifyUrl(playlist), 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
  });
};
