/**
 * Shared x402 gate for PointCast paid actions.
 *
 * The settlement and receipt code lives here so /api/x402/receipt and every
 * paid action validate exactly the same Permit2 payload, call the same
 * facilitator, and issue the same countersigned receipt shape.
 */
import {
  X402_CHAIN_ID,
  X402_DEFAULT_ASSET,
  X402_DEFAULT_FACILITATOR,
  X402_DEFAULT_PAY_TO,
  X402_DEFAULT_PRICE_UNITS,
  X402_KEYS_ENDPOINT,
  X402_NETWORK,
  X402_PAYMENT_FLOW,
  X402_PAYMENT_PROFILE,
  X402_PERMIT2,
  X402_CURRENT_SPEC_PROXY,
  X402_PROFILE_REVIEWED_AT,
  X402_PROXY,
  X402_RECEIPT_SPEC,
  X402_SCHEME,
  X402_SPLIT_POLICY_VERSION,
  X402_SPEC,
  X402_TREASURY_AGENT_ID,
  X402_TREASURY_PUBLIC_KEY,
  X402_VERIFY_ENDPOINT,
  X402_VERSION,
  X402_WITNESS_TYPE,
  buildCanonicalReceiptPayload,
  buildSpendManifest,
  canonicalJson,
  decodeBase64Json,
  encodeBase64Json,
  importReceiptPrivateKey,
  isJsonRecord,
  signCanonicalPayload,
  verifyCanonicalPayload,
  x402PaymentProfileExtension,
  type JsonRecord,
} from '../../src/lib/x402.ts';

const EXPLORER = 'https://explorer.etherlink.com/tx/';
const MAX_HEADER_B64 = 16_384;
const MAX_FACILITATOR_RESPONSE = 65_536;
// SHA-256 of the standalone method, canonical path, and empty body.
export const X402_STANDALONE_REQUEST_HASH = 'dc3c9935dc13cc4cce44833bc66b71b3cd8e936b5fe6ffd33d21b9a4de7e08d2';

export const X402_JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Payment-Signature, Content-Type',
  'Access-Control-Expose-Headers': 'Payment-Required, Payment-Response, X-Payment-Response, X-Facilitator-Url',
  'Cache-Control': 'no-store',
};

const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body, null, 2), { status, headers: { ...X402_JSON_HEADERS, ...extra } });

// Only responses created before the facilitator call may relax the default
// unknown-outcome hold. Do not trust a remote response body or header claiming
// no submission; the local Response identity carries this classification.
const notSubmittedResponses = new WeakSet<Response>();
function notSubmitted(body: Record<string, unknown>, status = 503): Response {
  const response = json({ ...body, settlement: 'not-submitted' }, status);
  notSubmittedResponses.add(response);
  return response;
}
export function x402PaymentWasNotSubmitted(response: Response): boolean {
  return notSubmittedResponses.has(response);
}

const sameAddr = (a: unknown, b: unknown) =>
  typeof a === 'string' && typeof b === 'string' && a.toLowerCase() === b.toLowerCase();

function unsignedInteger(value: unknown): bigint | null {
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const text = String(value);
  if (!/^\d+$/.test(text)) return null;
  try { return BigInt(text); } catch { return null; }
}

function includesAdvertisedExtensionInfo(value: unknown, advertised: unknown): boolean {
  if (advertised === null || typeof advertised !== 'object') {
    return canonicalJson(value) === canonicalJson(advertised);
  }
  if (Array.isArray(advertised)) {
    return Array.isArray(value) && canonicalJson(value) === canonicalJson(advertised);
  }
  if (!isJsonRecord(value)) return false;
  return Object.entries(advertised as Record<string, unknown>)
    .every(([key, expected]) => Object.hasOwn(value, key)
      && includesAdvertisedExtensionInfo(value[key], expected));
}

async function readBoundedText(response: Response): Promise<string> {
  const declared = Number(response.headers.get('content-length') || 0);
  if (declared > MAX_FACILITATOR_RESPONSE) throw new Error('facilitator response too large');
  if (!response.body) return '';
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let total = 0;
  let text = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_FACILITATOR_RESPONSE) {
      await reader.cancel();
      throw new Error('facilitator response too large');
    }
    text += decoder.decode(value, { stream: true });
  }
  return text + decoder.decode();
}

export interface X402ReceiptProduct {
  priceUnits?: string;
  resourceDescription?: string;
  merchantUrl?: string;
  loop?: string;
  context?: string;
  action?: string;
  requestHash?: string | null;
  resourceId?: string | null;
  agentId?: string | null;
  beforeSettlement?: () => Promise<void>;
  afterSettlementObserved?: (observation: X402SettlementObservation, terms: X402SettlementTerms) => Promise<void>;
}

export interface X402SettlementTerms {
  readonly asset: string;
  readonly payTo: string;
  readonly facilitator: string;
  readonly mode: 'live' | 'test';
  readonly requestHash: string;
}

export interface X402SettlementObservation {
  schema: 'pointcast.x402-settlement-observation/v1';
  outcome: 'settled' | 'pending';
  transaction: string;
  network: typeof X402_NETWORK;
  payer: string;
  amount: string;
  errorReason: 'settlement_pending' | null;
  facilitatorStatus: number;
}

