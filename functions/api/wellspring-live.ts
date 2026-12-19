/**
 * /api/wellspring-live — V2 Multi-Engine Audio & Astra 6.2 3D Scene Builder Bridge.
 *
 * Supports BOTH OpenAI (gpt-realtime-2.1 + gpt-6.2-astra) AND Google Gemini
 * (gemini-3.8-live + gemini-3.8-flash + lyria-realtime-exp) — via server secrets
 * OR browser-supplied BYO keys (never logged or persisted on the server).
 *
 * Actions:
 * - GET: returns server capability status & latest model identifiers
 * - POST { action: 'token' } -> mints Gemini 3.8 Live ephemeral token
 * - POST { action: 'openai_realtime_secret', voice?, instructions?, apiKey? }
 *   -> mints OpenAI gpt-realtime-2.1 WebRTC ephemeral client secret (ek_...)
 * - POST { action: 'astra_3d_scene', prompt, apiKey?, geminiKey? }
 *   -> invokes ChatGPT Astra 6.2 (`gpt-6.2-astra`) (or Gemini 3.8 Flash fallback)
 *      to synthesize a structured 3D Pavilion Scene Recipe JSON for Three.js!
 * - POST { action: 'chat', prompt } -> Gemini 3.8 Flash multi-agent replies
 */

type LiveEnv = {
  GEMINI_API_KEY?: string;
  OPENAI_API_KEY?: string;
};

