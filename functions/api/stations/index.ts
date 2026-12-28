// GET /api/stations — public directory of personal broadcast stations on PointCast.
// Includes PointCast MH alongside user-published personal stations in AUTH_DB.
import { readSessionFromRequest, type AuthEnv } from '../auth/session.ts';
import { countStations, listStations } from '../../_lib/stations-store.mjs';
import { SITE_ORIGIN } from '../../_lib/station-protocol.mjs';

type StationsEnv = AuthEnv & {
  ASSETS?: { fetch: (request: Request) => Promise<Response> };
};

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });
}

async function readMhSummary(env: StationsEnv, origin: string) {
  try {
    if (!env.ASSETS?.fetch) return null;
    const res = await env.ASSETS.fetch(new Request(new URL('/mh/latest.json', origin)));
    if (!res.ok) return null;
    const feed = await res.json() as any;
    const latest = feed?.blocks?.[0];
    const st = feed?.station;
    if (!st || !latest) return null;
    return {
      code: 'MH',
      owner: st.owner,
      genesis: st.genesis,
      height: st.height,
      tip_hash: st.tip_hash,
      state_root: st.state_root,
      pinned_post: st.pinned_post,
      shows: st.shows,
      latest_title: latest.title,
      latest_note: latest.dek || '',
      latest_at: latest.timestamp,
      created_at: feed.blocks.at(-1)?.timestamp || latest.timestamp,
      updated_at: feed.updated_at,
      url: '/mh/',
      signed_file: '/mh/station.json',
      latest_url: '/mh/latest.json',
      feed_url: '/mh/feed.xml',
      featured: true,
    };
  } catch {
    return null;
  }
}

export const onRequest: PagesFunction<StationsEnv> = async ({ request, env }) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return json({ ok: false, error: 'method-not-allowed' }, 405, { Allow: 'GET, HEAD, OPTIONS' });
  }

  const url = new URL(request.url);
  const mine = url.searchParams.get('mine') === '1';
  const owner = url.searchParams.get('owner')?.trim() || null;
  const limit = Number(url.searchParams.get('limit') || '50');
  const offset = Number(url.searchParams.get('offset') || '0');

  if (owner && !/^tz[12][1-9A-HJ-NP-Za-km-z]{33}$/.test(owner)) {
    return json({ ok: false, error: 'bad-owner', message: 'Invalid station owner address.' }, 400);
  }

  if (mine) {
    const current = await readSessionFromRequest(request, env);
    if (!current) {
      return json({ ok: true, signedIn: false, stations: [] }, 200, {
        'Cache-Control': 'private, no-store',
        'Access-Control-Allow-Origin': url.origin,
      });
    }
    if (!env.AUTH_DB) {
      return json({ ok: false, error: 'storage-unavailable' }, 503, { 'Cache-Control': 'private, no-store' });
    }
    const stations = await listStations(env.AUTH_DB, { limit, offset, userId: current.user.userId });
    return json({ ok: true, signedIn: true, stations, total: stations.length }, 200, {
      'Cache-Control': 'private, no-store',
      'Access-Control-Allow-Origin': url.origin,
    });
  }

  const mh = await readMhSummary(env, url.origin || SITE_ORIGIN);
  let hosted: any[] = [];
  let hostedTotal = 0;
  let storage: 'ok' | 'unavailable' = 'ok';
  if (env.AUTH_DB) {
    try {
      hosted = await listStations(env.AUTH_DB, { limit, offset, owner });
      hostedTotal = owner ? hosted.length : await countStations(env.AUTH_DB);
    } catch {
      storage = 'unavailable';
    }
  } else {
    storage = 'unavailable';
  }

  const includeMh = mh && offset === 0 && (!owner || mh.owner === owner);
  const stations = includeMh ? [mh, ...hosted] : hosted;
  const total = hostedTotal + (mh && (!owner || mh.owner === owner) ? 1 : 0);

  return json({
    ok: true,
    origin: SITE_ORIGIN,
    format: 'pointcast.home/station/v1',
    total,
    storage,
    stations,
  }, 200, {
    'Cache-Control': 'public, max-age=15, s-maxage=30',
  });
};
