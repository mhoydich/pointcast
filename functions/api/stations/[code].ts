// GET /api/stations/:code — check station code status / metadata.
// PUT /api/stations/:code — publish a signed personal station (create or extend).
//
// Authority comes strictly from the station's Ed25519 private key:
//   1. The station packet itself must verify completely (canonical compact JSON,
//      every owner signature, every sequencer seal, tx_root, and exact v3 state_root).
//   2. A fresh Ed25519 publish proof over origin + code + tip_hash + height + timestamp
//      proves live control of the station key (prevents third-party replay of someone
//      else's downloaded .station.json file).
//   3. Extensions must match owner + genesis and strictly extend the stored tip
//      (atomic compare-and-swap in D1). Re-sending the exact current tip is idempotent.
import { readSessionFromRequest, type AuthEnv } from '../auth/session.ts';
import {
  MAX_PACKET, SITE_ORIGIN, StationError, isReservedCode, normalizeCode,
  verifyPublishProof, verifyStationPacket,
} from '../../_lib/station-protocol.mjs';
import { getStationRow, publishVerifiedStation, summarizeRow } from '../../_lib/stations-store.mjs';
import { MH } from '../../../public/sparrow-stations/pins.js';

type StationApiEnv = AuthEnv;

const MAX_BODY_BYTES = MAX_PACKET + 8192;

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...headers,
    },
  });
}

async function readBoundedText(request: Request, limit: number): Promise<string> {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > limit) {
        throw new StationError('body-too-large', 'Request exceeds the 384 KiB station limit.', 413);
      }
      chunks.push(value);
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  const combined = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return new TextDecoder('utf-8', { fatal: true, ignoreBOM: false }).decode(combined);
  } catch {
    throw new StationError('bad-utf8', 'Request body must be valid UTF-8.', 400);
  }
}

export const onRequest: PagesFunction<StationApiEnv> = async ({ request, env, params }) => {
  const url = new URL(request.url);
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': url.origin,
        'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  const code = normalizeCode(String((params as { code?: string }).code ?? ''));
  if (!code) {
    return json({ ok: false, error: 'bad-code', message: 'Use 1–16 A–Z letters or digits for a station code.' }, 400);
  }

  if (request.method === 'GET' || request.method === 'HEAD') {
    if (code === 'MH') {
      return json({
        ok: true,
        code: 'MH',
        exists: true,
        reserved: true,
        available: false,
        canonical: '/mh/',
        owner: MH.owner,
        genesis: MH.genesis,
      }, 200, { 'Access-Control-Allow-Origin': '*' });
    }
    if (isReservedCode(code)) {
      return json({
        ok: true,
        code,
        exists: false,
        reserved: true,
        available: false,
        message: `${code} is reserved on PointCast.`,
      }, 200, { 'Access-Control-Allow-Origin': '*' });
    }
    if (!env.AUTH_DB) {
      return json({ ok: false, error: 'storage-unavailable', message: 'Station storage is unavailable.' }, 503);
    }
    try {
      const row = await getStationRow(env.AUTH_DB, code);
      if (!row) {
        return json({ ok: true, code, exists: false, reserved: false, available: true }, 200, {
          'Access-Control-Allow-Origin': '*',
        });
      }
      return json({
        ok: true,
        code,
        exists: true,
        reserved: false,
        available: false,
        station: summarizeRow(row),
      }, 200, { 'Access-Control-Allow-Origin': '*' });
    } catch {
      return json({ ok: false, error: 'storage-unavailable', message: 'Could not check this station right now.' }, 503);
    }
  }

  if (request.method !== 'PUT') {
    return json({ ok: false, error: 'method-not-allowed' }, 405, { Allow: 'GET, HEAD, PUT, OPTIONS' });
  }

  // Allow same-origin browser calls (pointcast.xyz/magpie/station/) and originless CLI/native clients;
  // block third-party web pages from probing or posting via browsers.
  const originHeader = request.headers.get('Origin');
  if (originHeader && originHeader !== url.origin) {
    return json({ ok: false, error: 'forbidden-origin', message: 'Cross-origin browser publishing is not allowed.' }, 403);
  }
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  if (fetchSite && fetchSite !== 'same-origin' && fetchSite !== 'none') {
    return json({ ok: false, error: 'forbidden-site', message: 'Cross-site browser publishing is not allowed.' }, 403);
  }

  if (!env.AUTH_DB) {
    return json({ ok: false, error: 'storage-unavailable', message: 'Station storage is unavailable.' }, 503);
  }

  try {
    const rawBody = await readBoundedText(request, MAX_BODY_BYTES);
    let body: { packet?: unknown; proof?: { timestamp?: unknown; signature?: unknown } };
    try {
      body = JSON.parse(rawBody);
    } catch {
      throw new StationError('bad-json', 'Publish body must be valid JSON.');
    }
    if (!body || typeof body !== 'object' || Array.isArray(body) || typeof body.packet !== 'string') {
      throw new StationError('missing-packet', 'Provide the exact compact station JSON string in "packet".');
    }

    const verified = await verifyStationPacket(body.packet);
    if (verified.code !== code) {
      throw new StationError('code-mismatch', `Station packet code (${verified.code}) does not match URL (${code}).`);
    }
    if (isReservedCode(code)) {
      throw new StationError('reserved-code', `Station code ${code} is reserved on PointCast.`, 409);
    }

    const proof = body.proof;
    if (!proof || typeof proof !== 'object' || Array.isArray(proof)) {
      throw new StationError('missing-proof', 'Provide a live station key signature in "proof".', 401);
    }
    await verifyPublishProof({
      pubkey: verified.pubkey,
      origin: url.origin,
      code: verified.code,
      tip_hash: verified.tip_hash,
      height: verified.height,
      timestamp: proof.timestamp as number,
      signature: proof.signature as string,
    });

    // Attach PointCast account ownership metadata only on same-origin authenticated requests.
    let userId: string | null = null;
    if (!originHeader || originHeader === url.origin) {
      const session = await readSessionFromRequest(request, env).catch(() => null);
      userId = session?.user.userId ?? null;
    }

    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    const result = await publishVerifiedStation(env.AUTH_DB, verified, { ip, userId });
    const publicOrigin = url.origin || SITE_ORIGIN;
    const basePath = `/s/${code}/`;
    return json({
      ok: true,
      change: result.change,
      station: result.station,
      url: `${publicOrigin}${basePath}`,
      post_url: `${publicOrigin}${basePath}#post-${verified.pinned_post}`,
      signed_file: `${publicOrigin}${basePath}station.json`,
      latest_url: `${publicOrigin}${basePath}latest.json`,
      feed_url: `${publicOrigin}${basePath}feed.xml`,
    }, result.change === 'created' ? 201 : 200);
  } catch (err) {
    if (err instanceof StationError) {
      return json({ ok: false, error: err.code, message: err.message }, err.status);
    }
    return json({ ok: false, error: 'publish-failed', message: 'Could not publish this station right now.' }, 503);
  }
};
