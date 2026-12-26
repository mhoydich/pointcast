// POST /api/telegram: where Telegram sends the office bot's updates (functions/_lib/telegram-machine.mjs).
// GET /api/telegram?after=N: the messages it kept, sealed, for the desk. Public, since only the desk's key opens them.
// Both answer 503 until functions/_lib/telegram-key.mjs has a hook.
import { rateLimit, rateLimitResponse } from '../_rate-limit';
import { handle } from '../_lib/telegram-machine.mjs';

export const onRequest: PagesFunction<{ AUTH_DB?: D1Database; PC_RATES_KV?: KVNamespace; VISITS?: KVNamespace }> = async ({ request, env }) => {
  if (request.method === 'GET') {
    const limit = await rateLimit(request, env, { bucket: 'telegram:box', maxRequests: 20 });
    if (!limit.allowed) return rateLimitResponse(limit);
  }
  return handle(request, env);
};
