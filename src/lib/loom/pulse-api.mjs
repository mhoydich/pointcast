/**
 * Read-only JSON twin for /loom/hearth/pulse (`GET /api/loom-pulse`).
 *
 * Strictly read-only (kv.get only — zero KV writes, zero migrations, zero overlap
 * with PR #1840). Reads the top active topic rooms from `loom:rooms` (falling back
 * to `loom:index`), folds each log, and returns the exact 3-zoom understanding
 * snapshot shared by humans and agents.
 */

import { addressKey, parseAddress } from './address.mjs';
import { fold } from './fold.mjs';
import { DEFAULT_WINDOW_MS, catchUpRoom, digestTown } from './room-digest.mjs';

export const PULSE_SCHEMA = 'pointcast.loom.pulse.v1';
export const DEFAULT_LIMIT = 14;
export const MAX_LIMIT = 20;
export const MIN_HOURS = 1;
export const MAX_HOURS = 168;

function clampInt(raw, fallback, min, max) {
  if (raw === null || raw === '') return fallback;
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  return Math.max(min, Math.min(max, Math.trunc(n)));
}

async function readKvJson(kv, key) {
  try {
    const raw = await kv.get(key, 'json');
    if (raw !== null && raw !== undefined) return raw;
  } catch { /* fall through to string parse for simple test stubs */ }
  try {
    const str = await kv.get(key);
    return typeof str === 'string' ? JSON.parse(str) : str ?? null;
  } catch {
    return null;
  }
}

export async function serveLoomPulse(request, kv, now = Date.now(), { cache, waitUntil } = {}) {
  if (!kv) {
    return Response.json({ ok: false, error: 'kv_unavailable' }, { status: 503 });
  }

  const url = new URL(request.url);
  const query = url.searchParams;
  const limit = clampInt(query.get('limit'), DEFAULT_LIMIT, 1, MAX_LIMIT);
  const hours = clampInt(query.get('hours'), 24, MIN_HOURS, MAX_HOURS);
  if (limit === null || hours === null) {
    return Response.json({ ok: false, error: 'invalid_query' }, { status: 400 });
  }

  const roomParams = query.getAll('room');
  if (roomParams.length > MAX_LIMIT) {
    return Response.json({ ok: false, error: 'too_many_rooms' }, { status: 400 });
  }

  let explicitRooms = null;
  if (roomParams.length) {
    try {
      explicitRooms = [...new Set(roomParams.map((value) => {
        const parsed = parseAddress(value);
        if (parsed.kind !== 'topic') throw new Error('topic_required');
        return parsed.address;
      }))];
    } catch {
      return Response.json({ ok: false, error: 'invalid_room' }, { status: 400 });
    }
  }

  // Canonical edge cache key (ignores unknown query parameters so callers cannot cache-bust).
  let cacheKey = null;
  if (cache) {
    const canon = new URL('/api/loom-pulse', url.origin);
    canon.searchParams.set('limit', String(limit));
    canon.searchParams.set('hours', String(hours));
    if (explicitRooms) {
      for (const addr of explicitRooms) canon.searchParams.append('room', addr);
    }
    cacheKey = new Request(canon.href, { method: 'GET' });
    try {
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    } catch { /* cache outage never blocks a public read */ }
  }

  const windowMs = hours * 60 * 60 * 1000;
  const cutoff = now - windowMs;

  let targets = [];
  if (explicitRooms) {
    targets = explicitRooms.map((address) => ({ address, key: null, title: null }));
  } else {
    const directory =
      (await readKvJson(kv, 'loom:rooms')) ||
      (await readKvJson(kv, 'loom:index'));
    if (!Array.isArray(directory)) {
      return Response.json({ ok: false, error: 'directory_unavailable' }, { status: 503 });
    }
    targets = directory
      .filter((entry) => entry && entry.kind === 'topic' && Date.parse(entry.updatedAt || '') >= cutoff)
      .sort((a, b) => Date.parse(b.updatedAt || '') - Date.parse(a.updatedAt || ''))
      .slice(0, limit)
      .map((entry) => ({
        address: entry.address,
        key: entry.key || null,
        title: entry.title || null,
      }));
  }

  const rooms = [];
  const unavailable = [];

  await Promise.all(targets.map(async (target) => {
    try {
      const key = target.key || (await addressKey(target.address));
      const log = await readKvJson(kv, `loom:log:${key}`);
      if (!Array.isArray(log?.ops)) {
        unavailable.push(target.address);
        return;
      }
      const messages = fold(log.ops).messages;
      rooms.push({
        address: target.address,
        title: target.title ?? log.title ?? null,
        messages,
      });
    } catch {
      unavailable.push(target.address);
    }
  }));

  const digest = digestTown(rooms, { now, windowMs: windowMs || DEFAULT_WINDOW_MS });
  const catchUp =
    explicitRooms?.length === 1 && rooms.length === 1
      ? catchUpRoom(rooms[0].messages, rooms[0], { now, windowMs: windowMs || DEFAULT_WINDOW_MS })
      : null;
  const partial = unavailable.length > 0;
  const response = Response.json(
    {
      ok: true,
      schema: PULSE_SCHEMA,
      asOf: digest.asOf,
      partial,
      unavailable,
      checkedRooms: targets.length,
      digest,
      ...(catchUp ? { catchUp } : {}),
    },
    {
      headers: {
        'Cache-Control': partial ? 'no-store' : 'public, max-age=30, s-maxage=45',
      },
    },
  );

  if (cacheKey && !partial) {
    const putTask = cache.put(cacheKey, response.clone()).catch(() => {});
    if (waitUntil) waitUntil(putTask);
    else await putTask;
  }

  return response;
}