export function parseX402SettlementObservation(value: unknown): X402SettlementObservation | null {
  if (!isJsonRecord(value)
    || value.schema !== 'pointcast.x402-settlement-observation/v1'
    || (value.outcome !== 'settled' && value.outcome !== 'pending')
    || typeof value.transaction !== 'string'
    || !/^0x[0-9a-f]{64}$/u.test(value.transaction)
    || value.network !== X402_NETWORK
    || typeof value.payer !== 'string'
    || !/^0x[0-9a-f]{40}$/u.test(value.payer)
    || typeof value.amount !== 'string'
    || !/^\d+$/u.test(value.amount)
    || typeof value.facilitatorStatus !== 'number'
    || !Number.isSafeInteger(value.facilitatorStatus)
    || Number(value.facilitatorStatus) < 100 || Number(value.facilitatorStatus) > 599
    || (value.outcome === 'pending' ? value.errorReason !== 'settlement_pending' : value.errorReason !== null)) {
    return null;
  }
  return value as unknown as X402SettlementObservation;
}

function observationHeaders(observation: X402SettlementObservation): Record<string, string> {
  const paymentResponse = encodeBase64Json({
    success: observation.outcome === 'settled',
    ...(observation.errorReason ? { errorReason: observation.errorReason } : {}),
    transaction: observation.transaction,
    network: observation.network,
    payer: observation.payer,
    amount: observation.amount,
  });
  return { 'Payment-Response': paymentResponse, 'X-Payment-Response': paymentResponse };
}

function observedSettlementResponse(
  observation: X402SettlementObservation,
  message: string,
  status: number,
): Response {
  return json({
    error: message,
    settlement: observation.outcome === 'pending' ? 'pending' : 'observed',
    transaction: observation.transaction,
    network: observation.network,
    payer: observation.payer,
    settlementObservation: observation,
  }, status, observationHeaders(observation));
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Stable identity for one Permit2 SignatureTransfer authorization.
 *
 * Permit2 consumes a nonce per owner, so `(network, Permit2, owner, nonce)` is
 * the semantic replay boundary.  Hashing that tuple avoids treating harmless
 * base64 variants or JSON key order as different authorizations.
 */
export function x402AuthorizationSummary(header: string): JsonRecord | null {
  if (!header || header.length > MAX_HEADER_B64) return null;
  try {
    const decoded = decodeBase64Json(header);
    if (!isJsonRecord(decoded)) return null;
    const body = isJsonRecord(decoded.payload) ? decoded.payload : {};
    const permit = isJsonRecord(body.permit2Authorization) ? body.permit2Authorization : null;
    if (!permit || typeof permit.from !== 'string' || !/^0x[0-9a-fA-F]{40}$/u.test(permit.from)) return null;
    const permitted = isJsonRecord(permit.permitted) ? permit.permitted : {};
    const witness = isJsonRecord(permit.witness) ? permit.witness : {};
    const permitNonce = unsignedInteger(permit.nonce);
    const deadline = unsignedInteger(permit.deadline);
    const validAfter = unsignedInteger(witness.validAfter);
    if (permitNonce === null || deadline === null || validAfter === null) return null;
    return {
      schema: 'pointcast.x402-authorization-summary/v1',
      profile: X402_PAYMENT_PROFILE,
      network: X402_NETWORK,
      permit2: X402_PERMIT2.toLowerCase(),
      owner: permit.from.toLowerCase(),
      nonce: permitNonce.toString(),
      deadline: deadline.toString(),
      spender: typeof permit.spender === 'string' ? permit.spender.toLowerCase() : null,
      token: typeof permitted.token === 'string' ? permitted.token.toLowerCase() : null,
      amount: permitted.amount === undefined ? null : String(permitted.amount),
      payTo: typeof witness.to === 'string' ? witness.to.toLowerCase() : null,
      validAfter: validAfter.toString(),
      witnessExtra: witness.extra === undefined ? null : String(witness.extra),
    };
  } catch {
    return null;
  }
}

export async function x402AuthorizationHash(header: string): Promise<string | null> {
  const summary = x402AuthorizationSummary(header);
  if (!summary) return null;
  return sha256Hex(canonicalJson({
    network: summary.network,
    permit2: summary.permit2,
    owner: summary.owner,
    nonce: summary.nonce,
  }));
}

async function receiptSigningKey(env: X402Env, expectedPublicKey: string): Promise<CryptoKey> {
  const signingKey = await importReceiptPrivateKey(env.X402_RECEIPT_SK || '');
  const signerId = env.X402_RECEIPT_AGENT_ID || X402_TREASURY_AGENT_ID;
  if (signerId !== X402_TREASURY_AGENT_ID) throw new Error('receipt signer id does not match the published key');
  const keyCheck = 'pointcast.x402/receipt-key-check/v1\n';
  const keyCheckSignature = await signCanonicalPayload(keyCheck, signingKey);
  if (!await verifyCanonicalPayload(keyCheck, keyCheckSignature, expectedPublicKey)) {
    throw new Error('receipt private key does not match the published public key');
  }
  return signingKey;
}

async function retainReceipt(env: Pick<X402Env, 'VISITS'>, transactionHash: string, receipt: JsonRecord): Promise<void> {
  if (!env.VISITS) return;
  const normalized = transactionHash.toLowerCase();
  await env.VISITS.put(`x402:receipt:${normalized}`, JSON.stringify(receipt), { expirationTtl: 60 * 60 * 24 * 365 });
}

export async function getReceiptByTransaction(
  env: Pick<X402Env, 'VISITS'>,
  transactionHash: string,
): Promise<JsonRecord | null> {
  if (!env.VISITS) return null;
  const normalized = transactionHash.toLowerCase();
  const found = await env.VISITS.get(`x402:receipt:${normalized}`, 'json');
  if (isJsonRecord(found)) return found;
  if (normalized !== transactionHash) {
    const legacy = await env.VISITS.get(`x402:receipt:${transactionHash}`, 'json');
    if (isJsonRecord(legacy)) return legacy;
  }
  return null;
}

export async function finalizeX402Receipt(
  env: X402Env,
  receipt: JsonRecord,
  actionResult: unknown,
  resourceId: string | null,
  expectedPublicKey = X402_TREASURY_PUBLIC_KEY,
  options: { retain?: boolean } = {},
): Promise<JsonRecord> {
  const signingKey = await receiptSigningKey(env, expectedPublicKey);
  const finalized: JsonRecord = {
    ...receipt,
    receipt_schema: X402_RECEIPT_SPEC,
    action_result: actionResult,
    resource_id: resourceId,
  };
  delete finalized.receipt_payload;
  delete finalized.receipt_signature;
  const receiptPayload = buildCanonicalReceiptPayload(finalized);
  finalized.receipt_payload = receiptPayload;
  finalized.receipt_signature = {
    alg: 'EdDSA', key_type: 'OKP', crv: 'Ed25519', kid: X402_TREASURY_AGENT_ID,
    value: await signCanonicalPayload(receiptPayload, signingKey),
  };
  const settlement = isJsonRecord(finalized.settlement) ? finalized.settlement : {};
  if (options.retain !== false && typeof settlement.tx === 'string') await retainReceipt(env, settlement.tx, finalized);
  return finalized;
}

export function x402TransactionHash(receipt: JsonRecord): string | null {
  const settlement = isJsonRecord(receipt.settlement) ? receipt.settlement : {};
  return typeof settlement.tx === 'string' && /^0x[0-9a-fA-F]{64}$/u.test(settlement.tx)
    ? settlement.tx.toLowerCase()
    : null;
}

export class X402PreSettlementError extends Error {
  readonly status: number;
  readonly payload: Record<string, unknown>;

  constructor(
    status: number,
    payload: Record<string, unknown>,
  ) {
    super(typeof payload.error === 'string' ? payload.error : 'pre-settlement check failed');
    this.name = 'X402PreSettlementError';
    this.status = status;
    this.payload = payload;
  }
}

type X402Env = Cloudflare.Env & {
  X402_PRICE_UNITS?: string;
  X402_PAY_TO?: string;
  X402_ASSET?: string;
  X402_FACILITATOR_URL?: string;
  X402_RECEIPT_SK?: string;
  X402_RECEIPT_AGENT_ID?: string;
  X402_MODE?: string;
};

interface D1StatementLike {
  bind(...values: unknown[]): D1StatementLike;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta: { changes?: number } }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1StatementLike;
}

