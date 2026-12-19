/**
 * GET /pin/<slug>?from=toy  Counts one visit to a Paint Chips board, then redirects to the Pinterest board.
 * Bots and link previews are sent on without being counted. Nothing about the visitor is stored.
 */
import { classifyUA } from '../api/visit.ts';
import { PIN_KEY_PREFIX, addVisit, findBoard, sourceOf, type PinTally } from '../_lib/pin-boards.ts';

interface Env { VISITS?: KVNamespace }

export const onRequestGet: PagesFunction<Env> = async ({ request, env, params, waitUntil }) => {
  const board = findBoard(String(params.slug || ''));
  if (!board) return new Response('Board not found.', { status: 404 });
  const url = new URL(request.url);
  const human = classifyUA(request.headers.get('user-agent') || '') === 'human';
  if (human && env.VISITS) {
    const key = PIN_KEY_PREFIX + board.slug;
    const day = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });
    waitUntil((async () => {
      try {
        const prev = await env.VISITS!.get<PinTally>(key, 'json');
        await env.VISITS!.put(key, JSON.stringify(addVisit(prev, sourceOf(url.searchParams.get('from')), day)));
      } catch { /* counting is best-effort; the redirect always happens */ }
    })());
  }
  return new Response(null, { status: 302, headers: { location: board.url, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
};
