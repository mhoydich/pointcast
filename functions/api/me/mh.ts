// A private, opt-in bookmark for one public station. No inbox, addresses,
// read receipts, client-supplied IDs or imported files. Like other PointCast
// preferences, KV may take time to reflect an edit at another location.
import { authJson, readSessionFromRequest, type AuthEnv } from '../auth/session.ts';
import { MH } from '../../../public/sparrow-stations/pins.js';

export const onRequest: PagesFunction<AuthEnv> = async ({ request, env }) => {
  const { method, headers } = request;
  if (!['GET', 'PUT', 'DELETE'].includes(method)) {
    return authJson({ ok: false }, { status: 405, headers: { Allow: 'GET, PUT, DELETE' } });
  }
  if (method !== 'GET') {
    if (headers.get('Origin') !== new URL(request.url).origin ||
        (headers.has('Sec-Fetch-Site') && headers.get('Sec-Fetch-Site') !== 'same-origin')) {
      return authJson({ ok: false }, { status: 403 });
    }
    if (request.body && !(await request.body.getReader().read()).done) {
      return authJson({ ok: false }, { status: 400 });
    }
  }
  try {
    if (!env.USERS) return authJson({ ok: false }, { status: 503 });
    const current = await readSessionFromRequest(request, env);
    if (!current) return method === 'GET' ? authJson({ ok: true, signedIn: false })
      : authJson({ ok: false, signedIn: false }, { status: 401 });

    // Detect a different account signing in between showing and clicking the
    // button. Authorization always comes from the first-party session.
    const bytes = new TextEncoder().encode('pointcast:mh:v1:' + current.user.userId);
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    const scope = Array.from(hash, n => n.toString(16).padStart(2, '0')).join('');
    const key = 'station-follow:mh:v1:' + scope;
    if (method !== 'GET' && headers.get('X-PointCast-Account') !== scope) {
      return authJson({ ok: false }, { status: 409 });
    }
    if (method === 'PUT') await env.USERS.put(key, MH.genesis);
    if (method === 'DELETE') await env.USERS.delete(key);
    const following = method === 'GET' ? await env.USERS.get(key) === MH.genesis : method === 'PUT';
    return authJson({ ok: true, signedIn: true, scope, following });
  } catch {
    return authJson({ ok: false }, { status: 503 });
  }
};