function requirements(env: X402Env, product: X402ReceiptProduct = {}) {
  const amount = product.priceUnits || env.X402_PRICE_UNITS || X402_DEFAULT_PRICE_UNITS;
  return {
    scheme: X402_SCHEME,
    network: X402_NETWORK,
    amount,
    payTo: env.X402_PAY_TO || X402_DEFAULT_PAY_TO,
    maxTimeoutSeconds: 60,
    asset: env.X402_ASSET || X402_DEFAULT_ASSET,
    extra: { name: 'USDC', version: '2', assetTransferMethod: 'permit2', paymentFlow: X402_PAYMENT_FLOW },
  };
}

function paymentRequired(env: X402Env, url: string, product: X402ReceiptProduct = {}) {
  const facilitator = (env.X402_FACILITATOR_URL || X402_DEFAULT_FACILITATOR).replace(/\/$/u, '');
  return {
    x402Version: X402_VERSION,
    accepts: [requirements(env, product)],
    resource: {
      description: product.resourceDescription || 'PointCast countersigned spend receipt (pointcast.agent-payments/v1) — proof you paid PointCast on Etherlink.',
      mimeType: 'application/json',
      url,
    },
    error: 'PAYMENT-SIGNATURE header is required',
    extensions: {
      'pointcast.payment-profile': x402PaymentProfileExtension(facilitator),
    },
  };
}

export async function getRecentReceipts(
  env: Pick<X402Env, 'VISITS'>,
  action?: string | null,
  limit = 20,
): Promise<JsonRecord[]> {
  if (!env.VISITS) return [];
  const raw = await env.VISITS.get('x402:recent');
  const ids: string[] = raw ? JSON.parse(raw) : [];
  const recent: JsonRecord[] = (await Promise.all(
    ids.slice(0, 50).map((id) => env.VISITS!.get(`x402:receipt:${id.toLowerCase()}`, 'json')),
  )).filter((receipt: unknown): receipt is JsonRecord => isJsonRecord(receipt));
  return (action ? recent.filter((receipt) => receipt.action === action) : recent)
    .slice(0, Math.max(0, Math.min(limit, 50)));
}

