import {
  X402_CHAIN_ID,
  X402_NETWORK,
  X402_RECEIPT_SPEC,
  X402_SCHEME,
  X402_TREASURY_PUBLIC_KEY,
  X402_VERSION,
  isJsonRecord,
  verifyX402Receipt,
  type JsonRecord,
} from '../../src/lib/x402.ts';
import type { D1DatabaseLike, X402SettlementObservation, X402SettlementTerms } from './x402-gate.ts';

export const X402_PENDING_LEASE_MS = 15_000;
export const X402_PENDING_COOLDOWN_MS = 10_000;

const MAX_UINT256 = 2n ** 256n - 1n;
const MAX_RECEIPT_BYTES = 65_536;
const TX_HASH = /^0x[0-9a-f]{64}$/iu;
const REQUEST_HASH = /^[0-9a-f]{64}$/u;
const ADDRESS = /^0x[0-9a-f]{40}$/iu;
const COLUMNS = `tx_hash, payer, amount_units, facilitator_status, asset, pay_to, facilitator,
  mode, request_hash, created_at, updated_at, retry_at, receipt_json`;

export interface X402PendingTerms extends X402SettlementTerms {
  readonly mode: 'live';
}

type PendingObservation = X402SettlementObservation & { outcome: 'pending'; errorReason: 'settlement_pending' };

export interface X402PendingRecord {
  observation: PendingObservation;
  terms: X402PendingTerms;
  createdAt: number;
  updatedAt: number;
  retryAt: number;
  receipt: JsonRecord | null;
}

type PendingRow = {
  tx_hash: string;
  payer: string;
  amount_units: string;
  facilitator_status: number;
  asset: string;
  pay_to: string;
  facilitator: string;
  mode: 'live';
  request_hash: string;
  created_at: number;
  updated_at: number;
  retry_at: number;
  receipt_json: string | null;
};

function txHash(value: unknown): string | null {
  return typeof value === 'string' && TX_HASH.test(value) ? value.toLowerCase() : null;
}

function address(value: unknown): string | null {
  return typeof value === 'string' && ADDRESS.test(value) && !/^0x0{40}$/iu.test(value) ? value.toLowerCase() : null;
}

function facilitatorUrl(value: unknown): string | null {
  if (typeof value !== 'string' || value.length > 512) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || /[?#]/u.test(value) || url.username || url.password) return null;
    return url.href.replace(/\/$/u, '');
  } catch {
    return null;
  }
}

function toRecord(row: PendingRow): X402PendingRecord {
  return {
    observation: {
      schema: 'pointcast.x402-settlement-observation/v1',
      outcome: 'pending',
      transaction: row.tx_hash,
      network: X402_NETWORK,
      payer: row.payer,
      amount: row.amount_units,
      errorReason: 'settlement_pending',
      facilitatorStatus: row.facilitator_status,
    },
    terms: {
      asset: row.asset,
      payTo: row.pay_to,
      facilitator: row.facilitator,
      mode: row.mode,
      requestHash: row.request_hash,
    },
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    retryAt: row.retry_at,
    receipt: row.receipt_json === null ? null : JSON.parse(row.receipt_json) as JsonRecord,
  };
}

export async function assertPendingReceiptStore(db: D1DatabaseLike | undefined): Promise<void> {
  try {
    if (!db) throw new Error();
    await db.prepare(`SELECT ${COLUMNS}, proof_token FROM x402_standalone_pending LIMIT 0`).first();
  } catch {
    throw new Error('x402-pending-store-unavailable');
  }
}

export async function getX402Pending(db: D1DatabaseLike, hash: unknown): Promise<X402PendingRecord | null> {
  const tx = txHash(hash);
  if (!tx) return null;
  const row = await db.prepare(`SELECT ${COLUMNS} FROM x402_standalone_pending WHERE tx_hash = ?`)
    .bind(tx).first<PendingRow>();
  return row ? toRecord(row) : null;
}

export async function saveX402Pending(
  db: D1DatabaseLike,
  observation: X402SettlementObservation,
  terms: X402SettlementTerms,
  now = Date.now(),
): Promise<X402PendingRecord> {
  if (!isJsonRecord(observation) || !isJsonRecord(terms)) throw new Error('x402-pending-invalid');
  const tx = txHash(observation.transaction);
  const payer = address(observation.payer);
  const asset = address(terms.asset);
  const payTo = address(terms.payTo);
  const facilitator = facilitatorUrl(terms.facilitator);
  const { amount, facilitatorStatus } = observation;
  if (observation.schema !== 'pointcast.x402-settlement-observation/v1' || observation.outcome !== 'pending'
    || observation.errorReason !== 'settlement_pending' || observation.network !== X402_NETWORK
    || !tx || tx !== observation.transaction || !payer || payer !== observation.payer
    || typeof amount !== 'string' || !/^[1-9][0-9]{0,77}$/u.test(amount) || BigInt(amount) > MAX_UINT256
    || !Number.isInteger(facilitatorStatus) || facilitatorStatus < 200 || facilitatorStatus > 299
    || !asset || !payTo || !facilitator || terms.mode !== 'live'
    || typeof terms.requestHash !== 'string' || !REQUEST_HASH.test(terms.requestHash)) {
    throw new Error('x402-pending-invalid');
  }

  // Each observation comes from the already-validated facilitator response.
  // Keep the first evidence for this hash, including under concurrent inserts.
  const inserted = await db.prepare(`
    INSERT INTO x402_standalone_pending (tx_hash, payer, amount_units, facilitator_status, asset,
      pay_to, facilitator, mode, request_hash, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'live', ?, ?, ?)
    ON CONFLICT(tx_hash) DO NOTHING
    RETURNING ${COLUMNS}
  `).bind(tx, payer, amount, facilitatorStatus, asset, payTo, facilitator, terms.requestHash, now, now)
    .first<PendingRow>();
  if (inserted) return toRecord(inserted);

  const existing = await getX402Pending(db, tx);
  if (!existing || existing.observation.payer !== payer || existing.observation.amount !== amount
    || existing.observation.facilitatorStatus !== facilitatorStatus || existing.terms.asset !== asset
    || existing.terms.payTo !== payTo || existing.terms.facilitator !== facilitator
    || existing.terms.requestHash !== terms.requestHash) {
    throw new Error('x402-pending-conflict');
  }
  return existing;
}

