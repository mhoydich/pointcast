// The name describes the artwork only. Never include request headers or query strings in a cache key.
import { pictureFor, readName } from '../../../_lib/discord-first-day-picture.mjs';

const headers = { 'content-type': 'image/png', 'cache-control': 'public, max-age=604800', 'x-robots-tag': 'noindex' };
const missing = () => new Response(null, { status: 404, headers: { 'cache-control': 'public, max-age=300' } });

export const onRequestHead = ({ params }) => readName(params?.name) ? new Response(null, { headers }) : missing();

export async function onRequestGet({ params, request, waitUntil, cache = globalThis.caches?.default }) {
  const name = params?.name;
  if (!readName(name)) return missing();
  const key = cache && request && new URL(`/api/discord/badge/${name}`, request.url).href;
  if (key) {
    try {
      const hit = await cache.match(key);
      if (hit) return hit;
    } catch { /* An unavailable cache should never cost someone their badge. */ }
  }
  const response = new Response(await pictureFor(name), { headers });
  if (key && waitUntil) {
    waitUntil(Promise.resolve().then(() => cache.put(key, response.clone())).catch(() => {}));
  }
  return response;
}
