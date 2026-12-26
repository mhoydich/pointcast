/**
 * /api/froggos-duplex-token — Mints a single-use, short-lived Gemini Live v1beta
 * ephemeral token (POST https://generativelanguage.googleapis.com/v1beta/auth_tokens)
 * so /froggos/plop/ can stream full-duplex audio & visual frames directly to
 * gemini-live-duplex-1 or gemini-4-live without exposing GEMINI_API_KEY in the browser.
 *
 * Configure GEMINI_API_KEY in Cloudflare Pages -> pointcast -> Settings -> Variables & Secrets.
 */

type KV = {
  get(key: string, type?: 'text' | 'json'): Promise<any>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
};

export type DuplexEnv = {
  GEMINI_API_KEY?: string;
  PC_RATES_KV?: KV;
};

const ALLOWED_MODELS = new Set(['gemini-live-duplex-1', 'gemini-4-live']);
const MAX_PER_HOUR = 24;

const baseHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get('Origin') || '';
  const allowed =
    !origin ||
    /^https:\/\/(www\.)?pointcast\.xyz$/i.test(origin) ||
    /^https:\/\/[a-z0-9-]+\.pointcast\.pages\.dev$/i.test(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
  return {
    ...baseHeaders,
    'Access-Control-Allow-Origin': allowed ? (origin || 'https://pointcast.xyz') : 'https://pointcast.xyz',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function json(request: Request, body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders(request) });
}

async function hashIp(ip: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`froggo-duplex:${ip}`));
  return Array.from(new Uint8Array(buf).slice(0, 8), (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function onRequestOptions({ request }: { request: Request }) {
  return new Response(null, { status: 204, headers: corsHeaders(request) });
}

export async function onRequestGet({ request, env }: { request: Request; env: DuplexEnv }) {
  return json(request, {
    ok: true,
    hasServerKey: Boolean(env.GEMINI_API_KEY),
    models: ['gemini-live-duplex-1', 'gemini-4-live'],
  });
}

export async function onRequestPost({ request, env }: { request: Request; env: DuplexEnv }) {
  const origin = request.headers.get('Origin') || '';
  if (
    origin &&
    !/^https:\/\/(www\.)?pointcast\.xyz$/i.test(origin) &&
    !/^https:\/\/[a-z0-9-]+\.pointcast\.pages\.dev$/i.test(origin) &&
    !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)
  ) {
    return json(request, { ok: false, error: 'Origin not allowed' }, 403);
  }

  const apiKey = env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return json(
      request,
      {
        ok: false,
        hasServerKey: false,
        error:
          'GEMINI_API_KEY is not set on PointCast yet. Paste a Gemini API key from Google AI Studio or add GEMINI_API_KEY to Cloudflare Pages secrets.',
      },
      503
    );
  }

  // Soft per-IP hourly rate limit when PC_RATES_KV is bound
  if (env.PC_RATES_KV) {
    try {
      const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
      const bucket = Math.floor(Date.now() / 3_600_000);
      const key = `froggo-duplex:rl:${await hashIp(ip)}:${bucket}`;
      const count = Number((await env.PC_RATES_KV.get(key, 'text')) || '0');
      if (count >= MAX_PER_HOUR) {
        return json(request, { ok: false, error: 'Rate limit reached — please wait a bit before starting another live session.' }, 429);
      }
      await env.PC_RATES_KV.put(key, String(count + 1), { expirationTtl: 3900 });
    } catch {
      // Fail open if KV unavailable
    }
  }

  let requestedModel = 'gemini-live-duplex-1';
  try {
    const body = (await request.json()) as { model?: unknown };
    if (typeof body?.model === 'string' && ALLOWED_MODELS.has(body.model.trim())) {
      requestedModel = body.model.trim();
    }
  } catch {
    // Use default model
  }

  const expireTime = new Date(Date.now() + 20 * 60 * 1000).toISOString();
  const newSessionExpireTime = new Date(Date.now() + 2 * 60 * 1000).toISOString();

  try {
    const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/auth_tokens', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        uses: 1,
        expireTime,
        newSessionExpireTime,
      }),
    });

    const data = (await upstream.json()) as { name?: string; error?: { message?: string } };
    if (!upstream.ok || !data?.name) {
      return json(
        request,
        {
          ok: false,
          error: data?.error?.message || `Gemini auth_tokens returned HTTP ${upstream.status}`,
        },
        upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502
      );
    }

    return json(request, {
      ok: true,
      token: data.name,
      model: requestedModel,
      expireTime,
    });
  } catch (err: any) {
    return json(request, { ok: false, error: String(err?.message || err) }, 502);
  }
}
