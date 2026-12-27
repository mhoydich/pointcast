/**
 * Atomic D1 work leases for PointCast / Office Noun desks.
 *
 * Zero-migration D1 pattern (matching src/lib/loom/record.mjs and src/lib/page-views.mjs):
 * the first write creates `desk_leases` automatically. When `db` is omitted in unit tests,
 * falls back cleanly to an in-memory Map store.
 */

export const SCHEMA = `CREATE TABLE IF NOT EXISTS desk_leases (
  id TEXT PRIMARY KEY,
  desk TEXT NOT NULL,
  doing TEXT NOT NULL,
  targets_json TEXT NOT NULL,
  target_keys_json TEXT NOT NULL,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  released_at TEXT
)`;

export const DEFAULT_LEASE_MINUTES = 90;
export const MAX_LEASE_MINUTES = 480;
const MAX_TARGETS = 20;

const noTableYet = (error) => /no such table/i.test(String(error?.message));
const cleanText = (value, max) => String(value ?? '')
  .replace(/[\u0000-\u001f\u007f]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
  .slice(0, max);

export const normalizeDesk = (desk) => cleanText(desk, 60).toLowerCase();
export const normalizeDoing = (doing) => cleanText(doing, 240).toLowerCase();

/**
 * Normalize a work target (file path, URL, branch name, or Loom room/handle)
 * so equivalent spellings collide deterministically.
 */
export function normalizeTarget(raw) {
  const s = cleanText(raw, 240);
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) {
    try {
      const u = new URL(s);
      u.protocol = 'https:';
      u.hostname = u.hostname.toLowerCase().replace(/^www\./, '');
      u.hash = '';
      for (const key of [...u.searchParams.keys()]) {
        if (/^utm_/i.test(key)) u.searchParams.delete(key);
      }
      u.searchParams.sort();
      const path = u.pathname.replace(/\/+$/, '');
      const qs = u.searchParams.toString();
      return `${u.protocol}//${u.host}${path}${qs ? `?${qs}` : ''}`;
    } catch { /* fall through to path normalization */ }
  }
  if (/^[#@]/.test(s)) {
    return s.replace(/\/+$/, '').toLowerCase();
  }
  let out = s.replace(/\\/g, '/').replace(/^refs\/heads\//i, '');
  out = out.replace(/\/{2,}/g, '/');
  while (out.startsWith('./')) out = out.slice(2);
  out = out.replace(/^\/+/, '').replace(/\/+$/, '');
  return out.toLowerCase();
}

function parseTargets(rawTargets) {
  const list = Array.isArray(rawTargets)
    ? rawTargets
    : (typeof rawTargets === 'string' && rawTargets.trim() ? [rawTargets] : []);
  const targets = [];
  const keySet = new Set();
  for (const item of list) {
    const cleaned = cleanText(item, 240);
    if (!cleaned) continue;
    const key = normalizeTarget(cleaned);
    if (!key || keySet.has(key)) continue;
    keySet.add(key);
    targets.push(cleaned);
    if (targets.length >= MAX_TARGETS) break;
  }
  return { targets, targetKeys: [...keySet] };
}

function toIso(now) {
  if (now instanceof Date) return now.toISOString();
  if (typeof now === 'number') return new Date(now).toISOString();
  if (typeof now === 'string' && Number.isFinite(Date.parse(now))) return new Date(now).toISOString();
  return new Date().toISOString();
}

function clampMinutes(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return DEFAULT_LEASE_MINUTES;
  return Math.max(1, Math.min(MAX_LEASE_MINUTES, Math.round(n)));
}

function randomLeaseId() {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return `lease_${[...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
}

function rowToLease(row) {
  const targets = typeof row.targets_json === 'string' ? JSON.parse(row.targets_json) : (row.targets ?? []);
  const targetKeys = typeof row.target_keys_json === 'string' ? JSON.parse(row.target_keys_json) : (row.targetKeys ?? []);
  return {
    id: row.id,
    desk: row.desk,
    doing: row.doing,
    targets,
    targetKeys,
    createdAt: row.created_at ?? row.createdAt,
    expiresAt: row.expires_at ?? row.expiresAt,
  };
}

function hasConflict(existing, deskKey, doingKey, targetKeySet) {
  if (normalizeDesk(existing.desk) === deskKey) return false;
  if (normalizeDoing(existing.doing) === doingKey) return true;
  return existing.targetKeys.some((k) => targetKeySet.has(k));
}

function isSameDeskOverlap(existing, deskKey, doingKey, targetKeySet) {
  if (normalizeDesk(existing.desk) !== deskKey) return false;
  if (normalizeDoing(existing.doing) === doingKey) return true;
  return existing.targetKeys.some((k) => targetKeySet.has(k));
}

const defaultMemoryStore = new Map();

export function resetMemoryLeases(store = defaultMemoryStore) {
  store.clear();
}

async function runWithTable(db, fn) {
  try {
    return await fn();
  } catch (error) {
    if (!noTableYet(error)) throw error;
    await db.prepare(SCHEMA).run();
    return await fn();
  }
}

export async function listActiveLeases({ db = null, store = defaultMemoryStore, now = new Date() } = {}) {
  const nowIso = toIso(now);
  if (!db) {
    const active = [];
    for (const row of store.values()) {
      if (!row.releasedAt && row.expiresAt <= nowIso) row.releasedAt = nowIso;
      if (!row.releasedAt && row.expiresAt > nowIso) active.push(rowToLease(row));
    }
    return active.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  }
  try {
    const res = await db.prepare(`
      SELECT id, desk, doing, targets_json, target_keys_json, created_at, expires_at, released_at
      FROM desk_leases
      WHERE released_at IS NULL AND expires_at > ?1
      ORDER BY created_at ASC
    `).bind(nowIso).all();
    return (res?.results ?? []).map(rowToLease);
  } catch (error) {
    if (noTableYet(error)) return [];
    throw error;
  }
}

export async function claimLease({
  db = null,
  store = defaultMemoryStore,
  desk,
  doing,
  targets = [],
  leaseMinutes = DEFAULT_LEASE_MINUTES,
  now = new Date(),
} = {}) {
  const cleanDesk = cleanText(desk, 60);
  const cleanDoing = cleanText(doing, 240);
  if (!cleanDesk) return { ok: false, error: 'desk_required' };
  if (!cleanDoing) return { ok: false, error: 'doing_required' };

  const deskKey = cleanDesk.toLowerCase();
  const doingKey = cleanDoing.toLowerCase();
  const parsed = parseTargets(targets);
  const targetKeySet = new Set(parsed.targetKeys);
  const minutes = clampMinutes(leaseMinutes);
  const nowIso = toIso(now);
  const expiresIso = new Date(Date.parse(nowIso) + minutes * 60_000).toISOString();
  const id = randomLeaseId();

  if (!db) {
    for (const row of store.values()) {
      if (!row.releasedAt && row.expiresAt <= nowIso) row.releasedAt = nowIso;
    }
    const active = [...store.values()]
      .filter((r) => !r.releasedAt && r.expiresAt > nowIso)
      .map(rowToLease)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const conflicts = active.filter((lease) => hasConflict(lease, deskKey, doingKey, targetKeySet));
    if (conflicts.length) {
      return { ok: true, status: 'conflict', lease: null, conflicts, activeLeases: active };
    }
    for (const row of store.values()) {
      if (!row.releasedAt && row.expiresAt > nowIso && isSameDeskOverlap(rowToLease(row), deskKey, doingKey, targetKeySet)) {
        row.releasedAt = nowIso;
      }
    }
    const created = {
      id,
      desk: cleanDesk,
      doing: cleanDoing,
      targets: parsed.targets,
      targetKeys: parsed.targetKeys,
      createdAt: nowIso,
      expiresAt: expiresIso,
      releasedAt: null,
    };
    store.set(id, created);
    const activeLeases = [...store.values()]
      .filter((r) => !r.releasedAt && r.expiresAt > nowIso)
      .map(rowToLease)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    return { ok: true, status: 'granted', lease: rowToLease(created), conflicts: [], activeLeases };
  }

  const targetsJson = JSON.stringify(parsed.targets);
  const targetKeysJson = JSON.stringify(parsed.targetKeys);

  // Single atomic D1 batch transaction:
  // 1) expire stale leases
  // 2) release same-desk overlapping lease (only if no other desk conflicts)
  // 3) insert new lease (only if no other desk conflicts)
  // 4) read active leases
  const results = await runWithTable(db, () => db.batch([
    db.prepare(`
      UPDATE desk_leases
      SET released_at = ?1
      WHERE released_at IS NULL AND expires_at <= ?1
    `).bind(nowIso),
    db.prepare(`
      UPDATE desk_leases
      SET released_at = ?1
      WHERE released_at IS NULL
        AND expires_at > ?1
        AND LOWER(TRIM(desk)) = ?2
        AND (
          LOWER(TRIM(doing)) = ?3
          OR EXISTS (
            SELECT 1 FROM json_each(desk_leases.target_keys_json) a
            JOIN json_each(?4) b ON a.value = b.value
          )
        )
        AND NOT EXISTS (
          SELECT 1 FROM desk_leases other
          WHERE other.released_at IS NULL
            AND other.expires_at > ?1
            AND LOWER(TRIM(other.desk)) != ?2
            AND (
              LOWER(TRIM(other.doing)) = ?3
              OR EXISTS (
                SELECT 1 FROM json_each(other.target_keys_json) a
                JOIN json_each(?4) b ON a.value = b.value
              )
            )
        )
    `).bind(nowIso, deskKey, doingKey, targetKeysJson),
    db.prepare(`
      INSERT INTO desk_leases (id, desk, doing, targets_json, target_keys_json, created_at, expires_at, released_at)
      SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, NULL
      WHERE NOT EXISTS (
        SELECT 1 FROM desk_leases other
        WHERE other.released_at IS NULL
          AND other.expires_at > ?6
          AND LOWER(TRIM(other.desk)) != ?8
          AND (
            LOWER(TRIM(other.doing)) = ?9
            OR EXISTS (
              SELECT 1 FROM json_each(other.target_keys_json) a
              JOIN json_each(?5) b ON a.value = b.value
            )
          )
      )
    `).bind(id, cleanDesk, cleanDoing, targetsJson, targetKeysJson, nowIso, expiresIso, deskKey, doingKey),
    db.prepare(`
      SELECT id, desk, doing, targets_json, target_keys_json, created_at, expires_at, released_at
      FROM desk_leases
      WHERE released_at IS NULL AND expires_at > ?1
      ORDER BY created_at ASC
    `).bind(nowIso),
  ]));

  const activeLeases = (results[3]?.results ?? []).map(rowToLease);
  const granted = activeLeases.find((lease) => lease.id === id) ?? null;
  if (granted) {
    return { ok: true, status: 'granted', lease: granted, conflicts: [], activeLeases };
  }
  const conflicts = activeLeases.filter((lease) => hasConflict(lease, deskKey, doingKey, targetKeySet));
  return { ok: true, status: 'conflict', lease: null, conflicts, activeLeases };
}

export async function releaseLease({
  db = null,
  store = defaultMemoryStore,
  desk = null,
  leaseId = null,
  targets = [],
  now = new Date(),
} = {}) {
  const cleanDesk = cleanText(desk, 60);
  const deskKey = cleanDesk.toLowerCase();
  const cleanId = cleanText(leaseId, 80);
  const parsed = parseTargets(targets);
  const targetKeySet = new Set(parsed.targetKeys);

  if (!cleanId && !deskKey) {
    return { ok: false, error: 'desk_or_lease_id_required' };
  }
  const nowIso = toIso(now);

  const matches = (lease) => {
    if (cleanId) {
      if (lease.id !== cleanId) return false;
      return deskKey ? normalizeDesk(lease.desk) === deskKey : true;
    }
    if (normalizeDesk(lease.desk) !== deskKey) return false;
    if (targetKeySet.size > 0) {
      return lease.targetKeys.some((k) => targetKeySet.has(k));
    }
    return true;
  };

  if (!db) {
    const released = [];
    for (const row of store.values()) {
      if (!row.releasedAt && row.expiresAt <= nowIso) row.releasedAt = nowIso;
      if (!row.releasedAt && row.expiresAt > nowIso) {
        const lease = rowToLease(row);
        if (matches(lease)) {
          row.releasedAt = nowIso;
          released.push(lease);
        }
      }
    }
    const activeLeases = [...store.values()]
      .filter((r) => !r.releasedAt && r.expiresAt > nowIso)
      .map(rowToLease)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    return { ok: true, status: 'released', released, releasedCount: released.length, activeLeases };
  }

  let beforeActive;
  try {
    beforeActive = await listActiveLeases({ db, now: nowIso });
  } catch (error) {
    if (noTableYet(error)) return { ok: true, status: 'released', released: [], releasedCount: 0, activeLeases: [] };
    throw error;
  }
  const toRelease = beforeActive.filter(matches);
  if (!toRelease.length) {
    return { ok: true, status: 'released', released: [], releasedCount: 0, activeLeases: beforeActive };
  }

  const idsJson = JSON.stringify(toRelease.map((l) => l.id));
  const results = await runWithTable(db, () => db.batch([
    db.prepare(`
      UPDATE desk_leases
      SET released_at = ?1
      WHERE released_at IS NULL AND expires_at <= ?1
    `).bind(nowIso),
    db.prepare(`
      UPDATE desk_leases
      SET released_at = ?1
      WHERE released_at IS NULL
        AND id IN (SELECT value FROM json_each(?2))
    `).bind(nowIso, idsJson),
    db.prepare(`
      SELECT id, desk, doing, targets_json, target_keys_json, created_at, expires_at, released_at
      FROM desk_leases
      WHERE released_at IS NULL AND expires_at > ?1
      ORDER BY created_at ASC
    `).bind(nowIso),
  ]));

  const activeLeases = (results[2]?.results ?? []).map(rowToLease);
  return { ok: true, status: 'released', released: toRelease, releasedCount: toRelease.length, activeLeases };
}

/** Compact public view of a lease for <2 KB /api/loom/before responses. */
export function compactLease(lease) {
  if (!lease) return null;
  return {
    id: lease.id,
    desk: lease.desk,
    doing: lease.doing,
    targets: lease.targets,
    expiresAt: lease.expiresAt,
  };
}
