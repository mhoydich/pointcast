/**
 * The oracle kit: one spec per PointCast oracle, two payment rails, one ledger.
 *
 *   Etherlink — POST to the spec's URL   Permit2 via TZ APAC (x402-gate.ts), paid-intent
 *                                      recovery by Idempotency-Key. Open today.
 *   Base      — GET  /api/oracle/<id>  EIP-3009 via Coinbase CDP (x402-base.ts), listed
 *                                      in the x402 Bazaar after the first settled call.
 *
 * Every settled cent writes one `splits` row, 50/50. The spec's `contributor` is
 * recorded as the row's maker / maker_address: that is the data-dividend ledger,
 * the record of whose facts earned the network half. Payouts are a separate,
 * human step; the ledger only says who is owed.
 *
 * An answer is computed BEFORE settlement on both rails. If the answer cannot be
 * produced (an upstream source is down, rate-limited, or returned junk), the spec
 * throws OracleUnavailable and nobody is charged.
 */
import { declareDiscoveryExtension } from '@x402/extensions/bazaar';
import {
  attachPaidIntent,
  acquirePaidSettlement,
  beginPaidIntent,
  PAID_ACTION_HEADERS,
  PAID_TOWN_PRICE_UNITS,
  paidIntentJson,
  paidJson,
  readBoundedJson,
  settlementWasAmbiguous,
  updatePaidIntent,
} from './paid-town-actions.ts';
import { finalizeX402Receipt, withX402, x402AuthorizationSummary, x402TransactionHash, X402PreSettlementError } from './x402-gate.ts';
import {
  authorizationUsed,
  BASE_HEADERS,
  BASE_NETWORK,
  baseJson,
  baseRailConfig,
  baseRequestContext,
  baseServer,
  eip3009Identity,
  protocolResponse,
  termsOk,
  type BaseRailEnv,
  type FacilitatorLike,
} from './x402-base.ts';
import { canonicalJson, decodeBase64Json, importReceiptPrivateKey, signCanonicalPayload, X402_TREASURY_AGENT_ID, X402_TREASURY_PUBLIC_KEY } from '../../src/lib/x402.ts';

import { OracleUnavailable } from './oracle-errors.ts';

export { OracleUnavailable };

export interface OracleContributor {
  /** Recorded as splits.maker: who supplied the facts. */
  name: string;
  /** Recorded as splits.maker_address when the contributor has a payout address. */
  address?: string | null;
  /** Human note on how the network half is handled for this source. */
  terms: string;
}

export interface OracleSpec<Q> {
  id: string;
  etherlinkUrl: string;
  /** splits.action for this oracle. The Base rail's intents use `${action}-base`. */
  action: string;
  name: string;
  room: string;
  /** 500 characters or fewer; the CDP facilitator rejects longer. */
  description: string;
  tags: string[];
  contributor: OracleContributor;
  /** Parse a JSON body (Etherlink) or the object built from query params (Base). */
  parse(input: unknown): Q | string;
  fromParams(params: URLSearchParams): Record<string, unknown>;
  /** For conditional products, a buyer can discover an empty result before authorizing. */
  conditionalOffer?: {
    matches(input: unknown): boolean;
    enabled(env: OracleEnv): boolean;
    empty(query: Q): Record<string, unknown> | null;
  };
  answer(query: Q, env: OracleEnv): Promise<Record<string, unknown>>;
  /** Bazaar discovery for the GET route: example query params, schema, output. */
  discovery: {
    input: Record<string, string>;
    /** Query parameters needed to open the free preview from the catalog. */
    previewParams?: Record<string, string>;
    inputSchema: Record<string, unknown>;
    output: { example: unknown; schema: Record<string, unknown> };
  };
  /** Free preview, if the oracle offers one (never the paid records). */
  preview?(query: Q, env: OracleEnv): Promise<Record<string, unknown>> | Record<string, unknown>;
}

export type OracleEnv = Cloudflare.Env & BaseRailEnv & { AUTH_DB?: D1Database; X402_RECEIPT_SK?: string; X402_PADDLE_WATCH_ENABLED?: string };