export async function claimX402Pending(
  db: D1DatabaseLike,
  hash: unknown,
  now = Date.now(),
): Promise<{ token: string; record: X402PendingRecord } | null> {
  const tx = txHash(hash);
  if (!tx) return null;
  const token = crypto.randomUUID();
  const row = await db.prepare(`
    UPDATE x402_standalone_pending
    SET proof_token = ?, retry_at = ?, updated_at = MAX(updated_at, ?)
    WHERE tx_hash = ? AND receipt_json IS NULL AND retry_at <= ?
    RETURNING ${COLUMNS}
  `).bind(token, now + X402_PENDING_LEASE_MS, now, tx, now).first<PendingRow>();
  return row ? { token, record: toRecord(row) } : null;
}

export async function releaseX402Pending(
  db: D1DatabaseLike,
  hash: unknown,
  token: string,
  now = Date.now(),
): Promise<boolean> {
  const tx = txHash(hash);
  if (!tx) return false;
  const row = await db.prepare(`
    UPDATE x402_standalone_pending
    SET proof_token = NULL, retry_at = ?, updated_at = MAX(updated_at, ?)
    WHERE tx_hash = ? AND receipt_json IS NULL AND proof_token = ? AND retry_at > ?
    RETURNING tx_hash
  `).bind(now + X402_PENDING_COOLDOWN_MS, now, tx, token, now).first<{ tx_hash: string }>();
  return row !== null;
}

function onlyFields(value: unknown, fields: string, nested: string[] = []): value is JsonRecord {
  if (!isJsonRecord(value)) return false;
  const allowed = fields.split(' ');
  return Object.entries(value).every(([key, field]) => allowed.includes(key)
    && (nested.includes(key) || field === null || typeof field === 'string'
      || typeof field === 'boolean' || (typeof field === 'number' && Number.isFinite(field))));
}

export async function completeX402Pending(
  db: D1DatabaseLike,
  hash: unknown,
  token: string,
  receipt: JsonRecord,
  now?: number,
  expectedPublicKey = X402_TREASURY_PUBLIC_KEY,
): Promise<boolean> {
  const tx = txHash(hash);
  if (!isJsonRecord(receipt)) return false;
  const { action_result: result, spend, settlement } = receipt;
  if (!tx || receipt.id !== `x402-${tx.slice(2, 14)}` || receipt.type !== 'RECEIPT'
    || receipt.receipt_schema !== X402_RECEIPT_SPEC || receipt.resource_id !== tx || receipt.agent_id != null
    || !onlyFields(receipt,
      'id timestamp type receipt_schema request_hash action_result resource_id split_policy_version agent_id spend settlement verify manifest_signed receipt_payload receipt_signature',
      ['action_result', 'spend', 'settlement', 'verify', 'receipt_signature'])
    || !onlyFields(result, 'status') || result.status !== 'settled'
    || !onlyFields(spend, 'agent agent_id loop amount_usd currency merchant merchant_url payee_agent payee_agent_id mode status credential_type context spec signature signing_alg')
    || spend.mode !== 'live' || spend.status !== 'settled'
    || !onlyFields(receipt.receipt_signature, 'alg key_type crv kid value')
    || !onlyFields(receipt.verify, 'endpoint keys identities spec')
    || !onlyFields(settlement, 'rail x402_version scheme network chain_id asset asset_symbol amount_units payer pay_to tx explorer facilitator gas_payer')
    || settlement.tx !== tx || settlement.network !== X402_NETWORK || settlement.chain_id !== X402_CHAIN_ID
    || settlement.rail !== 'x402' || settlement.scheme !== X402_SCHEME || settlement.x402_version !== X402_VERSION) {
    return false;
  }
  const payer = address(settlement.payer);
  const asset = address(settlement.asset);
  const payTo = address(settlement.pay_to);
  const facilitator = facilitatorUrl(settlement.facilitator);
  const amount = settlement.amount_units;
  const requestHash = receipt.request_hash;
  const json = JSON.stringify(receipt);
  if (!payer || !asset || !payTo || !facilitator || typeof amount !== 'string'
    || typeof requestHash !== 'string' || new TextEncoder().encode(json).byteLength > MAX_RECEIPT_BYTES
    || !(await verifyX402Receipt(receipt, expectedPublicKey)).valid) {
    return false;
  }

  const checkedAt = now ?? Date.now();
  const row = await db.prepare(`
    UPDATE x402_standalone_pending
    SET receipt_json = ?, proof_token = NULL, retry_at = 0, updated_at = MAX(updated_at, ?)
    WHERE tx_hash = ? AND receipt_json IS NULL AND proof_token = ? AND retry_at > ?
      AND payer = ? AND amount_units = ? AND asset = ? AND pay_to = ? AND facilitator = ? AND request_hash = ?
    RETURNING tx_hash
  `).bind(json, checkedAt, tx, token, checkedAt, payer, amount, asset, payTo, facilitator, requestHash)
    .first<{ tx_hash: string }>();
  return row !== null;
}
