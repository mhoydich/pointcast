/**
 * GET /api/pack/{set}/{file}/pic — one picture out of a pack.
 *
 * Some folders of small pictures are packed into a few files, because Cloudflare Pages takes at most 20,000 files in one
 * deployment (src/lib/packs.mjs). Their old addresses still work: public/_redirects sends them here. This reads the one
 * shard that holds the picture from this deployment's own files and returns the picture. No storage, no other host.
 *
 * Two things about the address. It ends in /pic because public/_routes.json keeps anything that ends in .webp, .svg or
 * .jpg away from Functions. And the file is in the path, not in a query, because Cloudflare fills in :splat only there:
 * in a query the live site sends the word ":splat" itself, although wrangler's local server fills it in.
 */
import { PACKS, nameFrom, packable, readShard, shardOf, shardPath } from '../../../../src/lib/packs.mjs';

interface Env { ASSETS: { fetch: (request: Request | URL | string) => Promise<Response> } }

const missing = () => new Response('Not found', {
  status: 404,
  headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=60', 'X-Content-Type-Options': 'nosniff' },
});

export const onRequest: PagesFunction<Env> = async ({ request, params, env }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const url = new URL(request.url);
  const set = String(params.set);
  const name = nameFrom(set, url.pathname);
  const pack = Object.hasOwn(PACKS, set) ? (PACKS as Record<string, { from: string; shards: number }>)[set] : null;
  if (!pack || !packable(name)) return missing();

  const shard = await env.ASSETS.fetch(new URL(shardPath(set, shardOf(name, pack.shards)), url));
  if (!shard.ok) return missing();
  const file = readShard(new Uint8Array(await shard.arrayBuffer()), name);
  if (!file) return missing();

  const headers = new Headers({
    'Content-Type': file.type,
    'Content-Disposition': `inline; filename="${name.split('/').pop()}"`,
    'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800',
    ETag: `"${file.tag}"`,
    'Access-Control-Allow-Origin': '*',
    'X-Content-Type-Options': 'nosniff',
  });
  const known = (request.headers.get('If-None-Match') ?? '').split(',').map((tag) => tag.trim().replace(/^W\//, ''));
  if (known.includes(`"${file.tag}"`)) return new Response(null, { status: 304, headers });
  headers.set('Content-Length', String(file.bytes.length));
  return new Response(request.method === 'HEAD' ? null : file.bytes, { headers });
};
