// GET /api/ring/button/MH — an 88 × 31 button drawn from a station's current light.
// The flag and lamp come from the same checked record tower_visit reads.
// No extension on purpose: _routes.json serves *.svg as static files.
import { buttonSvg } from '../../../../public/towers/button.js';
import { ringLight, UNLIT } from '../../../_lib/ring.ts';

type Env = { AUTH_DB?: D1Database, ASSETS?: { fetch: (request: Request) => Promise<Response> } };

export const onRequest: PagesFunction<Env> = async ({ request, env, params }) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const light = await ringLight(env, String(params.code));
  // A missing station still answers with a picture, so a page that links it never shows a broken image.
  return new Response(request.method === 'HEAD' ? null : buttonSvg(light ?? UNLIT), {
    status: light ? 200 : 404,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': light ? 'public, max-age=300' : 'public, max-age=60',
      'Access-Control-Allow-Origin': '*',
      'Cross-Origin-Resource-Policy': 'cross-origin',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'",
      'X-Content-Type-Options': 'nosniff',
    },
  });
};