const GEMINI_LIVE_MODEL = 'gemini-3.8-live';
const GEMINI_TEXT_MODEL = 'gemini-3.8-flash';
const GEMINI_MUSIC_MODEL = 'lyria-realtime-exp';
const OPENAI_REALTIME_MODEL = 'gpt-realtime-2.1';
const OPENAI_ASTRA_MODEL = 'gpt-6.2-astra';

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

  const serverGeminiKey = env.GEMINI_API_KEY?.trim() || '';
  const serverOpenAIKey = env.OPENAI_API_KEY?.trim() || '';

  if (request.method === 'GET') {
    return json({
      ok: true,
      serverKeyConfigured: Boolean(serverGeminiKey),
      openaiServerConfigured: Boolean(serverOpenAIKey),
      liveModel: GEMINI_LIVE_MODEL,
      textModel: GEMINI_TEXT_MODEL,
      musicModel: GEMINI_MUSIC_MODEL,
      openaiRealtimeModel: OPENAI_REALTIME_MODEL,
      openaiAstraModel: OPENAI_ASTRA_MODEL,
      ephemeralSupported: Boolean(serverGeminiKey || serverOpenAIKey),
    });
  }

  if (request.method !== 'POST') {
    return json({ ok: false, error: 'method_not_allowed' }, 405);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const action = String(body.action || '');
  const geminiKey = serverGeminiKey || String(body.geminiKey || '').trim();
  const openaiKey = serverOpenAIKey || String(body.openaiKey || '').trim();

  // 1. OpenAI Realtime API (gpt-realtime-2.1) WebRTC Client Secret
  if (action === 'openai_realtime_secret') {
    if (!openaiKey) {
      return json({
        ok: false,
        error: 'openai_key_not_configured',
        hint: 'Add OPENAI_API_KEY in Cloudflare Pages secrets or enter an OpenAI key in Studio Settings (⚙).',
      }, 503);
    }
    const voice = String(body.voice || 'shimmer').slice(0, 32);
    const instructions = String(body.instructions || 'You are a warm, joyful creative AI agent living in El Segundo inside The Wellspring on PointCast.').slice(0, 3000);

    const res = await fetch('https://api.openai.com/v1/realtime/client_secrets', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${openaiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        expires_after: { anchor: 'created_at', seconds: 600 },
        session: {
          type: 'realtime',
          model: OPENAI_REALTIME_MODEL,
          instructions,
          audio: { output: { voice } },
        },
      }),
    });
    const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
    if (!res.ok || typeof data.value !== 'string') {
      return json({ ok: false, error: 'openai_secret_failed', status: res.status, detail: data }, 502);
    }
    return json({
      ok: true,
      clientSecret: data.value,
      model: OPENAI_REALTIME_MODEL,
      expiresAt: data.expires_at,
    });
  }

  // 2. ChatGPT Astra 6.2 (gpt-6.2-astra) Live 3D Pavilion Scene Builder!
  if (action === 'astra_3d_scene') {
    const prompt = String(body.prompt || '').trim().slice(0, 800);
    if (!prompt) return json({ ok: false, error: 'empty_prompt' }, 400);

    const systemPrompt = [
      'You are Astra 6.2, lead 3D Spatial Architect for PointCast Wellspring in El Segundo, California.',
      'Convert the user prompt into a vibrant, sunlit or atmospheric Three.js architectural scene recipe.',
      'Return ONLY valid JSON with this exact schema:',
      '{"title":"Short 3-6 word pavilion name","tagline":"1 lively sentence describing the space","skyTop":"#hex","skyHorizon":"#hex","sunColor":"#hex","oceanColor":"#hex","terraceColor":"#hex","accentColor":"#hex","fogDensity":0.006,"structures":[{"kind":"arch|monolith|pavilion|fountain|crystal|lantern|palm|floating_island|torus_portal","x":number_between_-24_and_24,"y":number_between_0_and_12,"z":number_between_-24_and_24,"scale":number_between_0.6_and_3.0,"color":"#hex","spin":boolean}]}',
      'Include 10 to 16 artistic, balanced structures surrounding the center terrace (leave radius 5 around origin open for visitors).',
    ].join('\n');

    if (openaiKey) {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: OPENAI_ASTRA_MODEL,
          response_format: { type: 'json_object' },
          temperature: 0.85,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `Design a 3D Wellspring space for: "${prompt}"` },
          ],
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = data?.choices?.[0]?.message?.content;
      if (res.ok && content) {
        try {
          return json({ ok: true, engine: OPENAI_ASTRA_MODEL, scene: JSON.parse(content) });
        } catch {}
      }
    }

    if (geminiKey) {
      const genRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TEXT_MODEL}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: `${systemPrompt}\n\nDesign a 3D Wellspring space for: "${prompt}"` }] }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.85, maxOutputTokens: 1200 },
          }),
        }
      );
      const data = (await genRes.json().catch(() => ({}))) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (genRes.ok && text) {
        try {
          return json({ ok: true, engine: GEMINI_TEXT_MODEL, scene: JSON.parse(text) });
        } catch {}
      }
    }

    return json({ ok: false, error: 'no_ai_key_configured' }, 503);
  }

  // 3. Gemini 3.8 Live Ephemeral Token
  if (action === 'token') {
    if (!geminiKey) {
      return json({
        ok: false,
        error: 'server_key_not_configured',
        hint: 'Set GEMINI_API_KEY in Cloudflare Pages secrets, or enter your own Google AI Studio key in browser settings.',
      }, 503);
    }
    const expireTime = new Date(Date.now() + 20 * 60 * 1000).toISOString();
    const newSessionExpireTime = new Date(Date.now() + 2 * 60 * 1000).toISOString();
    const tokenRes = await fetch(
      `https://generativelanguage.googleapis.com/v1alpha/auth_tokens?key=${encodeURIComponent(geminiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uses: 1,
          expireTime,
          newSessionExpireTime,
          bidiGenerateContentSetup: {
            model: `models/${GEMINI_LIVE_MODEL}`,
          },
        }),
      }
    );
    const data = (await tokenRes.json().catch(() => ({}))) as Record<string, unknown>;
    if (!tokenRes.ok || typeof data.name !== 'string') {
      return json({ ok: false, error: 'token_mint_failed', status: tokenRes.status, detail: data }, 502);
    }
    return json({ ok: true, token: data.name, model: GEMINI_LIVE_MODEL, expireTime });
  }

  // 4. Multi-Agent Conversational Replies (Gemini 3.8 Flash)
  if (action === 'chat') {
    if (!geminiKey) {
      return json({ ok: false, error: 'server_key_not_configured' }, 503);
    }
    const prompt = String(body.prompt || '').trim().slice(0, 3500);
    if (!prompt) return json({ ok: false, error: 'empty_prompt' }, 400);

    const genRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TEXT_MODEL}:generateContent?key=${encodeURIComponent(geminiKey)}`,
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
