// GET /api/ring/next?from=MH · /api/ring/prev?from=MH · /api/ring/random
// Plain links for a webring. Each answers with a redirect to a Light Tower.
// Add format=json to read the destination instead of following it.
import { ringRandom, ringStep, visit } from '../../_lib/ring.ts';

type Env = { AUTH_DB?: D1Database, ASSETS?: { fetch: (request: Request) => Promise<Response> } };

export const onRequest: PagesFunction<Env> = async ({ request, env, params }) => {
  const headers = { 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...headers, 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS' } });
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return Response.json({ ok: false, error: 'method-not-allowed' }, { status: 405, headers: { ...headers, Allow: 'GET, HEAD, OPTIONS' } });
  }
  const go = String(params.go);
  if (go !== 'next' && go !== 'prev' && go !== 'random') {
    return Response.json({ ok: false, error: 'not-found', use: ['next', 'prev', 'random'] }, { status: 404, headers });
  }
  const url = new URL(request.url);
  const from = url.searchParams.get('from');
  const to = go === 'random' ? await ringRandom(env, from) : await ringStep(env, from, go === 'next');
  if (url.searchParams.get('format') === 'json') {
    return Response.json({ ok: true, from: from || null, to, url: visit(to), button: 'https://pointcast.xyz/api/ring/button/' + to }, { headers });
  }
  return new Response(null, { status: 302, headers: { ...headers, Location: visit(to) } });
};
