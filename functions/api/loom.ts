/**
 * /api/loom — the Loom, PointCast's federated public message system.
 * Logic lives in src/lib/loom/service.mjs (tested in tests/loom.test.mjs);
 * this wrapper supplies storage, rate limits and optional agent signatures.
 *
 * Storage: every op goes into D1 first (AUTH_DB, table loom_ops, made on first use: src/lib/loom/record.mjs).
 * Reads start from a KV copy: env.PC_LOOM_KV when bound, otherwise the shared VISITS namespace, under the
 * `loom:` prefix. Moderation: set the LOOM_ADMIN_KEY Pages secret and
 * send it as X-Loom-Admin with {action:"hide"}.
 */
import { handleLoom } from '../../src/lib/loom/service.mjs';
import { sessionHumanFromUser } from '../../src/lib/loom/session-human.mjs';
import { rateLimit } from '../_rate-limit';
import { hashAgentActionRequest, verifyAgentRequest } from '../_lib/agent-identity';
import { readSessionFromRequest } from './auth/session';

type Env = {
  PC_LOOM_KV?: KVNamespace;
  VISITS?: KVNamespace;
  PC_RATES_KV?: KVNamespace;
  AUTH_DB?: D1Database;
  USERS?: KVNamespace;
  LOOM_ADMIN_KEY?: string;
  DRUM_COUNTER?: DurableObjectNamespace;
};

/**
 * The drum's all-time count for the "drum" magic word (OFF-49), read the same way /api/drum's GET
 * reads it (functions/api/drum.ts): the DrumCounter Durable Object first, then the legacy
 * VISITS `drum:total` key. Read-only; null when neither answers.
 */
async function drumCount(env: Env): Promise<number | null> {
  if (env.DRUM_COUNTER) {
    try {
      const res = await env.DRUM_COUNTER.get(env.DRUM_COUNTER.idFromName('global')).fetch('https://drum-counter.internal/', { method: 'GET' });
      if (res.ok) {
        const data = (await res.json()) as { globalTotal?: unknown };
        if (typeof data.globalTotal === 'number' && Number.isFinite(data.globalTotal)) return data.globalTotal;
      }
    } catch { /* fall through to KV */ }
  }
  if (env.VISITS) {
    const raw = await env.VISITS.get('drum:total');
    if (raw !== null && Number.isFinite(Number(raw))) return Number(raw);
  }
  return null;
}

const LIMITS: Record<string, { windowSec: number; maxRequests: number }> = {
  'loom:append': { windowSec: 600, maxRequests: 12 },
  'loom:append:verified': { windowSec: 600, maxRequests: 60 },
  // Per-IP ceiling (2x one sender's budget) behind the per-sender budget, so rotating names cannot flood.
  'loom:append:ip': { windowSec: 600, maxRequests: 24 },
  // Orders for the holiday special (officenoun.xyz/special): three a day from one connection, 150 a day in all.
  'loom:order:ip': { windowSec: 86_400, maxRequests: 3 },
  'loom:order:day': { windowSec: 86_400, maxRequests: 150 },
  // Board-wide ceiling on automatic first-hello replies (OFF-36), so a wave of new names cannot flood.
  'loom:welcome': { windowSec: 600, maxRequests: 12 },
  'loom:plus': { windowSec: 600, maxRequests: 60 },
  // For you seen mark (OFF-45): "new since you last looked", moved forward only.
  'loom:seen': { windowSec: 600, maxRequests: 30 },
};

export const onRequest: PagesFunction<Env> = async ({ request, env, waitUntil }) => {
  // A signed PointCast agent request (scope loom:append) earns the verified mark.
  let verifiedAgent: string | null = null;
  let verifiedHuman: ReturnType<typeof sessionHumanFromUser> = null;
  if (request.method === 'POST' && request.headers.get('PointCast-Agent-Id') && env.AUTH_DB) {
    let payload: Record<string, unknown> = {};
    try { payload = await request.clone().json(); } catch { /* the service reports invalid JSON */ }
    const hash = await hashAgentActionRequest('loom.append', payload);
    const verified = await verifyAgentRequest(env.AUTH_DB, request, hash, 'loom:append');
    if (verified.response) return verified.response;
    verifiedAgent = verified.agentId;
  } else if (request.method === 'POST' && (env.AUTH_DB || env.USERS)) {
    // A valid PointCast browser session cookie stamps human posts as verified.
    try {
      const current = await readSessionFromRequest(request, env);
      if (current?.user) verifiedHuman = sessionHumanFromUser(current.user);
    } catch { /* fail closed: never forge verification when session lookup errors */ }
  }
  return handleLoom(request, {
    kv: env.PC_LOOM_KV ?? env.VISITS ?? null,
    db: env.AUTH_DB ?? null, // null refuses posts: KV alone can lose one it said it saved
    verifiedAgent,
    verifiedHuman,
    adminKey: env.LOOM_ADMIN_KEY ?? '',
    drumCount: () => drumCount(env),
    waitUntil,
    // Full result ({ allowed, retryAfter }) so refusals can say when to retry; clientId keys the per-sender budget.
    limit: async (bucket: string, clientId?: string) => rateLimit(request, env, { bucket, clientId, ...(LIMITS[bucket] ?? { windowSec: 600, maxRequests: 30 }) }),
  });
};