export interface OracleOptions {
  expectedPublicKey?: string;
  facilitator?: FacilitatorLike;
  authorizationUsed?: typeof authorizationUsed;
}

export const etherlinkEndpoint = (spec: OracleSpec<unknown>) => spec.etherlinkUrl;
export const baseEndpoint = (spec: OracleSpec<unknown>) => `https://pointcast.xyz/api/oracle/${spec.id}`;
export const baseRoute = (spec: OracleSpec<unknown>) => `GET /api/oracle/${spec.id}`;

// ─────────────────────────── attestation ───────────────────────────

/**
 * Sign an answer with the town treasury key (the same Ed25519 key that signs
 * x402 receipts), so an agent can cite or settle on it later. Unsigned, and
 * saying so, when the key is not configured.
 */
export async function attest(env: OracleEnv, spec: OracleSpec<unknown>, answer: Record<string, unknown>) {
  const statement = { oracle: spec.id, issuedAt: new Date().toISOString(), answer };
  const payload = canonicalJson(statement);
  if (!env.X402_RECEIPT_SK) {
    return { ...statement, attestation: { signed: false, reason: 'treasury signing key not configured on this deployment' } };
  }
  try {
    const key = await importReceiptPrivateKey(env.X402_RECEIPT_SK);
    const signature = await signCanonicalPayload(payload, key);
    return {
      ...statement,
      attestation: {
        signed: true, alg: 'Ed25519', signer: X402_TREASURY_AGENT_ID, publicKey: X402_TREASURY_PUBLIC_KEY,
        signature, canonicalization: 'pointcast canonicalJson of {oracle, issuedAt, answer}', verify: 'https://pointcast.xyz/api/x402/keys',
      },
    };
  } catch {
    return { ...statement, attestation: { signed: false, reason: 'signing failed on this deployment' } };
  }
}

async function computeAnswer<Q>(spec: OracleSpec<Q>, query: Q, env: OracleEnv) {
  const answer = await spec.answer(query, env);
  return attest(env, spec as OracleSpec<unknown>, answer);
}

function unavailable(error: unknown, json: (body: unknown, status: number, extra?: Record<string, string>) => Response) {
  const retry = error instanceof OracleUnavailable ? error.retryAfterSeconds : 60;
  const message = error instanceof Error ? error.message : 'the oracle could not answer';
  return json({ ok: false, code: 'oracle_unavailable', error: message, transactionSent: false, retryAfterSeconds: retry }, 503, { 'Retry-After': String(retry) });
}

type JsonResponse = (body: unknown, status: number, extra?: Record<string, string>) => Response;
const etherJson: JsonResponse = (body, status, extra) => {
  const response = paidJson(body, status);
  for (const [name, value] of Object.entries(extra ?? {})) response.headers.set(name, value);
  return response;
};

function checkConditionalOffer<Q>(spec: OracleSpec<Q>, input: unknown, env: OracleEnv, json: JsonResponse): Response | null {
  const offer = spec.conditionalOffer;
  if (!offer?.matches(input)) return null;
  const query = spec.parse(input);
  if (typeof query === 'string') return json({ ok: false, code: 'invalid_question', error: query, transactionSent: false }, 400);
  try {
    const empty = offer.empty(query);
    if (empty) return json({ ok: true, ...empty, transactionSent: false }, 200);
    return offer.enabled(env) ? null : json({
      ok: false, code: 'watch_sales_paused', state: 'watch_sales_paused', transactionSent: false,
    }, 503);
  } catch (error) {
    return unavailable(error, json);
  }
}

// ─────────────────────────── Etherlink rail ───────────────────────────

function gateCopy(spec: OracleSpec<unknown>) {
  return {
    action: spec.action,
    priceUnits: PAID_TOWN_PRICE_UNITS,
    maker: spec.contributor.name,
    makerAddress: spec.contributor.address ?? null,
    resourceDescription: spec.description,
    merchantUrl: spec.room,
    context: `Paid town oracle: ${spec.name}.`,
  };
}