async function listRecent(env: X402Env, action: string | null): Promise<Response> {
  if (!env.VISITS) return json({ receipts: [], note: 'kv-not-bound' });
  const raw = await env.VISITS.get('x402:recent');
  const ids: string[] = raw ? JSON.parse(raw) : [];
  const matching = await getRecentReceipts(env, action, 50);
  return json({
    spec: X402_SPEC,
    rail: 'x402',
    network: X402_NETWORK,
    action: action || null,
    total_count: action ? matching.length : ids.length,
    receipts: matching.slice(0, 20),
  });
}

async function signX402Receipt(
  signingKey: CryptoKey,
  { transaction: transactionHash, payer, amount }: Pick<X402SettlementObservation, 'transaction' | 'payer' | 'amount'>,
  terms: X402SettlementTerms,
  product: X402ReceiptProduct = {},
): Promise<JsonRecord> {
  const timestamp = new Date().toISOString();
  const blockId = `x402-${transactionHash.slice(2, 14)}`;
  const spend: JsonRecord = {
    agent: product.agentId ? 'registered-instance' : 'external',
    agent_id: product.agentId ?? null,
    loop: product.loop || 'x402',
    amount_usd: Number(amount) / 1e6,
    currency: 'usd',
    merchant: 'pointcast.xyz',
    merchant_url: product.merchantUrl || 'https://pointcast.xyz/x402',
    payee_agent: 'pointcast',
    payee_agent_id: X402_TREASURY_AGENT_ID,
    mode: terms.mode,
    status: 'settled',
    credential_type: 'onchain-permit2',
    context: product.context || 'x402 v2 payment on Etherlink settled through the TZ APAC facilitator; PointCast countersigns this receipt so the payer can prove the spend anywhere.',
  };
  const spendManifest = buildSpendManifest(spend, blockId, timestamp);
  const spendSignature = await signCanonicalPayload(spendManifest, signingKey);
  const signedSpend: JsonRecord = { ...spend, spec: X402_SPEC, signature: spendSignature, signing_alg: 'ed25519' };
  const receiptCore: JsonRecord = {
    id: blockId,
    timestamp,
    type: 'RECEIPT',
    receipt_schema: X402_RECEIPT_SPEC,
    request_hash: terms.requestHash,
    action_result: product.action ? { status: 'pending' } : { status: 'settled' },
    resource_id: product.resourceId ?? (product.action ? null : transactionHash),
    split_policy_version: X402_SPLIT_POLICY_VERSION,
    agent_id: product.agentId ?? null,
    ...(product.action ? { action: product.action } : {}),
    spend: signedSpend,
    settlement: {
      rail: 'x402',
      x402_version: X402_VERSION,
      scheme: X402_SCHEME,
      network: X402_NETWORK,
      chain_id: X402_CHAIN_ID,
      asset: terms.asset,
      asset_symbol: 'USDC',
      amount_units: amount,
      payer,
      pay_to: terms.payTo,
      tx: transactionHash,
      explorer: `${EXPLORER}${transactionHash}`,
      facilitator: terms.facilitator,
      gas_payer: 'facilitator',
    },
    verify: {
      endpoint: X402_VERIFY_ENDPOINT,
      keys: X402_KEYS_ENDPOINT,
      identities: 'https://pointcast.xyz/data/agent-identities.json',
      spec: 'https://pointcast.xyz/.well-known/agent-payments.json',
    },
    manifest_signed: spendManifest,
  };

  const receiptPayload = buildCanonicalReceiptPayload(receiptCore);
  const receiptSignature = await signCanonicalPayload(receiptPayload, signingKey);
  return {
    ...receiptCore,
    receipt_payload: receiptPayload,
    receipt_signature: {
      alg: 'EdDSA', key_type: 'OKP', crv: 'Ed25519', kid: X402_TREASURY_AGENT_ID, value: receiptSignature,
    },
  };
}

/** Sign a pending standalone payment after the caller verifies its transaction against the journaled terms. */
export async function signRecoveredX402Receipt(
  env: X402Env,
  observation: X402SettlementObservation,
  terms: X402SettlementTerms,
  expectedPublicKey = X402_TREASURY_PUBLIC_KEY,
): Promise<JsonRecord> {
  const pending = parseX402SettlementObservation(observation);
  const isAddress = (value: unknown) => typeof value === 'string' && /^0x[0-9a-f]{40}$/iu.test(value)
    && !/^0x0{40}$/iu.test(value);
  if (!pending || pending.outcome !== 'pending' || pending.facilitatorStatus < 200 || pending.facilitatorStatus >= 300
    || !isAddress(pending.payer) || !/^[1-9]\d{0,77}$/u.test(pending.amount) || BigInt(pending.amount) >= 2n ** 256n
    || terms?.mode !== 'live' || env.X402_MODE === 'test' || !isAddress(terms.asset) || !isAddress(terms.payTo)
    || terms.requestHash !== X402_STANDALONE_REQUEST_HASH) {
    throw new Error('Invalid pending standalone receipt terms');
  }
  const facilitator = new URL(terms.facilitator);
  if (facilitator.protocol !== 'https:' || facilitator.username || facilitator.password || facilitator.search || facilitator.hash) {
    throw new Error('Invalid pending receipt facilitator');
  }
  const signingKey = await receiptSigningKey(env, expectedPublicKey);
  return signX402Receipt(signingKey, pending, terms);
}

