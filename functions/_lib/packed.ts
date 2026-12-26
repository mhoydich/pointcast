/**
 * Hands out files that the deploy packed together (src/lib/packs.mjs, docs/PACKS.md).
 * Everything is read from this deployment's own files: no storage, no other host.
 */
import { PACKS, packable, readShard, shardOf, shardPath } from '../../src/lib/packs.mjs';

export interface PackEnv { ASSETS: { fetch: (request: Request | URL | string) => Promise<Response> } }
interface PackSet { from: string; shards: number; only?: string }

export const packSet = (set: string): PackSet | null => (Object.hasOwn(PACKS, set) ? (PACKS as Record<string, PackSet>)[set] : null);

/** The packed file as a response, or null when this deployment has no such file in a pack. */
export async function packedFile(request: Request, env: PackEnv, set: string, name: string, cache: string): Promise<Response | null> {
  const pack = packSet(set);
  if (!pack || !packable(name)) return null;
  const shard = await env.ASSETS.fetch(new URL(shardPath(set, shardOf(name, pack.shards)), request.url));
  if (!shard.ok) { await shard.body?.cancel(); return null; }
  const file = readShard(new Uint8Array(await shard.arrayBuffer()), name);
  if (!file) return null;

  const headers = new Headers({
    'Content-Type': file.type,
    'Cache-Control': cache,
    ETag: `"${file.tag}"`,
    'Access-Control-Allow-Origin': '*',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN',
  });
  const known = (request.headers.get('If-None-Match') ?? '').split(',').map((tag) => tag.trim().replace(/^W\//, ''));
  if (known.includes(`"${file.tag}"`)) return new Response(null, { status: 304, headers });
  headers.set('Content-Length', String(file.bytes.length));
  return new Response(request.method === 'HEAD' ? null : file.bytes, { headers });
}

/**
 * For data files that sit beside pages, such as /b/0771.json beside /b/0771/. Answers for the .json files in the set's own
 * folder and passes everything else on. When a build wasn't packed, it passes those on too and the file itself answers.
 */
export const packedJson = (set: string): PagesFunction<PackEnv> => async ({ request, env, next }) => {
  const { pathname } = new URL(request.url);
  const from = packSet(set)?.from ?? '';
  const name = from && pathname.startsWith(from) ? pathname.slice(from.length) : '';
  if ((request.method === 'GET' || request.method === 'HEAD') && name.endsWith('.json') && !name.includes('/')) {
    try {
      const packed = await packedFile(request, env, set, name, 'public, max-age=300, s-maxage=3600');
      if (packed) return packed;
    } catch { /* fall through to the file itself */ }
  }
  return next();
};