export async function handleEtherlinkOracle<Q>(spec: OracleSpec<Q>, request: Request, env: OracleEnv, options: OracleOptions = {}): Promise<Response> {
  const copy = gateCopy(spec as OracleSpec<unknown>);
  const paying = Boolean(request.headers.get('Payment-Signature'));
  let input: unknown;
  try {
    input = request.body ? await readBoundedJson(request.clone()) : undefined;
  } catch (error) {
    // readBoundedJson ends in JSON.parse, so an empty body surfaces as a SyntaxError;
    // tell it apart from malformed JSON by checking for any non-whitespace byte.
    const empty = error instanceof SyntaxError && !(await request.clone().text().catch(() => 'x')).trim();
    if (!empty) return paidJson({ ok: false, error: error instanceof Error ? error.message : 'invalid request body' }, 400);
  }
  if (input === undefined) {
    // A bodyless probe gets the price, so crawlers and catalogs can see the terms.
    if (paying) return paidJson({ ok: false, error: 'send the question body with the payment' }, 400);
    if (!env.AUTH_DB) return paidJson({ ok: false, error: 'The split ledger is unavailable; no payment was submitted.' }, 503);
    return (await withX402(request, env, { ...copy, expectedPublicKey: options.expectedPublicKey })).response;
  }
  const query = spec.parse(input);
  if (typeof query === 'string') return paidJson({ ok: false, error: query }, 400);
  const conditional = spec.conditionalOffer?.matches(input);
  if (conditional && !paying) {
    const refusal = checkConditionalOffer(spec, input, env, etherJson);
    if (refusal) return refusal;
  }
  if (!env.AUTH_DB) return paidJson({ ok: false, error: 'The split ledger is unavailable; no payment was submitted.' }, 503);

  let credential: { internalKey: string; headerHash: string } | undefined;
  if (conditional && paying) {
    const header = request.headers.get('Payment-Signature')!;
    const permit = x402AuthorizationSummary(header);
    const signature = permit && decodeBase64Json(header)?.payload?.signature;
    if (!permit || typeof signature !== 'string' || !/^0x(?:[a-f\d]{2})+$/i.test(signature)) {
      return paidJson({ ok: false, code: 'invalid_watch_authorization', transactionSent: false }, 400);
    }
    const headerHash = await sha256Hex(header);
    const suppliedKey = request.headers.get('Idempotency-Key');
    if (suppliedKey !== null && suppliedKey !== headerHash) {
      return paidJson({ ok: false, code: 'watch_payment_key_mismatch', transactionSent: false }, 409);
    }
    // Scope the private storage key to the credential, never a caller-chosen key or a public nonce.
    // Re-encoding the same signature finds the same row; the stored header hash then rejects it.
    const proof = canonicalJson([permit.network, permit.owner, permit.nonce, signature.toLowerCase()]);
    credential = { internalKey: '~watch:' + await sha256Hex(proof), headerHash };
  }
  const table = conditional ? 'paddle_watch_intents' : 'paid_action_intents';
  let begun;
  try {
    if (credential && !spec.conditionalOffer!.enabled(env)) {
      const prior = await env.AUTH_DB.prepare(`SELECT id FROM paddle_watch_intents WHERE action = ? AND idempotency_key = ?`)
        .bind(spec.action, credential.internalKey).first();
      if (!prior) {
        const refusal = checkConditionalOffer(spec, input, env, etherJson);
        if (refusal && refusal.status !== 200) return refusal;
      }
    }
    begun = await beginPaidIntent(request, env.AUTH_DB, spec.action, { ...(query as object) }, table, credential);
  } catch (error) {
    if (!conditional) throw error;
    return paidJson({ ok: false, code: 'watch_ledger_unavailable', transactionSent: false }, 503);
  }
  if (begun.kind === 'response') return begun.response;
  const intentId = begun.kind === 'quote' ? null : begun.intent.id;
  if (begun.kind === 'settle' && conditional) {
    const refusal = checkConditionalOffer(spec, input, env, etherJson);
    if (refusal?.status === 200) {
      // Compete with acquirePaidSettlement on the same row. An acknowledged free answer is final.
      const saved = await env.AUTH_DB.prepare(`
        UPDATE paddle_watch_intents SET status = 'succeeded', result_json = ?, updated_at = ?
        WHERE id = ? AND status IN ('created', 'settlement_failed') RETURNING id
      `).bind(await refusal.clone().text(), new Date().toISOString(), begun.intent.id).first<{ id: string }>().catch(() => undefined);
      if (saved === undefined) return paidJson({ ok: false, code: 'watch_ledger_unavailable', transactionSent: false }, 503);
      if (!saved) return paidIntentJson(begun.intent.id, { ok: false, code: 'purchase_in_progress' }, 202);
    }
    if (refusal) return refusal;
  }

  // Answer first: if the sources are down, refuse before any payment is submitted.
  let answer: Record<string, unknown> | null = begun.kind === 'resume' ? begun.settlement.oracleAnswer ?? null : null;
  if (begun.kind === 'settle') {
    try { answer = await computeAnswer(spec, query, env); }
    catch (error) { return unavailable(error, etherJson); }
  }

  let acquiredSettlement = false;
  let gate;
  if (begun.kind === 'resume') {
    gate = { settled: true as const, response: new Response(null, { headers: PAID_ACTION_HEADERS }), ...begun.settlement };
  } else {
    gate = await withX402(request, env, {
      ...copy,
      expectedPublicKey: options.expectedPublicKey,
      requestHash: begun.kind === 'quote' ? null : begun.intent.request_hash,
      resourceId: intentId,
      agentId: begun.kind === 'quote' ? null : begun.intent.agent_id,
      ...(intentId ? {
        beforeSettlement: async () => {
          acquiredSettlement = await acquirePaidSettlement(env.AUTH_DB!, intentId, table);
          if (!acquiredSettlement) {
            throw new X402PreSettlementError(202, { ok: false, error: 'action-already-in-progress' });
          }
        },
      } : {}),
    });
    if (!gate.settled) {
      if (!intentId) return gate.response;
      if (gate.response.status === 202 || (conditional && !acquiredSettlement)) return attachPaidIntent(gate.response, intentId);
      await updatePaidIntent(env.AUTH_DB, intentId,
        settlementWasAmbiguous(gate.response) ? 'settlement_ambiguous' : 'settlement_failed',
        { error: `settlement-response-${gate.response.status}` }, table);
      return attachPaidIntent(gate.response, intentId);
    }
    if (intentId) {
      await updatePaidIntent(env.AUTH_DB, intentId, 'settled', {
        txHash: x402TransactionHash(gate.receipt),
        agentId: begun.kind === 'quote' ? null : begun.intent.agent_id,
        settlement: { receipt: gate.receipt, receiptHash: gate.receiptHash, payer: gate.payer, split: gate.split,
          ...(answer && conditional ? { oracleAnswer: answer } : {}),
        },
      }, table);
    }
  }

  if (!intentId) return gate.response;
  await updatePaidIntent(env.AUTH_DB, intentId, 'acting', {}, table);
  // Older settled intents may lack a saved answer.
  if (!answer) {
    try { answer = await computeAnswer(spec, query, env); }
    catch (error) {
      await updatePaidIntent(env.AUTH_DB, intentId, 'action_failed', { error: 'answer-unavailable-after-settlement' }, table);
      return unavailable(error, (b, s, e) => paidIntentJson(intentId, b, s, new Headers(e)));
    }
  }
  const actionResult = { ok: true, action: spec.action, oracle: spec.id, actionId: intentId, rail: 'etherlink', result: answer };
  gate.receipt = await finalizeX402Receipt(env, gate.receipt,
    { ok: true, action: spec.action, actionId: intentId, answerHash: await sha256Hex(canonicalJson(answer)) },
    intentId, options.expectedPublicKey);
  const result = { ...actionResult, receipt: gate.receipt, split: gate.split };
  await updatePaidIntent(env.AUTH_DB, intentId, 'succeeded', {
    settlement: { receipt: gate.receipt, receiptHash: gate.receiptHash, payer: gate.payer, split: gate.split },
    result,
  }, table);
  return paidIntentJson(intentId, result, 200, gate.response.headers);
}

