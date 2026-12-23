/**
 * GET /api/x-desk/callback — finishes OAuth. Keeps the grant only if it belongs
 * to @officenoun, encrypted. Shows no token and logs nothing.
 */
import * as desk from '../../_lib/x-desk.mjs';
import * as store from '../../_lib/x-desk-store.mjs';

export async function onRequestGet({ request, env }) {
  const done = (message, status = 200) => desk.page(message, status, desk.cookie('', 0));
  const failed = () => done('Not connected. Start again at /api/x-desk/connect.', 400);
  if (!desk.configured(env)) return done('The X desk is not set up yet: X_DESK_CLIENT_ID and X_DESK_CLIENT_SECRET are missing.', 503);
  try {
    const url = new URL(request.url);
    const state = url.searchParams.get('state') ?? '';
    const code = url.searchParams.get('code') ?? '';
    const browser = (request.headers.get('cookie') ?? '').split(';').map((p) => p.trim())
      .find((p) => p.startsWith(`${desk.COOKIE}=`))?.slice(desk.COOKIE.length + 1) ?? '';
    const shape = /^[a-zA-Z0-9_-]{43}$/u;
    if (!shape.test(state) || !shape.test(browser) || !code || code.length > 2048) return failed();
    const now = desk.io.now();
    await store.ensureSchema(env.AUTH_DB);
    const waiting = await store.read(env.AUTH_DB, `oauth:${state}`, now);
    if (!waiting || !await desk.sameString(browser, JSON.parse(waiting).browser)) return failed();
    // Used once.
    const taken = await store.take(env.AUTH_DB, `oauth:${state}`, now);
    if (!taken) return failed();
    const grant = await desk.tokenRequest(env, desk.io, {
      grant_type: 'authorization_code', code, redirect_uri: desk.REDIRECT_URI, code_verifier: JSON.parse(taken).verifier,
    });
    if (!grant.ok || !grant.refresh) return failed();
    await desk.charge(env, desk.io, desk.PRICE_USD.userRead);
    const who = await desk.io.fetch('https://api.x.com/2/users/me', {
      headers: { Authorization: `Bearer ${grant.access}` }, redirect: 'manual', signal: AbortSignal.timeout(10_000),
    });
    const username = who.ok ? (await who.json().catch(() => null))?.data?.username : null;
    if (typeof username !== 'string') return failed();
    if (username.toLowerCase() !== desk.ACCOUNT) {
      return done(`Refused: that was not @${desk.ACCOUNT}. Nothing was saved. Sign in to X as @${desk.ACCOUNT} and try again.`, 403);
    }
    await store.write(env.AUTH_DB, 'tokens',
      await desk.seal(env, { access: grant.access, refresh: grant.refresh, expiresAt: grant.expiresAt }));
    await store.remove(env.AUTH_DB, 'cool');
    return done(`Connected to @${desk.ACCOUNT}.`);
  } catch {
    return failed();
  }
}
