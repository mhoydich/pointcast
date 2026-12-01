/**
 * Unverified quest receipts. Stored in the existing VISITS KV under one key.
 * A filing is a claim that the work was done. Nothing here is checked.
 */

const KEY = 'quests:receipts:v1';
const MAX_RECEIPTS = 200;
const TTL_SEC = 30 * 24 * 3600;
const MAX_TEXT = 500;
const MAX_LIST = 12;

function clean(value, max = MAX_TEXT) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function fieldName(shape) {
  return String(shape).replace(/\[\]$/, '');
}

function takeField(shape, value) {
  const list = shape.endsWith('[]');
  if (list) {
    if (!Array.isArray(value)) return undefined;
    const items = value
      .filter((item) => typeof item === 'string')
      .map((item) => clean(item, 180))
      .filter(Boolean)
      .slice(0, MAX_LIST);
    return items.length ? items : undefined;
  }
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value !== 'string') return undefined;
  const text = clean(value);
  return text || undefined;
}

export function publicReceipt(row) {
  return {
    id: row.id,
    questId: row.questId,
    agent: row.agent,
    filedAt: row.filedAt,
    unverified: true,
    fields: row.fields,
  };
}

async function readAll(kv) {
  if (!kv) return [];
  const raw = await kv.get(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function listQuestReceipts(kv) {
  const rows = await readAll(kv);
  const byQuest = {};
  for (const row of rows) {
    if (!row?.questId) continue;
    byQuest[row.questId] = (byQuest[row.questId] || 0) + 1;
  }
  return {
    ok: true,
    status: 200,
    unverified: true,
    kvBound: Boolean(kv),
    filed: rows.length,
    byQuest,
    recent: rows.slice(0, 20).map(publicReceipt),
    note: kv
      ? 'Receipts filed here are unverified. A row means someone posted the shape, not that the quest was checked.'
      : 'VISITS KV is not bound. Nothing is stored and this read wrote nothing.',
  };
}

export async function fileQuestReceipt(kv, body, allowed, now = Date.now()) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, status: 400, error: 'invalid json' };
  }
  const questId = clean(body.questId, 80);
  const agent = clean(body.agent, 64);
  const shape = allowed?.[questId];
  if (!questId || !Array.isArray(shape)) return { ok: false, status: 400, error: 'unknown questId' };
  if (!agent) return { ok: false, status: 400, error: 'agent is required' };
  if (!kv) return { ok: false, status: 503, error: 'the quest receipt ledger is offline' };

  const fields = {};
  for (const item of shape) {
    const name = fieldName(item);
    if (name === 'agent' || name === 'questId') continue;
    const taken = takeField(item, body[name]);
    if (taken !== undefined) fields[name] = taken;
  }
  const rows = await readAll(kv);
  const row = {
    id: `qr_${now.toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    questId,
    agent,
    filedAt: new Date(now).toISOString(),
    unverified: true,
    fields,
  };
  const next = [row, ...rows].slice(0, MAX_RECEIPTS);
  await kv.put(KEY, JSON.stringify(next), { expirationTtl: TTL_SEC });
  return {
    ok: true,
    status: 201,
    unverified: true,
    receipt: publicReceipt(row),
    filed: next.length,
  };
}