/** GET on the Etherlink path: `?preview=1` is the free preview, anything else is the 402 quote. */
export async function handleEtherlinkGet<Q>(spec: OracleSpec<Q>, request: Request, env: OracleEnv, options: OracleOptions = {}): Promise<Response> {
  const url = new URL(request.url);
  if (url.searchParams.get('preview') !== '1' || !spec.preview) {
    const input = spec.fromParams(url.searchParams);
    if (spec.conditionalOffer?.matches(input) && request.headers.has('Payment-Signature')) {
      return etherJson({ ok: false, code: 'post_required', error: 'Submit a paid question with POST.', transactionSent: false }, 405, { Allow: 'POST' });
    }
    const refusal = checkConditionalOffer(spec, input, env, etherJson);
    if (refusal) return refusal;
    if (!env.AUTH_DB) return paidJson({ ok: false, error: 'The split ledger is unavailable; no payment was submitted.' }, 503);
    return (await withX402(request, env, { ...gateCopy(spec as OracleSpec<unknown>), expectedPublicKey: options.expectedPublicKey })).response;
  }
  url.searchParams.delete('preview');
  const query = spec.parse(spec.fromParams(url.searchParams));
  if (typeof query === 'string') return paidJson({ ok: false, error: query }, 400);
  try {
    const preview = await spec.preview(query, env);
    const watchPreview = spec.conditionalOffer?.matches(spec.fromParams(url.searchParams));
    return paidJson({
      ok: true, preview: true,
      note: `Free preview only. Pay 0.01 USDC at ${etherlinkEndpoint(spec as OracleSpec<unknown>)} (Etherlink) or ${baseEndpoint(spec as OracleSpec<unknown>)} (Base) for the full answer.`,
      ...preview,
      ...(watchPreview ? { salesEnabled: spec.conditionalOffer!.enabled(env) } : {}),
      ...(watchPreview && preview.matched && !spec.conditionalOffer!.enabled(env) ? { note: 'Published changes are available to preview. Paid Watch sales are paused.' } : {}),
    });
  } catch (error) {
    return unavailable(error, etherJson);
  }
}

