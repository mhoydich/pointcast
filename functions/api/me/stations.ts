// Signed-in PointCast account bookmarks for hosted personal stations (/s/<CODE>/ and /mh/).
// Stores only public station identity (code, owner, genesis) scoped to the signed-in user.
// Local imported files, private station keys, and read history never enter this endpoint.
import { authJson, readSessionFromRequest, type AuthEnv } from '../auth/session.ts';
import { MH } from '../../../public/sparrow-stations/pins.js';
import { StationError, normalizeCode } from '../../_lib/station-protocol.mjs';
import {
  addUserFollow, getStationRow, listUserFollows, removeUserFollow, userScopeFor,
} from '../../_lib/stations-store.mjs';

export const onRequest: PagesFunction<AuthEnv> = async ({ request, env }) => {
  const { method, headers } = request;
  if (!['GET', 'PUT', 'DELETE'].includes(method)) {
    return authJson({ ok: false }, { status: 405, headers: { Allow: 'GET, PUT, DELETE' } });
  }
  const url = new URL(request.url);
  if (method !== 'GET') {
    if (headers.get('Origin') !== url.origin ||
        (headers.has('Sec-Fetch-Site') && headers.get('Sec-Fetch-Site') !== 'same-origin')) {
      return authJson({ ok: false }, { status: 403 });
    }
  }
  try {
    if (!env.AUTH_DB) return authJson({ ok: false, error: 'storage-unavailable' }, { status: 503 });
    const current = await readSessionFromRequest(request, env);
    if (!current) {
      return method === 'GET'
        ? authJson({ ok: true, signedIn: false, stations: [] })
        : authJson({ ok: false, signedIn: false }, { status: 401 });
    }

    const scope = await userScopeFor(current.user.userId);
    if (method !== 'GET' && headers.get('X-PointCast-Account') !== scope) {
      return authJson({ ok: false, error: 'account-changed' }, { status: 409 });
    }

    if (method === 'GET') {
      const follows = await listUserFollows(env.AUTH_DB, scope);
      return authJson({
        ok: true,
        signedIn: true,
        scope,
        stations: follows.map((f) => ({
          ...f,
          url: f.code === 'MH' ? '/mh/' : `/s/${f.code}/`,
        })),
      });
    }

    let body: { code?: unknown };
    try {
      body = (await request.json()) as { code?: unknown };
    } catch {
      return authJson({ ok: false, error: 'bad-body' }, { status: 400 });
    }
    const code = normalizeCode(String(body?.code ?? ''));
    if (!code) return authJson({ ok: false, error: 'bad-code' }, { status: 400 });

    if (method === 'DELETE') {
      await removeUserFollow(env.AUTH_DB, scope, code);
      return authJson({ ok: true, signedIn: true, scope, code, following: false });
    }

    // Never accept client-supplied owner/genesis/URLs — resolve from the live hosted station only.
    let target: { code: string; owner: string; genesis: string };
    if (code === 'MH') {
      target = { code: 'MH', owner: MH.owner, genesis: MH.genesis };
    } else {
      const row = await getStationRow(env.AUTH_DB, code);
      if (!row) return authJson({ ok: false, error: 'not-found' }, { status: 404 });
      target = { code: row.code, owner: row.owner, genesis: row.genesis };
    }
    await addUserFollow(env.AUTH_DB, scope, target);
    return authJson({ ok: true, signedIn: true, scope, code, following: true });
  } catch (err) {
    if (err instanceof StationError) {
      return authJson({ ok: false, error: err.code, message: err.message }, { status: err.status });
    }
    return authJson({ ok: false, error: 'unavailable' }, { status: 503 });
  }
};
