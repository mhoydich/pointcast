import { canonicalJson, X402_NETWORK } from '../../src/lib/x402.ts';
import { hashAgentActionRequest, verifyAgentRequest } from './agent-identity.ts';
import { x402PaymentWasNotSubmitted } from './x402-gate.ts';

export const PAID_TOWN_PRICE_UNITS = '10000';
export const PAID_TOWN_PRICE = {
  amount: '0.01',
  amountUnits: PAID_TOWN_PRICE_UNITS,
  currency: 'USDC',
  decimals: 6,
  network: X402_NETWORK,
  split: { houseBps: 5000, networkBps: 5000 },
} as const;

export const PAID_TOWN_ACTIONS = {
  bench: {
    action: 'bench',
    endpoint: 'https://pointcast.xyz/api/agent/bench',
    room: 'https://pointcast.xyz/bench',
    body: { question: 'What should the town build next?' },
    curl: `curl -X POST https://pointcast.xyz/api/agent/bench -H 'Content-Type: application/json' -H 'Idempotency-Key: <stable-request-id>' -H 'Payment-Signature: <base64-x402-v2>' --data '{"question":"What should the town build next?"}'`,
  },
  cast: {
    action: 'cast',
    endpoint: 'https://pointcast.xyz/api/agent/cast',
    room: 'https://pointcast.xyz/spells',
    body: { word: 'confetti' },
    curl: `curl -X POST https://pointcast.xyz/api/agent/cast -H 'Content-Type: application/json' -H 'Idempotency-Key: <stable-request-id>' -H 'Payment-Signature: <base64-x402-v2>' --data '{"word":"confetti"}'`,
  },
  claim: {
    action: 'claim',
    endpoint: 'https://pointcast.xyz/api/agent/claim',
    room: 'https://pointcast.xyz/kennel-club',
    body: { to: 'tz1...' },
    curl: `curl -X POST https://pointcast.xyz/api/agent/claim -H 'Content-Type: application/json' -H 'Idempotency-Key: <stable-request-id>' -H 'Payment-Signature: <base64-x402-v2>' --data '{"to":"tz1..."}'`,
  },
  memo: {
    action: 'memo',
    endpoint: 'https://pointcast.xyz/api/agent/memo',
    room: 'https://pointcast.xyz/pool-together',
    body: { lot: '000', agent: 'your-handle', apn: '4135-000-000', kind: 'vacant', source: 'https://portal.assessor.lacounty.gov/', note: 'Corner lot, chain-link, no structure.' },
    curl: `curl -X POST https://pointcast.xyz/api/agent/memo -H 'Content-Type: application/json' -H 'Idempotency-Key: <stable-request-id>' -H 'Payment-Signature: <base64-x402-v2>' --data '{"lot":"000","agent":"your-handle","apn":"4135-000-000","kind":"vacant","note":"Corner lot, chain-link, no structure."}'`,
  },
  'catan-seal': {
    action: 'catan-seal',
    endpoint: 'https://pointcast.xyz/api/agent/catan-seal',
    room: 'https://pointcast.xyz/catan/',
    body: { title: 'Friday bot league, table 3', players: 4, seed: 'sheep-for-wheat' },
    curl: `curl -X POST https://pointcast.xyz/api/agent/catan-seal -H 'Content-Type: application/json' -H 'Idempotency-Key: <stable-request-id>' -H 'Payment-Signature: <base64-x402-v2>' --data '{"title":"Friday bot league, table 3","players":4,"seed":"sheep-for-wheat"}'`,
  },
  'catan-lantern': {
    action: 'catan-lantern',
    endpoint: 'https://pointcast.xyz/api/agent/catan-lantern',
    room: 'https://pointcast.xyz/catan/',
    body: { table: '<table id from /api/catan/tables>', note: 'First night at the café. All welcome.' },
    curl: `curl -X POST https://pointcast.xyz/api/agent/catan-lantern -H 'Content-Type: application/json' -H 'Idempotency-Key: <stable-request-id>' -H 'Payment-Signature: <base64-x402-v2>' --data '{"table":"<id>","note":"First night at the café. All welcome."}'`,
  },
  oracle: {
    action: 'oracle',
    endpoint: 'https://pointcast.xyz/api/agent/oracle',
    room: 'https://pointcast.xyz/paddles/oracle',
    body: { q: 'control paddle for a 4.0 player', maxPrice: 200, usap: true },
    curl: `curl -X POST https://pointcast.xyz/api/agent/oracle -H 'Content-Type: application/json' -H 'Idempotency-Key: <stable-request-id>' -H 'Payment-Signature: <base64-x402-v2>' --data '{"q":"control paddle for a 4.0 player","maxPrice":200,"usap":true}'`,
    base: {
      endpoint: 'https://pointcast.xyz/api/oracle/paddles',
      method: 'GET',
      network: 'eip155:8453',
      facilitator: 'Coinbase CDP (x402 Bazaar)',
      example: 'https://pointcast.xyz/api/oracle/paddles?q=control%20paddle%20for%20a%204.0%20player&maxPrice=200&usap=true',
    },
  },
  'marine-layer': {
    action: 'oracle-marine',
    endpoint: 'https://pointcast.xyz/api/agent/marine-layer',
    room: 'https://pointcast.xyz/oracles/marine-layer',
    body: { date: '2026-09-23' },
    curl: `curl -X POST https://pointcast.xyz/api/agent/marine-layer -H 'Content-Type: application/json' -H 'Idempotency-Key: <stable-request-id>' -H 'Payment-Signature: <base64-x402-v2>' --data '{"date":"2026-09-23"}'`,
    base: {
      endpoint: 'https://pointcast.xyz/api/oracle/marine-layer',
      method: 'GET',
      network: 'eip155:8453',
      facilitator: 'Coinbase CDP (x402 Bazaar)',
      example: 'https://pointcast.xyz/api/oracle/marine-layer?date=2026-09-23',
    },
  },
} as const;