// ─────────────────────────── Base rail ───────────────────────────

interface Row { status: string; request_hash: string; result_json: string | null; tx_hash: string | null; updated_at: string }

export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function baseRouteConfig(spec: OracleSpec<unknown>) {
  return {
    route: baseRoute(spec),
    config: {
      description: spec.description,
      mimeType: 'application/json',
      serviceName: `PointCast ${spec.name}`,
      tags: spec.tags,
      extensions: declareDiscoveryExtension({ input: spec.discovery.input, inputSchema: spec.discovery.inputSchema, output: spec.discovery.output }),
      unpaidResponseBody: () => ({
        contentType: 'application/json',
        body: {
          ok: false, code: 'payment_required', oracle: spec.id, price: '$0.01', network: BASE_NETWORK, asset: 'USDC', room: spec.room,
          note: 'Send the same GET with a Payment-Signature. Resending it after a lost response returns the stored answer without a second charge.',
        },
      }),
    },
  };
}

export async function handleBaseOracle<Q>(spec: OracleSpec<Q>, request: Request, env: OracleEnv, options: OracleOptions = {}): Promise<Response> {
  const s = spec as OracleSpec<unknown>;
  const intentAction = `${spec.action}-base`;
  const url = new URL(request.url);
  const input = spec.fromParams(url.searchParams);
  const context = baseRequestContext(request);
  const conditional = spec.conditionalOffer?.matches(input);
  const table = conditional ? 'paddle_watch_intents' : 'paid_action_intents';
  if (conditional && !context.paymentHeader) {
    const refusal = checkConditionalOffer(spec, input, env, baseJson);
    if (refusal) return refusal;
  }
  const cfg = baseRailConfig(env);
  const closedRail = (state: string) => baseJson({
      ok: false, code: 'base_rail_not_configured', state, transactionSent: false,
      etherlink: `POST ${etherlinkEndpoint(s)} answers the same questions on Etherlink today.`,
    }, 503);
  if (!cfg.ready && !conditional) return closedRail(cfg.state);
  if (!env.AUTH_DB) return baseJson({ ok: false, code: 'ledger_unavailable', transactionSent: false }, 503);
  const db = env.AUTH_DB;
  const identity = eip3009Identity(context.paymentHeader);
  const key = identity ? `${identity.from.toLowerCase()}:${identity.nonce.toLowerCase()}` : null;
  const checkUsed = options.authorizationUsed ?? authorizationUsed;

  const readRow = () => db.prepare(`SELECT status, request_hash, result_json, tx_hash, updated_at FROM ${table} WHERE action = ? AND idempotency_key = ?`)
    .bind(intentAction, key).first<Row>();
  const setRow = (status: string, fields: { result?: unknown; tx?: string | null; error?: string | null } = {}, onlyFrom?: string[]) => {
    const guard = onlyFrom?.length ? ` AND status IN (${onlyFrom.map(() => '?').join(', ')})` : '';
    return db.prepare(`
      UPDATE ${table}
      SET status = ?, result_json = COALESCE(?, result_json), tx_hash = COALESCE(?, tx_hash), error = ?, updated_at = ?
      WHERE action = ? AND idempotency_key = ?${guard}
    `).bind(status, fields.result === undefined ? null : JSON.stringify(fields.result), fields.tx ?? null, fields.error ?? null,
      new Date().toISOString(), intentAction, key, ...(onlyFrom ?? [])).run();
  };
  const stored = (row: Row) => baseJson({ ...JSON.parse(row.result_json ?? '{}'), replay: true }, 200);

  // A resent payment: hand back what it already bought. The payer and nonce are public
  // on Base once settled, so the resend must carry the byte-identical payment header.
  // Bind a conditional purchase to the exact model and window as well as its payment header.
  const replayBinding = conditional ? canonicalJson(input) + '\n' : '';
  const headerHash = context.paymentHeader ? await sha256Hex(replayBinding + context.paymentHeader) : null;
  if (key) {
    let found: Row | null;
    try { found = await readRow(); }
    catch (error) {
      if (!conditional) throw error;
      return baseJson({ ok: false, code: 'watch_ledger_unavailable', transactionSent: false }, 503);
    }
    const row = found && found.request_hash === headerHash ? found : null;
    if (found && !row) return baseJson({ ok: false, code: 'authorization_already_bound', transactionSent: false }, 409);
    if (row?.status === 'succeeded') return stored(row);
    if (row?.status === 'settling') {
      if (conditional) return baseJson({ ok: false, code: 'settlement_pending', reason: 'transfer_confirmation_required' }, 202);
      const used = await checkUsed(identity!.from, identity!.nonce);
      if (used === true) {
        await setRow('succeeded', {}, ['settling']);
        return stored(row);
      }
      if (used === null || Date.now() - Date.parse(row.updated_at) < 60_000) {
        return baseJson({ ok: false, code: 'settlement_pending', retry: 'Resend the same request in a minute; you will not be charged twice.' }, 202);
      }
      await setRow('settlement_failed', { error: 'authorization-unused-after-timeout' }, ['settling']);
    }
  }

  const refusal = context.paymentHeader ? checkConditionalOffer(spec, input, env, baseJson) : null;
  const free = refusal?.status === 200;
  if (refusal && !free) return refusal;
  if (!cfg.ready) return closedRail(cfg.state);

  let server;
  let payment;
  try {
    server = await baseServer(cfg, baseRouteConfig(s), options.facilitator);
    payment = await server.processHTTPRequest(context);
  } catch {
    return baseJson({ ok: false, code: 'facilitator_unavailable', transactionSent: false }, 502);
  }
  if (payment.type === 'payment-error') return protocolResponse(payment.response);
  if (payment.type !== 'payment-verified') return baseJson({ ok: false, code: 'payment_gate_misconfigured', transactionSent: false }, 503);

  const cancel = async (status: number) => {
    try { await payment.cancellationDispatcher.cancel({ reason: 'handler_failed', responseStatus: status }); } catch { /* unsettled either way */ }
  };
  let resourceOk = false;
  try {
    const resource = new URL(String(payment.paymentPayload.resource?.url));
    resourceOk = resource.pathname === url.pathname;
    if (conditional || spec.conditionalOffer?.matches(spec.fromParams(resource.searchParams))) {
      resource.searchParams.sort();
      url.searchParams.sort();
      resourceOk = resource.href === url.href;
    }
  } catch { /* fail closed */ }
  if (!key || !resourceOk || !termsOk(cfg, payment.paymentRequirements, identity)) {
    await cancel(400);
    return baseJson({ ok: false, code: 'payment_terms_or_resource_mismatch', transactionSent: false }, 400);
  }
  const query = spec.parse(input);
  if (typeof query === 'string') {
    await cancel(400);
    return baseJson({ ok: false, code: 'invalid_question', error: query, transactionSent: false }, 400);
  }
  let result: Record<string, unknown>;
  if (free) {
    // Verify the credential and its resource before reserving a public payer/nonce for a free outcome.
    await cancel(200);
    result = await refusal!.json() as Record<string, unknown>;
  } else {
    try {
      result = { ok: true, action: spec.action, oracle: spec.id, rail: 'base', result: await computeAnswer(spec, query, env) };
    } catch (error) {
      await cancel(503);
      return unavailable(error, baseJson);
    }
  }
  const now = new Date().toISOString();
  try {
    await db.prepare(`
      INSERT INTO ${table}
        (id, action, idempotency_key, request_hash, request_json, status, capacity_key,
         settlement_json, result_json, tx_hash, agent_id, error, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, 'created', NULL, NULL, ?, NULL, NULL, NULL, ?, ?)
      ON CONFLICT(action, idempotency_key) DO NOTHING
    `).bind(`${conditional ? 'pwi' : 'pai'}_${crypto.randomUUID().replaceAll('-', '')}`, intentAction, key, headerHash, JSON.stringify(query), JSON.stringify(result), now, now).run();
    const won = await db.prepare(`
      UPDATE ${table} SET status = '${free ? 'succeeded' : 'settling'}', result_json = ?, error = NULL, updated_at = ?
      WHERE action = ? AND idempotency_key = ? AND request_hash = ? AND status IN ('created', 'settlement_failed')
      RETURNING id
    `).bind(JSON.stringify(result), now, intentAction, key, headerHash).first<{ id: string }>();
    if (!won) {
      if (!free) await cancel(409);
      const winner = await readRow();
      if (winner?.request_hash !== headerHash) return baseJson({ ok: false, code: 'authorization_already_bound', transactionSent: false }, 409);
      if (winner?.status === 'succeeded') return stored(winner);
      return baseJson({ ok: false, code: 'settlement_pending', retry: 'This payment is already being settled. Resend the same request in a minute.' }, 202);
    }
  } catch {
    if (!free) await cancel(503);
    return baseJson({ ok: false, code: 'ledger_unavailable', transactionSent: false }, 503);
  }
  if (free) return baseJson(result);

  let settled;
  try {
    settled = await server.processSettlement(
      payment.paymentPayload, payment.paymentRequirements, payment.declaredExtensions,
      { request: context, responseBody: new TextEncoder().encode(JSON.stringify(result)) as never, responseHeaders: { 'content-type': 'application/json' } },
      undefined, payment.beforeHandlerSettlement,
    );
  } catch {
    // A timeout is not proof of non-payment. The row stays 'settling'; a resend checks the chain.
    return baseJson({ ok: false, code: 'settlement_pending', retry: 'Resend the same request in a minute; you will not be charged twice.' }, 202);
  }
  let tx = /^0x[0-9a-fA-F]{64}$/.test(settled.transaction ?? '') ? settled.transaction! : null;
  if (!settled.success) {
    // The SDK reports timeouts and real rejections the same way, so ask the chain.
    // If the authorization was used, the payer paid: answer. Otherwise keep the row
    // 'settling' so a resend re-checks the chain before anything settles again.
    if (conditional) return baseJson({ ok: false, code: 'settlement_pending', reason: 'transfer_confirmation_required' }, 202);
    const used = await checkUsed(identity!.from, identity!.nonce);
    if (used !== true) {
      await db.prepare(`UPDATE ${table} SET error = ?, updated_at = ? WHERE action = ? AND idempotency_key = ? AND status = 'settling'`)
        .bind(String(settled.errorReason).slice(0, 200), new Date().toISOString(), intentAction, key).run().catch(() => undefined);
      return protocolResponse(settled.response);
    }
    tx = null;
  }

  const final = { ...result, payment: { network: BASE_NETWORK, transaction: tx, payer: settled.payer || identity!.from, amount: '0.01 USDC' } };
  if (conditional) {
    if (!tx) return baseJson({ ok: false, code: 'settlement_pending', reason: 'transfer_confirmation_required' }, 202);
    const receiptHash = await sha256Hex('base:' + tx.toLowerCase());
    try {
      // Commit delivery and the contributor's split together, using the ledger's 64-hex identity.
      const [delivery] = await db.batch([
        db.prepare(`UPDATE paddle_watch_intents SET status = 'succeeded', result_json = ?, tx_hash = ?, updated_at = ?
          WHERE action = ? AND idempotency_key = ? AND request_hash = ? AND status = 'settling'`)
          .bind(JSON.stringify(final), tx, new Date().toISOString(), intentAction, key, headerHash),
        db.prepare(`INSERT INTO splits (receipt_hash, action, amount_units, house_units, network_units, maker, maker_address, settled_at)
          SELECT ?, ?, ?, ?, ?, ?, ?, ? FROM paddle_watch_intents
          WHERE action = ? AND idempotency_key = ? AND request_hash = ? AND status = 'succeeded' AND tx_hash = ?
          ON CONFLICT(receipt_hash) DO NOTHING`)
          .bind(receiptHash, spec.action, 10000, 5000, 5000, spec.contributor.name, spec.contributor.address ?? null,
            new Date().toISOString(), intentAction, key, headerHash, tx),
      ]);
      if (delivery.meta.changes !== 1) {
        const prior = await readRow();
        if (prior?.status === 'succeeded' && prior.request_hash === headerHash && prior.tx_hash === tx) return stored(prior);
        return baseJson({ ok: false, code: 'settlement_pending', transaction: tx, reason: 'delivery_conflict' }, 202);
      }
    } catch {
      return baseJson({ ok: false, code: 'settlement_pending', transaction: tx, reason: 'delivery_ledger_unavailable' }, 202);
    }
    return baseJson(final, 200, settled.headers);
  }
  await setRow('succeeded', { result: final, tx }, ['settling']).catch(() => undefined);
  // The split ledger (and data-dividend record): tx hash is the unique key, or payer + nonce
  // when the chain confirmed the payment but the facilitator lost the hash.
  const amount = 10_000;
  await db.prepare(`
    INSERT INTO splits (receipt_hash, action, amount_units, house_units, network_units, maker, maker_address, settled_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(receipt_hash) DO NOTHING
  `).bind(tx ? `base:${tx.toLowerCase()}` : `base:${key}`, spec.action, amount, amount / 2, amount / 2,
    spec.contributor.name, spec.contributor.address ?? null, new Date().toISOString()).run().catch(() => undefined);
  return baseJson(final, 200, settled.success ? settled.headers : {});
}

export { BASE_HEADERS, PAID_ACTION_HEADERS };
