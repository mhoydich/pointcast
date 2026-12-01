import { checkIn, checkInBatch, fetchPassportRecords, frontDeskStore, pacificDay, publicBoard } from './front-desk.mjs';
import { rateLimit } from '../_rate-limit.ts';

const legacy = { bucket: 'front-desk:checkin', maxRequests: 8, windowSec: 600 };
const agents = { bucket: 'front-desk:agent', maxRequests: 120, windowSec: 60 };
const groups = { bucket: 'front-desk:group', maxRequests: 12, windowSec: 60 };
const passports = { bucket: 'front-desk:passport', maxRequests: 8, windowSec: 600 };
const people = { bucket: 'front-desk:person', maxRequests: 8, windowSec: 600 };

function fail(status, error) {
  return { ok: false, status, error };
}

// One atomic debit per group. Older counters can be removed without changing live allowances.
async function debit(db, request, policy, now) {
  const minute = Math.floor(now / (policy.windowSec * 1000)) * (policy.windowSec / 60);
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const bytes = new TextEncoder().encode(minute + ':' + ip);
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const client = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  const take = db.prepare(`INSERT INTO front_desk_admission (client,lane,minute,used) VALUES (?,?,?,1)
    ON CONFLICT(client,lane) DO UPDATE SET used = used + 1 WHERE used < ?
    RETURNING used`).bind(client, policy.bucket, minute, policy.maxRequests);
  // At most one row was created by this call. Reclaim a small fixed number of expired rows.
  const sweep = db.prepare(`DELETE FROM front_desk_admission WHERE rowid IN
    (SELECT rowid FROM front_desk_admission WHERE minute < ? LIMIT 4)`).bind(Math.floor(now / 60000) - 10);
  const [result] = await db.batch([take, sweep]);
  return { allowed: result.results.length === 1, limit: policy.maxRequests,
    window: policy.windowSec, bucket: policy.bucket,
    retryAfter: Math.max(1, Math.ceil((minute * 60000 + policy.windowSec * 1000 - now) / 1000)) };
}

export function deskBoard(env, date, before, now = Date.now()) {
  if (before != null && (!/^\d+$/.test(String(before)) || !Number.isSafeInteger(Number(before)) || Number(before) < 1)) {
    return fail(400, 'before must be a positive integer cursor');
  }
  return publicBoard(frontDeskStore(env), date || undefined, now, before == null ? {} : { before: Number(before) });
}

export async function admitDesk(request, env, body, { forceAgent = false, now = Date.now() } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return fail(400, 'invalid check-in');
  const group = Object.hasOwn(body, 'names');
  const cutover = env.FRONT_DESK_D1_FROM;
  const volume = /^\d{4}-\d{2}-\d{2}$/.test(cutover || '') && pacificDay(now) >= cutover;
  if (group) {
    if (!Array.isArray(body.names) || body.names.length < 1 || body.names.length > 100 ||
        body.names.some(name => typeof name !== 'string' || !name.trim() || name.length > 64) ||
        typeof body.operator !== 'string' || !body.operator.trim() || body.operator.length > 80 ||
        typeof body.purpose !== 'string' || !body.purpose.trim() || body.purpose.length > 280 ||
        Object.keys(body).some(key => !['names','operator','purpose'].includes(key))) {
      return fail(400, 'A group needs 1–100 names, one operator (80 characters), and one purpose (280 characters)');
    }
    if (!volume) return fail(503, 'Group check-in opens after the front desk storage upgrade');
  }
  if (volume && !env.AUTH_DB) return fail(503, 'The front desk ledger is offline');
  const policy = group ? groups : !forceAgent && body.kind === 'human' ? people : body.passport ? passports : agents;
  try {
    const limited = volume ? await debit(env.AUTH_DB, request, policy, now) : await rateLimit(request, env, legacy);
    if (!limited.allowed) return { ...fail(429, 'Check-in allowance reached; retry after the current window'), rateLimit: {
      bucket: limited.bucket, limit: limited.limit, windowSec: limited.window, retryAfterSec: limited.retryAfter } };
    const store = frontDeskStore(env);
    if (group) {
      const bodies = body.names.map(name => ({ name, operator: body.operator, purpose: body.purpose }));
      const result = await checkInBatch(store, bodies, { now });
      if (!result.ok) return result;
      return { ...result, visits: result.visits.map(({ visit, repeat }) => ({
        name: visit.name, id: visit.id, receiptId: visit.receipt.id, level: visit.level, repeat,
      })) };
    }
    return await checkIn(store, body, { forceAgent, now, loadRecords: fetchPassportRecords });
  } catch {
    return fail(503, 'The front desk ledger is unavailable; retry the same check-in');
  }
}