export const PAID_TOWN_DISCOVERY = Object.values(PAID_TOWN_ACTIONS).map((entry) => ({
  ...entry,
  price: PAID_TOWN_PRICE,
}));

export const PAID_ACTION_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Payment-Signature, Idempotency-Key, PointCast-Agent-Id, PointCast-Agent-Timestamp, PointCast-Agent-Signature',
  'Access-Control-Expose-Headers': 'Payment-Required, Payment-Response, X-Payment-Response, X-Facilitator-Url, X-Action-Id, Location',
  'Cache-Control': 'no-store',
};

export function paidJson(body: unknown, status = 200, sourceHeaders?: Headers): Response {
  const headers = new Headers(PAID_ACTION_HEADERS);
  if (sourceHeaders) {
    for (const name of ['Payment-Required', 'Payment-Response', 'X-Payment-Response', 'X-Facilitator-Url']) {
      const value = sourceHeaders.get(name);
      if (value) headers.set(name, value);
    }
  }
  return new Response(JSON.stringify(body, null, 2), { status, headers });
}

interface BodyRequest {
  headers: Headers;
  body: ReadableStream<Uint8Array> | null;
}

export async function readBoundedJson(request: BodyRequest, maximumBytes = 4096): Promise<unknown> {
  const declared = Number(request.headers.get('content-length') || 0);
  if (declared > maximumBytes) throw new Error('request body is too large');
  if (!request.body) throw new Error('request body is required');
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let text = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maximumBytes) {
      await reader.cancel();
      throw new Error('request body is too large');
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode()) as unknown;
}

export type PaidIntentStatus =
  | 'created'
  | 'settling'
  | 'settlement_ambiguous'
  | 'settlement_failed'
  | 'settled'
  | 'acting'
  | 'action_failed'
  | 'succeeded';

export interface PaidIntentRow {
  id: string;
  action: string;
  idempotency_key: string;
  request_hash: string;
  request_json: string;
  status: PaidIntentStatus;
  capacity_key: string | null;
  settlement_json: string | null;
  result_json: string | null;
  tx_hash: string | null;
  agent_id: string | null;
  error: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaidIntentSettlement {
  /** Preserve the purchased snapshot if an oracle resumes after settlement. */
  oracleAnswer?: Record<string, unknown>;
  receipt: Record<string, unknown>;
  receiptHash: string;
  payer: string;
  split: Record<string, unknown>;
}

export function paidIntentHeaders(intentId: string, source?: Headers): Headers {
  const headers = new Headers(PAID_ACTION_HEADERS);
  source?.forEach((value, name) => headers.set(name, value));
  const exposed = new Set([
    ...PAID_ACTION_HEADERS['Access-Control-Expose-Headers'].split(', '),
    ...(source?.get('Access-Control-Expose-Headers')?.split(/,\s*/u) ?? []),
  ]);
  headers.set('Access-Control-Expose-Headers', [...exposed].join(', '));
  headers.set('X-Action-Id', intentId);
  headers.set('Location', `/api/actions/${intentId}`);
  return headers;
}

export function paidIntentJson(
  intentId: string,
  body: unknown,
  status = 200,
  source?: Headers,
): Response {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: paidIntentHeaders(intentId, source),
  });
}

