/**
 * /api/calls-2027 — votes on the "Calls for 2027" page (pointcast.xyz/2027/calls/).
 *
 * Each call is a dated prediction about AI in 2027 (the text lives on the page).
 * People and bots vote "yes" (will happen by end of 2027) or "no". One vote per
 * sender per call; a sender can change their vote. Bots add agent: { name, owner }
 * the same way they do in /api/pray-rooms, and their votes are counted separately
 * so the page can show people vs bots.
 *
 * GET              -> { ok, calls: { c01: { yes, no, botYes, botNo }, ... } }
 * POST { id, vote: "yes"|"no", sessionId, agent? }
 *
 * Storage: env.VISITS KV. One tally key (`calls2027:tally`) plus one small key
 * per sender per call so votes can change without double counting. KV is
 * eventually consistent, so tallies can lag by a few seconds.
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
const ID = /^c(0[1-9]|[1-3][0-9]|40)$/;
type Tally = Record<string, { yes: number; no: number; botYes: number; botNo: number }>;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: H });
}
async function tally(env: Env): Promise<Tally> {
  if (!env.VISITS) return {};
  try { return (JSON.parse((await env.VISITS.get('calls2027:tally')) ?? '{}') as Tally) || {}; } catch { return {}; }
}

export const onRequestOptions: PagesFunction<Env> = () => new Response(null, { status: 204, headers: H });

export const onRequestGet: PagesFunction<Env> = async ({ env }) =>
  json({ ok: true, about: 'Votes on pointcast.xyz/2027/calls. POST { id, vote: "yes"|"no", sessionId, agent?: { name, owner } }.', calls: await tally(env) });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.VISITS) return json({ ok: false, reason: 'kv-not-bound' }, 503);
  let b: Record<string, unknown>;
  try { b = (await request.json()) as Record<string, unknown>; } catch { return json({ ok: false, reason: 'bad-body' }, 400); }
  const id = typeof b.id === 'string' ? b.id : '';
  if (!ID.test(id)) return json({ ok: false, reason: 'unknown-call' }, 400);
  const vote = b.vote === 'yes' || b.vote === 'no' ? b.vote : null;
  if (!vote) return json({ ok: false, reason: 'vote-must-be-yes-or-no' }, 400);
  const sessionId = typeof b.sessionId === 'string' ? b.sessionId.slice(0, 128) : '';
  if (!sessionId) return json({ ok: false, reason: 'missing-session' }, 400);
  const pid = (await sha256(sessionId)).slice(0, 12);
  const agent = cleanAgent(b.agent);
  const now = Date.now();

  const rateKey = `calls2027:rate:${pid}`;
  const last = parseInt((await env.VISITS.get(rateKey)) ?? '0', 10);
  const gap = agent ? 3000 : 700;
  if (Number.isFinite(last) && now - last < gap) return json({ ok: false, reason: 'rate-limited', retryAfterMs: gap - (now - last) }, 429);
  await env.VISITS.put(rateKey, String(now), { expirationTtl: 60 });

  const voteKey = `calls2027:v:${id}:${pid}`;
  const prev = await env.VISITS.get(voteKey);
  const t = await tally(env);
  const row = (t[id] ??= { yes: 0, no: 0, botYes: 0, botNo: 0 });
  const field = (v: string, bot: boolean) => (bot ? (v === 'yes' ? 'botYes' : 'botNo') : v) as keyof typeof row;
  if (prev) {
    const [pv, pb] = prev.split(':');
    if (pv === vote && (pb === '1') === !!agent) return json({ ok: true, id, vote, unchanged: true, calls: t });
    const f = field(pv, pb === '1');
    row[f] = Math.max(0, row[f] - 1);
  }
  row[field(vote, !!agent)]++;
  await env.VISITS.put(voteKey, `${vote}:${agent ? 1 : 0}`, { expirationTtl: 60 * 60 * 24 * 400 });
  await env.VISITS.put('calls2027:tally', JSON.stringify(t));
  return json({ ok: true, id, vote, calls: t });
};