/** Core quote/settle/receipt flow used by the receipt route and action gate. */
export async function handleReceiptRequest(
  request: Request,
  env: X402Env,
  expectedPublicKey = X402_TREASURY_PUBLIC_KEY,
  product: X402ReceiptProduct = {},
): Promise<Response> {
  const url = new URL(request.url);
  if (url.searchParams.get('list')) return listRecent(env, url.searchParams.get('action'));

  const facilitator = (env.X402_FACILITATOR_URL || X402_DEFAULT_FACILITATOR).replace(/\/$/, '');
  const resourceUrl = `${url.origin}${url.pathname}`;
  const required = requirements(env, product);
  const header = request.headers.get('Payment-Signature') || request.headers.get('payment-signature');

  if (!header) {
    return json(
      {
        error: 'Payment Required',
        message: 'Send a Payment-Signature header (x402 v2, Permit2 on Etherlink). Decode Payment-Required for terms.',
        price: { amount_units: required.amount, asset: required.asset, symbol: 'USDC', decimals: 6, usd: Number(required.amount) / 1e6 },
        network: X402_NETWORK,
        facilitator,
        permit2: X402_PERMIT2,
        x402_proxy: X402_PROXY,
        payment_profile: {
          id: X402_PAYMENT_PROFILE,
          status: 'facilitator-specific',
          witness_type: X402_WITNESS_TYPE,
          canonical_current_x402_permit2_compatible: false,
          current_spec_proxy_at_review: X402_CURRENT_SPEC_PROXY,
          reviewed_at: X402_PROFILE_REVIEWED_AT,
        },
        how: 'https://pointcast.xyz/x402',
      },
      402,
      { 'Payment-Required': encodeBase64Json(paymentRequired(env, resourceUrl, product)), 'X-Facilitator-Url': facilitator },
    );
  }

  if (header.length > MAX_HEADER_B64) return json({ error: 'Payment-Signature too large' }, 400);
  let payload: JsonRecord;
  try {
    const decoded = decodeBase64Json(header);
    if (!isJsonRecord(decoded)) throw new Error('payload is not an object');
    payload = decoded;
  } catch {
    return json({ error: 'Payment-Signature is not base64 JSON' }, 400);
  }
  if (payload.x402Version !== X402_VERSION) {
    return json({ error: 'Unsupported x402 payload' }, 400);
  }

  const accepted = isJsonRecord(payload.accepted) ? payload.accepted : {};
  for (const key of ['scheme', 'network', 'amount', 'payTo', 'asset'] as const) {
    const acceptedValue = String(accepted[key] ?? '');
    const requiredValue = String(required[key]);
    if (key === 'payTo' || key === 'asset'
      ? !sameAddr(acceptedValue, requiredValue)
      : acceptedValue !== requiredValue) {
      return json({ error: `Accepted terms mismatch on ${key}`, required }, 402);
    }
  }
  if (accepted.maxTimeoutSeconds !== required.maxTimeoutSeconds) {
    return json({ error: 'Accepted terms mismatch on maxTimeoutSeconds', required }, 402);
  }
  const acceptedExtra = isJsonRecord(accepted.extra) ? accepted.extra : {};
  if (canonicalJson(acceptedExtra) !== canonicalJson(required.extra)) {
    return json({ error: 'Accepted terms mismatch on extra', required }, 402);
  }
  const echoedExtensions = isJsonRecord(payload.extensions) ? payload.extensions : {};
  const requiredProfileExtension = x402PaymentProfileExtension(facilitator);
  const echoedProfileExtension = isJsonRecord(echoedExtensions['pointcast.payment-profile'])
    ? echoedExtensions['pointcast.payment-profile'] : null;
  const echoedProfileInfo = echoedProfileExtension && isJsonRecord(echoedProfileExtension.info)
    ? echoedProfileExtension.info : null;
  if (!echoedProfileExtension || !echoedProfileInfo
    || Object.keys(echoedProfileExtension).some((key) => key !== 'info' && key !== 'schema')
    || !includesAdvertisedExtensionInfo(echoedProfileInfo, requiredProfileExtension.info)
    || canonicalJson(echoedProfileExtension.schema) !== canonicalJson(requiredProfileExtension.schema)) {
    return json({
      error: 'Payment profile extensions mismatch',
      required: { 'pointcast.payment-profile': requiredProfileExtension },
    }, 402);
  }
  // Older PointCast clients duplicated scheme/network at the top level. They
  // remain tolerated only when consistent; x402 v2 defines both under accepted.
  if ((payload.scheme !== undefined && payload.scheme !== accepted.scheme)
    || (payload.network !== undefined && payload.network !== accepted.network)) {
    return json({ error: 'Legacy top-level payment terms conflict with accepted terms' }, 400);
  }
  if (payload.resource !== undefined) {
    const resource = isJsonRecord(payload.resource) ? payload.resource : null;
    if (!resource || resource.url !== resourceUrl) {
      return json({ error: 'Payment resource does not match this resource' }, 400);
    }
  }

  const paymentBody = isJsonRecord(payload.payload) ? payload.payload : {};
  const permit = isJsonRecord(paymentBody.permit2Authorization)
    ? paymentBody.permit2Authorization
    : null;
  const signature = paymentBody.signature;
  if (!permit || typeof signature !== 'string' || !/^0x(?:[0-9a-fA-F]{2})+$/.test(signature)) {
    return json({ error: 'Missing or invalid permit2Authorization/signature' }, 400);
  }
  const permitted = isJsonRecord(permit.permitted) ? permit.permitted : {};
  const witness = isJsonRecord(permit.witness) ? permit.witness : {};
  if (!sameAddr(permit.spender, X402_PROXY)) {
    return json({ error: 'spender must be the x402 Permit2 proxy', expected: X402_PROXY }, 400);
  }
  if (!sameAddr(permitted.token, required.asset)) return json({ error: 'Payment asset mismatch' }, 402);
  if (String(permitted.amount ?? '') !== required.amount) return json({ error: 'Payment amount mismatch' }, 402);
  if (!sameAddr(witness.to, required.payTo)) return json({ error: 'witness.to must equal payTo' }, 400);
  if (typeof permit.from !== 'string' || !/^0x[0-9a-fA-F]{40}$/.test(permit.from)) {
    return json({ error: 'Permit2 payer address is invalid' }, 400);
  }
  const nonce = unsignedInteger(permit.nonce);
  const deadline = unsignedInteger(permit.deadline);
  const validAfter = unsignedInteger(witness.validAfter);
  const now = BigInt(Math.floor(Date.now() / 1000));
  if (nonce === null || deadline === null || validAfter === null) {
    return json({ error: 'Permit2 nonce/deadline/validAfter must be unsigned integers' }, 400);
  }
  if (deadline <= now || deadline > now + BigInt(required.maxTimeoutSeconds + 6)) {
    return json({ error: 'Permit2 deadline is expired or exceeds maxTimeoutSeconds' }, 400);
  }
  if (validAfter > deadline || validAfter > now + 6n) {
    return json({ error: 'Permit2 validAfter is outside the settlement window' }, 400);
  }
  if (witness.extra !== '0x') return json({ error: 'Permit2 witness.extra must be 0x' }, 400);

  let signingKey: CryptoKey;
  let terms: X402SettlementTerms;
  try {
    signingKey = await receiptSigningKey(env, expectedPublicKey);
    terms = Object.freeze({
      asset: required.asset,
      payTo: required.payTo,
      facilitator,
      mode: env.X402_MODE === 'test' ? 'test' : 'live',
      requestHash: product.requestHash || await sha256Hex(`${request.method}\n${url.pathname}\n`),
    });
  } catch {
    return notSubmitted({ error: 'Receipt signer unavailable; payment was not submitted for settlement' });
  }

  if (product.beforeSettlement) {
    try {
      await product.beforeSettlement();
    } catch (error) {
      if (error instanceof X402PreSettlementError) return notSubmitted(error.payload, error.status);
      console.error('[x402] pre-settlement reservation failed', error);
      return notSubmitted({ error: 'Pre-settlement reservation failed; payment was not submitted.' });
    }
  }

  let transactionHash: string;
  try {
    const response = await fetch(`${facilitator}/settle`, {
      method: 'POST',
      // Pages runtimes can reject redirect: 'error' before sending the request.
      redirect: 'manual',
      signal: AbortSignal.timeout(15_000),
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ x402Version: X402_VERSION, paymentPayload: payload, paymentRequirements: required }),
    });
    if (response.status >= 300 && response.status < 400) {
      throw new Error('facilitator settlement redirect refused');
    }
    const decoded: unknown = JSON.parse(await readBoundedText(response));
    if (!isJsonRecord(decoded)) throw new Error('facilitator settlement response is not an object');
    const settle = decoded;
    const transaction = settle.transaction;
    const transactionHashIsCanonical = typeof transaction === 'string'
      && /^0x[0-9a-fA-F]{64}$/u.test(transaction);
    const matchingDetails = settle.network === required.network
      && (settle.payer === undefined || sameAddr(settle.payer, permit.from))
      && (settle.amount === undefined || String(settle.amount) === required.amount);
    const canonicalSuccess = response.status === 200
      && settle.success === true
      && transactionHashIsCanonical
      && matchingDetails
      && settle.errorReason === undefined
      && settle.reason === undefined
      && settle.error === undefined
      && settle.txHash === undefined;
    const canonicalPending = response.ok
      && settle.success === false
      && settle.errorReason === 'settlement_pending'
      && transactionHashIsCanonical
      && matchingDetails
      && settle.reason === undefined
      && settle.error === undefined
      && settle.txHash === undefined;

    // A gateway failure or pending response can arrive after broadcast. Only an
    // explicit no-broadcast rejection is safe to retry with a new authorization.
    // x402 v2 represents that condition with transaction: ''. Missing is unknown.
    const noBroadcast = settle.transaction === '' && settle.network === required.network;
    if ((response.ok || (response.status >= 400 && response.status < 500))
      && ![202, 408, 429].includes(response.status)
      && settle.success === false && settle.errorReason !== 'settlement_pending' && matchingDetails
      && typeof settle.errorReason === 'string' && settle.errorReason.length > 0
      && settle.reason === undefined && settle.error === undefined && settle.txHash === undefined
      && noBroadcast) {
      return notSubmitted({ error: 'Facilitator refused settlement', facilitator_status: response.status, facilitator_response: settle }, 402);
    }

    if (!canonicalSuccess && !canonicalPending) {
      return json({
        error: 'Settlement outcome is unknown; reconcile this payment before retrying.',
        settlement: 'ambiguous',
        facilitator_status: response.status,
        facilitator_response: settle,
      }, 502);
    }
    transactionHash = (transaction as string).toLowerCase();
    const observation: X402SettlementObservation = {
      schema: 'pointcast.x402-settlement-observation/v1',
      outcome: canonicalPending ? 'pending' : 'settled',
      transaction: transactionHash,
      network: X402_NETWORK,
      payer: String(permit.from).toLowerCase(),
      amount: required.amount,
      errorReason: canonicalPending ? 'settlement_pending' : null,
      facilitatorStatus: response.status,
    };
    if (product.afterSettlementObserved) {
      try {
        // This is deliberately the first await after a canonical facilitator
        // result. Paid callers can durably journal the transaction before any
        // receipt signing, KV retention, analytics or application work.
        await product.afterSettlementObserved(observation, terms);
      } catch (error) {
        console.error('[x402] canonical settlement observation could not be persisted', error);
        return observedSettlementResponse(
          observation,
          'Payment was submitted, but durable local reconciliation evidence could not be confirmed.',
          502,
        );
      }
    }
    if (canonicalPending) {
      return observedSettlementResponse(
        observation,
        'Settlement is pending; reconcile the returned transaction on the named network before retrying.',
        202,
      );
    }
  } catch (error: unknown) {
    const detail = error instanceof Error ? error.message : String(error);
    return json({
      error: 'Settlement outcome is unknown; reconcile this payment before retrying.',
      settlement: 'ambiguous',
      detail,
    }, 502);
  }

  const receipt = await signX402Receipt(signingKey, {
    transaction: transactionHash,
    payer: String(permit.from),
    amount: required.amount,
  }, terms, product);

  if (env.VISITS) {
    try {
      await retainReceipt(env, transactionHash, receipt);
      const raw = await env.VISITS.get('x402:recent');
      const ids: string[] = raw ? JSON.parse(raw) : [];
      const normalizedHash = transactionHash.toLowerCase();
      await env.VISITS.put('x402:recent', JSON.stringify([normalizedHash, ...ids.filter((id) => id.toLowerCase() !== normalizedHash)].slice(0, 50)));
    } catch {
      // Public receipt retention is best-effort; settlement itself is already final.
    }
  }

  const paymentResponse = encodeBase64Json({
    success: true,
    transaction: transactionHash,
    txHash: transactionHash,
    network: X402_NETWORK,
    payer: permit.from,
    gasPayer: 'facilitator',
    explorer: `${EXPLORER}${transactionHash}`,
    receipt_id: receipt.id,
  });
  return json(receipt, 200, {
    'Payment-Response': paymentResponse,
    'X-Payment-Response': paymentResponse,
    'X-Facilitator-Url': facilitator,
  });
}