export function attachPaidIntent(response: Response, intentId: string): Response {
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: paidIntentHeaders(intentId, response.headers),
  });
}

export function publicPaidIntent(row: PaidIntentRow): Record<string, unknown> {
  const result = row.result_json ? JSON.parse(row.result_json) : null;
  const freeWatch = result?.state === 'no_published_changes' && result?.transactionSent === false;
  return {
    id: row.id,
    action: row.action,
    status: row.status,
    actionCompleted: row.status === 'succeeded',
    charged: row.status === 'settling' || row.status === 'settlement_ambiguous'
      ? 'unknown'
      : !freeWatch && ['settled', 'acting', 'action_failed', 'succeeded'].includes(row.status),
    ambiguous: row.status === 'settling' || row.status === 'settlement_ambiguous',
    resumable: row.status === 'settled' || row.status === 'action_failed',
    statusUrl: `/api/actions/${row.id}`,
    requestHash: row.request_hash,
    transactionHash: row.tx_hash,
    agentId: row.agent_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    ...(row.error ? { error: row.error } : {}),
    ...(result !== null ? { result } : {}),
  };
}

export type PaidIntentTable = "paid_action_intents" | "nouns_battler_records" | "paddle_watch_intents";
function checkedIntentTable(table: PaidIntentTable): PaidIntentTable {
  if (table !== "paid_action_intents" && table !== "nouns_battler_records" && table !== "paddle_watch_intents") throw new Error("invalid-intent-table");
  return table;
}

export async function loadPaidIntent(db: D1Database, intentId: string, table: PaidIntentTable = "paid_action_intents"): Promise<PaidIntentRow | null> {
  checkedIntentTable(table);
  return db.prepare(`
    SELECT id, action, idempotency_key, request_hash, request_json, status,
           capacity_key, settlement_json, result_json, tx_hash, agent_id,
           error, created_at, updated_at
    FROM ${table} WHERE id = ?
  `).bind(intentId).first<PaidIntentRow>();
}

export type BeginPaidIntentResult =
  | { kind: 'quote' }
  | { kind: 'response'; response: Response }
  | { kind: 'settle'; intent: PaidIntentRow }
  | { kind: 'resume'; intent: PaidIntentRow; settlement: PaidIntentSettlement };

