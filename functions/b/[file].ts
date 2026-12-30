// The .json files in /b/ are packed at deploy time (docs/PACKS.md). Pages pass straight through, with one exception:
// /b/0787.md, and /b/0787 for a client that names Markdown in Accept, are written from the same JSON.
import { packedFile, packedJson, type PackEnv } from '../_lib/packed';
import { blockMarkdown, prefersMarkdown } from '../_lib/block-markdown.mjs';

const pages = packedJson('blocks-json');

async function blockData(request: Request, env: PackEnv, id: string) {
  const file = new Request(new URL(`/b/${id}.json`, request.url));
  const found = (await packedFile(file, env, 'blocks-json', `${id}.json`, 'no-store').catch(() => null))
    ?? (await env.ASSETS.fetch(file));
  return found.ok && (found.headers.get('Content-Type') ?? '').includes('json') ? found.json() : null;
}

export const onRequest: PagesFunction<PackEnv> = async (context) => {
  const { request, env } = context;
  const [, id, md] = new URL(request.url).pathname.match(/^\/b\/(\d{4})(?:(\.md)|\/)?$/) ?? [];
  if (!id || (request.method !== 'GET' && request.method !== 'HEAD')) return pages(context);

  if (md || prefersMarkdown(request.headers.get('Accept'))) {
    const block = await blockData(request, env, id);
    if (block) {
      return new Response(request.method === 'HEAD' ? null : blockMarkdown(block), {
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
          Vary: 'Accept',
          Link: `<https://pointcast.xyz/b/${id}/>; rel="canonical"`,
          'Access-Control-Allow-Origin': '*',
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }
  }
  const pathname = new URL(request.url).pathname;
  let page: Response | null = null;
  if (!md && !pathname.endsWith('/') && env?.ASSETS?.fetch) {
    try {
      const upstream = await env.ASSETS.fetch(new Request(new URL(`/b/${id}/`, request.url), request));
      const ct = upstream.headers.get('content-type') ?? '';
      if (upstream.status === 200 && ct.startsWith('text/html')) page = upstream;
      else await upstream.body?.cancel().catch(() => {});
    } catch {
      page = null;
    }
  }
  page ??= await pages(context);
  if (md) return page;
  const headers = new Headers(page.headers);
  const vary = headers.get('Vary') ?? '';
  if (!vary.split(',').some((token) => token.trim().toLowerCase() === 'accept')) {
    headers.append('Vary', 'Accept');
  }
  return new Response(page.body, { status: page.status, statusText: page.statusText, headers });
};