export interface PaidTotals {
  count: number;
  houseUnits: number;
  networkUnits: number;
}

export interface PaidActionTotals extends PaidTotals {
  action: string;
}

type SplitEnv = X402Env & { AUTH_DB?: D1DatabaseLike };

interface TotalsRow {
  count: number | string | null;
  house_units: number | string | null;
  network_units: number | string | null;
}

interface ActionTotalsRow extends TotalsRow {
  action: string;
}

const zeroTotals = (): PaidTotals => ({ count: 0, houseUnits: 0, networkUnits: 0 });

function totalsFromRow(row: TotalsRow | null): PaidTotals {
  return {
    count: Number(row?.count ?? 0),
    houseUnits: Number(row?.house_units ?? 0),
    networkUnits: Number(row?.network_units ?? 0),
  };
}

export async function getPaidTotals(db: D1DatabaseLike | undefined, action?: string): Promise<PaidTotals> {
  if (!db) return zeroTotals();
  const statement = action
    ? db.prepare(`
        SELECT COUNT(*) AS count,
               COALESCE(SUM(house_units), 0) AS house_units,
               COALESCE(SUM(network_units), 0) AS network_units
        FROM splits WHERE action = ?
      `).bind(action)
    : db.prepare(`
        SELECT COUNT(*) AS count,
               COALESCE(SUM(house_units), 0) AS house_units,
               COALESCE(SUM(network_units), 0) AS network_units
        FROM splits
      `);
  return totalsFromRow(await statement.first<TotalsRow>());
}

