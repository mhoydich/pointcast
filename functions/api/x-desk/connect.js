/**
 * GET /api/x-desk/connect — starts OAuth 2.0 with PKCE for the X desk.
 * Anybody may open it; the callback keeps a grant only for @officenoun.
 */
import { rateLimit, rateLimitResponse } from '../../_rate-limit.ts';
import { randomUrlSafeString } from '../auth/_oauth.ts';
import { pkceChallenge } from '../auth/x/_shared.ts';
import * as desk from '../../_lib/x-desk.mjs';
import * as store from '../../_lib/x-desk-store.mjs';

export async function onRequestGet({ request, env }) {
  if (desk.swapped(env)) return desk.page('X_DESK_CLIENT_ID does not look like a client id. The two values may be the wrong way round. If so, make a new client secret, because the old one may have been shown.', 503);
  if (!desk.configured(env)) return desk.page('The X desk is not set up yet: X_DESK_CLIENT_ID and X_DESK_CLIENT_SECRET are missing.', 503);
  // The cookie and the callback live on one address.
  if (new URL(request.url).origin !== desk.ORIGIN) {
    return new Response(null, { status: 302, headers: { Location: `${desk.ORIGIN}/api/x-desk/connect` } });
  }
  const limited = await rateLimit(request, env, { bucket: 'x-desk:connect', windowSec: 600, maxRequests: 5 });
  if (!limited.allowed) return rateLimitResponse(limited, 'five tries every ten minutes');
  try {
    const now = desk.io.now();
    await store.ensureSchema(env.AUTH_DB);
    await env.AUTH_DB.prepare("DELETE FROM x_desk_state WHERE k LIKE 'oauth:%' AND expires_at <= ?").bind(now).run();
    const state = randomUrlSafeString();
    const verifier = randomUrlSafeString();
    const browser = randomUrlSafeString();
    await store.write(env.AUTH_DB, `oauth:${state}`, JSON.stringify({ verifier, browser }), now + desk.STATE_TTL_MS);
    const challenge = await pkceChallenge(verifier);
    const target = new URL('https://x.com/i/oauth2/authorize');
    target.search = new URLSearchParams({
      response_type: 'code', client_id: env.X_DESK_CLIENT_ID, redirect_uri: desk.REDIRECT_URI,
      scope: desk.SCOPES, state, code_challenge: challenge, code_challenge_method: 'S256',
    }).toString();
    return new Response(null, { status: 302, headers: {
      Location: target.toString(), 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer',
      'Set-Cookie': desk.cookie(browser, desk.STATE_TTL_MS / 1000),
    } });
  } catch {
    return desk.page('Could not start. Try again.', 500);
  }
}
