/**
 * /api/wellspring-live — Gemini 3.8 Live ephemeral token + conversational chat bridge.
 *
 * When GEMINI_API_KEY is configured in Cloudflare Pages secrets:
 * - POST { action: 'token', voiceName?, systemInstruction? }
 *   mints a short-lived single-use ephemeral token so browsers connect directly
 *   to wss://generativelanguage.googleapis.com/...BidiGenerateContentConstrained
 *   without ever exposing GEMINI_API_KEY to clients.
 * - POST { action: 'chat', prompt }
 *   runs a fast Gemini 3.8 Flash multi-agent conversational turn.
 *
 * When GEMINI_API_KEY is not set on the server, GET returns serverKeyConfigured: false
 * so the Wellspring UI cleanly supports BYO Google AI Studio keys stored only in browser localStorage.
 */

type LiveEnv = {
  GEMINI_API_KEY?: string;
};

const LIVE_MODEL = 'gemini-3.8-live';
const TEXT_MODEL = 'gemini-3.8-flash';

const HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: HEADERS });
}

export async function handleWellspringLiveRequest(request: Request, env: LiveEnv): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: HEADERS });
  }

  const apiKey = env.GEMINI_API_KEY?.trim() || '';

  if (request.method === 'GET') {
    return json({
      ok: true,
      serverKeyConfigured: Boolean(apiKey),
      liveModel: LIVE_MODEL,
      textModel: TEXT_MODEL,
      ephemeralSupported: Boolean(apiKey),
    });
  }

  if (request.method !== 'POST') {
    return json({ ok: false, error: 'method_not_allowed' }, 405);
  }

  if (!apiKey) {
    return json({
      ok: false,
      error: 'server_key_not_configured',
      hint: 'Set GEMINI_API_KEY in Cloudflare Pages secrets, or enter your own Google AI Studio key in browser settings.',
    }, 503);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const action = String(body.action || '');

  if (action === 'token') {
    const expireTime = new Date(Date.now() + 20 * 60 * 1000).toISOString();
    const newSessionExpireTime = new Date(Date.now() + 2 * 60 * 1000).toISOString();
    const tokenRes = await fetch(
      `https://generativelanguage.googleapis.com/v1alpha/auth_tokens?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uses: 1,
          expireTime,
          newSessionExpireTime,
          bidiGenerateContentSetup: {
            model: `models/${LIVE_MODEL}`,
          },
        }),
      }
    );
    const data = (await tokenRes.json().catch(() => ({}))) as Record<string, unknown>;
    if (!tokenRes.ok || typeof data.name !== 'string') {
      return json({ ok: false, error: 'token_mint_failed', status: tokenRes.status, detail: data }, 502);
    }
    return json({ ok: true, token: data.name, model: LIVE_MODEL, expireTime });
  }

  if (action === 'chat') {
    const prompt = String(body.prompt || '').trim().slice(0, 3500);
    if (!prompt) return json({ ok: false, error: 'empty_prompt' }, 400);

    const genRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${TEXT_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.9, maxOutputTokens: 320 },
        }),
      }
    );
    const data = (await genRes.json().catch(() => ({}))) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!genRes.ok || !text) {
      return json({ ok: false, error: 'chat_failed', status: genRes.status }, 502);
    }
    try {
      const parsed = JSON.parse(text) as { replies?: unknown[] };
      return json({ ok: true, replies: Array.isArray(parsed?.replies) ? parsed.replies : [] });
    } catch {
      return json({ ok: false, error: 'invalid_model_json' }, 502);
    }
  }

  return json({ ok: false, error: 'unknown_action' }, 400);
}

export const onRequest: PagesFunction<LiveEnv> = async (ctx) => {
  return handleWellspringLiveRequest(ctx.request, ctx.env);
};