export async function getPaidTotalsByAction(db: D1DatabaseLike | undefined): Promise<PaidActionTotals[]> {
  if (!db) return [];
  const result = await db.prepare(`
    SELECT action, COUNT(*) AS count,
           COALESCE(SUM(house_units), 0) AS house_units,
           COALESCE(SUM(network_units), 0) AS network_units
    FROM splits GROUP BY action ORDER BY action ASC
  `).all<ActionTotalsRow>();
  return result.results.map((row) => ({ action: row.action, ...totalsFromRow(row) }));
}

export async function hashReceipt(receipt: JsonRecord): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonicalJson(receipt)));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function shortEvmAddress(address: string): string {
  return /^0x[0-9a-fA-F]{40}$/.test(address) ? `${address.slice(0, 6)}…${address.slice(-4)}` : 'payer';
}

export interface X402GateOptions {
  action: string;
  priceUnits: string;
  maker: string;
  makerAddress?: string | null;
  resourceDescription?: string;
  merchantUrl?: string;
  context?: string;
  expectedPublicKey?: string;
  beforeSettlement?: () => Promise<void>;
  afterSettlementObserved?: (observation: X402SettlementObservation, terms: X402SettlementTerms) => Promise<void>;
  requestHash?: string | null;
  resourceId?: string | null;
  agentId?: string | null;
}

