/**
 * GET /api/pack/{set}/{version}/{file}/pic — one picture out of a pack. The deploy writes the redirects that lead here
 * (scripts/pack-dist.mjs); src/lib/packs.mjs says why the address looks the way it does.
 */
import { nameFrom } from '../../../../src/lib/packs.mjs';
import { packedFile, type PackEnv } from '../../../_lib/packed';

export const onRequest: PagesFunction<PackEnv> = async ({ request, params, env }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const set = String(params.set);
  const name = nameFrom(set, new URL(request.url).pathname);
  // The version in the address changes with the set, so this exact address never changes its picture.
  const packed = name ? await packedFile(request, env, set, name, 'public, max-age=31536000, immutable') : null;
  if (!packed) {
    return new Response('Not found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=60', 'X-Content-Type-Options': 'nosniff' },
    });
  }
  packed.headers.set('Content-Disposition', `inline; filename="${name.split('/').pop()}"`);
  return packed;
};