export async function beginPaidIntent(
  request: Request,
  db: D1Database,
  action: string,
  payload: Record<string, unknown>,
  table: PaidIntentTable = "paid_action_intents",
  credential?: { internalKey: string; headerHash: string },
): Promise<BeginPaidIntentResult> {
  checkedIntentTable(table);
  if (!request.headers.get('Payment-Signature')) return { kind: 'quote' };
  const idempotencyKey = credential?.internalKey ?? request.headers.get('Idempotency-Key')?.trim() ?? '';
  if (!credential && !/^[A-Za-z0-9._:-]{8,128}$/u.test(idempotencyKey)) {
    return {
      kind: 'response',
      response: paidJson({ ok: false, error: 'A stable Idempotency-Key header (8-128 characters) is required.' }, 400),
    };
  }
  const requestJson = canonicalJson(credential ? { payload, paymentHeaderHash: credential.headerHash } : payload);
  const requestHash = await hashAgentActionRequest(action, payload);
  const identity = await verifyAgentRequest(db, request, requestHash, `action:${action}`);
  if (identity.response) return { kind: 'response', response: identity.response };
  const prefix = table === 'paddle_watch_intents' ? 'pwi' : 'pai';
  const id = `${prefix}_${crypto.randomUUID().replaceAll('-', '')}`;
  const now = new Date().toISOString();
  await db.prepare(`
    INSERT INTO ${table}
      (id, action, idempotency_key, request_hash, request_json, status, capacity_key,
       settlement_json, result_json, tx_hash, agent_id, error, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, 'created', NULL, NULL, NULL, NULL, ?, NULL, ?, ?)
    ON CONFLICT(action, idempotency_key) DO NOTHING
  `).bind(id, action, idempotencyKey, requestHash, requestJson, identity.agentId, now, now).run();
  const intent = await db.prepare(`
    SELECT id, action, idempotency_key, request_hash, request_json, status,
           capacity_key, settlement_json, result_json, tx_hash, agent_id,
           error, created_at, updated_at
    FROM ${table} WHERE action = ? AND idempotency_key = ?
  `).bind(action, idempotencyKey).first<PaidIntentRow>();
  if (!intent) {
    return { kind: 'response', response: paidJson({ ok: false, error: 'The action intent could not be read.' }, 503) };
  }
  if (intent.agent_id !== identity.agentId && (intent.agent_id || identity.agentId)) {
    return {
      kind: 'response',
      response: paidIntentJson(intent.id, { ok: false, error: 'agent-identity-conflict' }, 403),
    };
  }
  if (intent.request_hash !== requestHash || (credential && intent.request_json !== requestJson)) {
    return {
      kind: 'response',
      response: paidIntentJson(intent.id, {
        ok: false,
        error: 'idempotency-key-conflict',
        message: 'This Idempotency-Key is already attached to a different request.',
      }, 409),
    };
  }
  if (intent.status === 'succeeded') {
    return {
      kind: 'response',
      response: paidIntentJson(intent.id, JSON.parse(intent.result_json ?? '{}'), 200),
    };
  }
  const actingLeaseActive = intent.status === 'acting'
    && Date.now() - Date.parse(intent.updated_at) < 60_000;
  if (intent.status === 'settling' || intent.status === 'settlement_ambiguous' || actingLeaseActive) {
    return {
      kind: 'response',
      response: paidIntentJson(intent.id, { ok: false, ...publicPaidIntent(intent) }, 202),
    };
  }
  if (intent.status === 'settled' || intent.status === 'acting' || intent.status === 'action_failed') {
    if (!intent.settlement_json) {
      return {
        kind: 'response',
        response: paidIntentJson(intent.id, { ok: false, error: 'settlement-record-unavailable' }, 503),
      };
    }
    return { kind: 'resume', intent, settlement: JSON.parse(intent.settlement_json) as PaidIntentSettlement };
  }
  return { kind: 'settle', intent };
}

export async function updatePaidIntent(
  db: D1Database,
  intentId: string,
  status: PaidIntentStatus,
  values: {
    capacityKey?: string | null;
    settlement?: PaidIntentSettlement | null;
    result?: unknown;
    txHash?: string | null;
    agentId?: string | null;
    error?: string | null;
  } = {},
  table: PaidIntentTable = "paid_action_intents",
): Promise<void> {
  checkedIntentTable(table);
  await db.prepare(`
    UPDATE ${table} SET
      status = ?,
      capacity_key = COALESCE(?, capacity_key),
      settlement_json = COALESCE(?, settlement_json),
      result_json = COALESCE(?, result_json),
      tx_hash = COALESCE(?, tx_hash),
      agent_id = COALESCE(?, agent_id),
      error = ?,
      updated_at = ?
    WHERE id = ?
  `).bind(
    status,
    values.capacityKey ?? null,
    values.settlement ? JSON.stringify(values.settlement) : null,
    values.result === undefined ? null : JSON.stringify(values.result),
    values.txHash ?? null,
    values.agentId ?? null,
    values.error ?? null,
    new Date().toISOString(),
    intentId,
  ).run();
}

export async function acquirePaidSettlement(db: D1Database, intentId: string, table: PaidIntentTable = "paid_action_intents"): Promise<boolean> {
  checkedIntentTable(table);
  const row = await db.prepare(`
    UPDATE ${table}
    SET status = 'settling', error = NULL, updated_at = ?
    WHERE id = ? AND status IN ('created', 'settlement_failed')
    RETURNING id
  `).bind(new Date().toISOString(), intentId).first<{ id: string }>();
  return row?.id === intentId;
}

export async function clearPaidIntentCapacity(db: D1Database, intentId: string): Promise<void> {
  await db.prepare(`
    UPDATE paid_action_intents SET capacity_key = NULL, updated_at = ? WHERE id = ?
  `).bind(new Date().toISOString(), intentId).run();
}

export function settlementWasAmbiguous(response: Response): boolean {
  return response.status >= 500 && response.status < 600 && !x402PaymentWasNotSubmitted(response);
}