export type X402GateResult =
  | {
      settled: false;
      response: Response;
      /** A locally parsed, signed receipt proves settlement even if analytics persistence failed. */
      settlementProof?: {
        receipt: JsonRecord;
        receiptHash: string;
        payer: string;
      };
      settlementObservation?: X402SettlementObservation;
    }
  | {
      settled: true;
      response: Response;
      receipt: JsonRecord;
      receiptHash: string;
      payer: string;
      split: {
        action: string;
        amountUnits: number;
        houseUnits: number;
        networkUnits: number;
        maker: string;
        makerAddress: string | null;
        settledAt: string;
      };
    };

/** Quote or settle one paid action, then atomically record its 50/50 ledger row. */
export async function withX402(
  request: Request,
  env: SplitEnv,
  options: X402GateOptions,
): Promise<X402GateResult> {
  if (!env.AUTH_DB) {
    return { settled: false, response: notSubmitted({ error: 'Split ledger is not configured; no payment was submitted.' }) };
  }
  if (!/^\d+$/.test(options.priceUnits)) {
    return { settled: false, response: notSubmitted({ error: 'Action price is not configured; no payment was submitted.' }) };
  }
  const amount = Number(options.priceUnits);
  if (!Number.isSafeInteger(amount) || amount < 1) {
    return { settled: false, response: notSubmitted({ error: 'Action price is not configured; no payment was submitted.' }) };
  }
  const maker = options.maker.trim().slice(0, 120);
  if (!maker) {
    return { settled: false, response: notSubmitted({ error: 'Action maker is not configured; no payment was submitted.' }) };
  }

  const response = await handleReceiptRequest(request, env, options.expectedPublicKey || X402_TREASURY_PUBLIC_KEY, {
    action: options.action,
    priceUnits: options.priceUnits,
    resourceDescription: options.resourceDescription,
    merchantUrl: options.merchantUrl,
    loop: `paid-town-${options.action}`,
    context: options.context,
    beforeSettlement: options.beforeSettlement,
    afterSettlementObserved: options.afterSettlementObserved,
    requestHash: options.requestHash,
    resourceId: options.resourceId,
    agentId: options.agentId,
  });
  if (response.status !== 200) {
    let settlementObservation: X402SettlementObservation | undefined;
    try {
      const body: unknown = await response.clone().json();
      if (isJsonRecord(body)) settlementObservation = parseX402SettlementObservation(body.settlementObservation) || undefined;
    } catch {
      // Ordinary quote/error responses have no settlement observation.
    }
    return { settled: false, response, ...(settlementObservation ? { settlementObservation } : {}) };
  }

  let receipt: JsonRecord;
  let payer: string;
  let settledAt: string;
  try {
    const decoded: unknown = await response.clone().json();
    if (!isJsonRecord(decoded) || !isJsonRecord(decoded.settlement)) throw new Error('invalid receipt');
    if (typeof decoded.settlement.payer !== 'string' || !/^0x[0-9a-fA-F]{40}$/.test(decoded.settlement.payer)) {
      throw new Error('invalid payer');
    }
    receipt = decoded;
    payer = decoded.settlement.payer;
    settledAt = typeof decoded.timestamp === 'string' ? decoded.timestamp : new Date().toISOString();
  } catch {
    return { settled: false, response: json({ error: 'Payment settled but the signed receipt could not be read; contact abuse@pointcast.xyz.' }, 502) };
  }

  const receiptHash = await hashReceipt(receipt);
  const houseUnits = Math.floor(amount / 2);
  const networkUnits = amount - houseUnits;
  const makerAddress = options.makerAddress?.trim() || null;
  try {
    const write = await env.AUTH_DB.prepare(`
      INSERT INTO splits
        (receipt_hash, action, amount_units, house_units, network_units, maker, maker_address, settled_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(receipt_hash) DO NOTHING
    `).bind(receiptHash, options.action, amount, houseUnits, networkUnits, maker, makerAddress, settledAt).run();
    if ((write.meta.changes ?? 0) !== 1) {
      const existing = await env.AUTH_DB.prepare(`
        SELECT action, amount_units, house_units, network_units, maker, maker_address, settled_at
        FROM splits WHERE receipt_hash = ? LIMIT 1
      `).bind(receiptHash).first<{
        action: string;
        amount_units: number;
        house_units: number;
        network_units: number;
        maker: string;
        maker_address: string | null;
        settled_at: string;
      }>();
      if (!existing
        || existing.action !== options.action
        || Number(existing.amount_units) !== amount
        || Number(existing.house_units) !== houseUnits
        || Number(existing.network_units) !== networkUnits
        || existing.maker !== maker
        || (existing.maker_address ?? null) !== makerAddress) {
        throw new Error('receipt hash is already attached to a different split');
      }
      settledAt = existing.settled_at;
    }
  } catch (error) {
    console.error(JSON.stringify({
      message: 'paid town split write failed after settlement',
      action: options.action,
      receiptHash,
      error: error instanceof Error ? error.message : String(error),
    }));
    return {
      settled: false,
      response: json(
        { error: 'Payment settled but the split ledger write failed; contact abuse@pointcast.xyz.', receipt },
        502,
        Object.fromEntries(response.headers.entries()),
      ),
      settlementProof: { receipt, receiptHash, payer },
    };
  }

  return {
    settled: true,
    response,
    receipt,
    receiptHash,
    payer,
    split: { action: options.action, amountUnits: amount, houseUnits, networkUnits, maker, makerAddress, settledAt },
  };
}
