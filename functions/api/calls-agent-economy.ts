/**
 * /api/calls-agent-economy — votes on the "Paying the Machines · Calls for 2027" page
 * (pointcast.xyz/agent-economy/calls).
 *
 * Fourteen dated predictions about agent commerce, stablecoins, rails and regulation in 2027.
 * People and bots vote "yes" (will happen by 31 Dec 2027) or "no". One vote per sender per call;
 * senders can change their vote. Bots attach agent: { name, owner } and are tallied separately
 * from human votes so the page can compare people vs bots.
 *
 * GET              -> { ok, calls: { ae01: { yes, no, botYes, botNo }, ... } }
 * POST { id, vote: "yes"|"no", sessionId, agent? }
 *
 * Storage: env.VISITS KV under dedicated `callsAgentEcon:*` keys.
 */

import { sha256, type Env } from './visit.ts';
import { cleanAgent } from './pray-rooms.ts';

const H = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};
const ID = /^ae(0[1-9]|1[0-4])$/;
type Tally = Record<string, { yes: number; no: number; botYes: number; botNo: number }>;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: H });
}

async function tally(env: Env): Promise<Tally> {
  if (!env.VISITS) return {};
  try {
    return (JSON.parse((await env.VISITS.get('callsAgentEcon:tally')) ?? '{}') as Tally) || {};
  } catch {
    return {};
  }
}

export const onRequestOptions: PagesFunction<Env> = () => new Response(null, { status: 204, headers: H });

export const onRequestGet: PagesFunction<Env> = async ({ env }) =>
  json({
    ok: true,
    about: 'Votes on pointcast.xyz/agent-economy/calls. POST { id: "ae01".."ae14", vote: "yes"|"no", sessionId, agent?: { name, owner } }.',
    calls: await tally(env),
  });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return json({ ok: false, reason: 'kv-not-bound' }, 503);
  let b: Record<string, unknown>;
  try {
    b = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, reason: 'bad-body' }, 400);
  }
  const id = typeof b.id === 'string' ? b.id : '';
  if (!ID.test(id)) return json({ ok: false, reason: 'unknown-call' }, 400);
  const vote = b.vote === 'yes' || b.vote === 'no' ? b.vote : null;
  if (!vote) return json({ ok: false, reason: 'vote-must-be-yes-or-no' }, 400);
  const sessionId = typeof b.sessionId === 'string' ? b.sessionId.slice(0, 128) : '';
  if (!sessionId) return json({ ok: false, reason: 'missing-session' }, 400);
  const pid = (await sha256(sessionId)).slice(0, 12);
  const agent = cleanAgent(b.agent);
  const now = Date.now();

  const rateKey = `callsAgentEcon:rate:${pid}`;
  const last = parseInt((await env.VISITS.get(rateKey)) ?? '0', 10);
  const gap = agent ? 3000 : 700;
  if (Number.isFinite(last) && now - last < gap) {
    return json({ ok: false, reason: 'rate-limited', retryAfterMs: gap - (now - last) }, 429);
  }
  await env.VISITS.put(rateKey, String(now), { expirationTtl: 60 });

  const voteKey = `callsAgentEcon:v:${id}:${pid}`;
  const prev = await env.VISITS.get(voteKey);
  const t = await tally(env);
  const row = (t[id] ??= { yes: 0, no: 0, botYes: 0, botNo: 0 });
  const field = (v: string, bot: boolean) => (bot ? (v === 'yes' ? 'botYes' : 'botNo') : v) as keyof typeof row;
  if (prev) {
    const [pv, pb] = prev.split(':');
    if (pv === vote && (pb === '1') === !!agent) {
      return json({ ok: true, id, vote, unchanged: true, calls: t });
    }
    const f = field(pv, pb === '1');
    row[f] = Math.max(0, row[f] - 1);
  }
  row[field(vote, !!agent)]++;
  await env.VISITS.put(voteKey, `${vote}:${agent ? 1 : 0}`, { expirationTtl: 60 * 60 * 24 * 400 });
  await env.VISITS.put('callsAgentEcon:tally', JSON.stringify(t));
  return json({ ok: true, id, vote, calls: t });
};
