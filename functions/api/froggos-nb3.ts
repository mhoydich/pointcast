// Cloudflare Pages Function: /api/froggos-nb3
// Proxies v1beta/interactions requests to gemini-nano-banana-3 using env.GEMINI_API_KEY
// or a user-supplied X-Gemini-Api-Key header (BYOK).

interface Env {
  GEMINI_API_KEY?: string;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Gemini-Api-Key',
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

function extractInteractionAssets(data: any) {
  const images: Array<{ mimeType: string; data: string; isSvg: boolean }> = [];
  const texts: string[] = [];
  const steps = Array.isArray(data?.steps) ? data.steps : [];
  for (const step of steps) {
    if (step?.type !== 'model_output') continue;
    const content = Array.isArray(step.content) ? step.content : [];
    for (const item of content) {
      if (item?.type === 'image' && item?.data) {
        images.push({
          mimeType: item.mime_type || 'image/png',
          data: item.data,
          isSvg: String(item.mime_type || '').includes('svg'),
        });
      } else if (item?.type === 'text' && item?.text) {
        texts.push(item.text);
      }
    }
  }
  if (!images.length && data?.output_image?.data) {
    images.push({
      mimeType: data.output_image.mime_type || 'image/png',
      data: data.output_image.data,
      isSvg: String(data.output_image.mime_type || '').includes('svg'),
    });
  }
  return {
    id: data?.id || null,
    status: data?.status || 'completed',
    images,
    text: texts.join('\n').trim(),
    usage: data?.usage || null,
  };
}

function buildNb3Payload(body: any) {
  const mode = String(body?.mode || 'pin_edit');
  const prompt = String(body?.prompt || '').trim();
  const baseImage = body?.baseImage || null;
  const maskImage = body?.maskImage || null;
  const refImages = Array.isArray(body?.refImages) ? body.refImages : [];
  const aspectRatio = typeof body?.aspectRatio === 'string' ? body.aspectRatio : '1:1';
  const imageSize = ['1K', '2K', '4K'].includes(body?.imageSize) ? body.imageSize : '2K';
  const previousInteractionId = body?.previousInteractionId || null;

  if (mode === 'upscale') {
    if (!baseImage?.data) throw new Error('Base image required for upscale.');
    return {
      model: 'gemini-nano-banana-3',
      input: [{ type: 'image', mime_type: baseImage.mimeType || 'image/png', data: baseImage.data }],
      response_modalities: ['image'],
      generation_config: { image_config: { task: 'upscale' } },
      response_format: {
        type: 'image',
        image_size: imageSize === '1K' ? '2K' : imageSize,
        mime_type: 'image/png',
      },
    };
  }

  if (mode === 'svg_layering') {
    const input: any[] = [];
    if (baseImage?.data) {
      input.push({ type: 'image', mime_type: baseImage.mimeType || 'image/png', data: baseImage.data });
    }
    for (const ref of refImages.slice(0, 4)) {
      if (ref?.data) input.push({ type: 'image', mime_type: ref.mimeType || 'image/png', data: ref.data });
    }
    input.push({
      type: 'text',
      text: prompt || 'Design a crisp layered graphic exhibition poster with editable live typography and clean vector groups.',
    });
    return {
      model: 'gemini-nano-banana-3',
      input,
      response_modalities: ['text', 'image'],
      generation_config: {
        image_config: { task: 'svg_layering' },
        thinking_level: 'medium',
      },
      response_format: {
        type: 'image',
        aspect_ratio: aspectRatio,
        image_size: imageSize,
      },
    };
  }

  if (mode === 'isolate') {
    if (!baseImage?.data && !prompt) throw new Error('Provide an image or prompt to isolate.');
    const input: any[] = [];
    if (baseImage?.data) {
      input.push({ type: 'image', mime_type: baseImage.mimeType || 'image/png', data: baseImage.data });
    }
    input.push({
      type: 'text',
      text: prompt || 'Isolate the main subject with crisp edges and no drop shadow on a completely transparent background.',
    });
    return {
      model: 'gemini-nano-banana-3',
      input,
      response_modalities: ['text', 'image'],
      generation_config: { thinking_level: 'medium' },
      response_format: {
        type: 'image',
        background: 'transparent',
        mime_type: 'image/png',
        aspect_ratio: aspectRatio,
        image_size: imageSize,
      },
    };
  }

  if (mode === 'layer_split') {
    if (!baseImage?.data) throw new Error('Base image required for layer decomposition.');
    const layerCount = Math.min(6, Math.max(3, Number(body?.layerCount) || 4));
    const splitInstruction =
      prompt ||
      `Decompose this image into ${layerCount} full-canvas registered PNG layers in back-to-front depth order: ` +
      `Layer 0 must be the complete opaque background with all foreground subjects cleanly removed and filled in; ` +
      `Layers 1 through ${layerCount - 1} must be distinct midground and foreground objects/subjects/typography on transparent backgrounds. ` +
      `Keep every layer at the exact same canvas dimensions and coordinates—do not crop, scale, or re-center any element.`;
    return {
      model: 'gemini-nano-banana-3',
      input: [
        { type: 'image', mime_type: baseImage.mimeType || 'image/png', data: baseImage.data },
        { type: 'text', text: splitInstruction },
      ],
      response_modalities: ['text', 'image'],
      generation_config: { thinking_level: 'high' },
      response_format: {
        type: 'image',
        mime_type: 'image/png',
        aspect_ratio: aspectRatio,
        image_size: imageSize === '4K' ? '2K' : imageSize,
      },
    };
  }

  const input: any[] = [];
  if (baseImage?.data && (!previousInteractionId || maskImage?.data)) {
    const baseBlock: any = {
      type: 'image',
      mime_type: baseImage.mimeType || 'image/png',
      data: baseImage.data,
    };
    if (maskImage?.data) {
      baseBlock.annotations = [{ type: 'image_metadata', reference_type: 'base_image' }];
    }
    input.push(baseBlock);
  }
  if (maskImage?.data) {
    input.push({
      type: 'image',
      mime_type: 'image/png',
      data: maskImage.data,
      annotations: [{ type: 'image_metadata', reference_type: 'mask' }],
    });
  }
  for (const ref of refImages.slice(0, 4)) {
    if (ref?.data) {
      input.push({ type: 'image', mime_type: ref.mimeType || 'image/png', data: ref.data });
    }
  }
  input.push({
    type: 'text',
    text: prompt || 'Refine the composition with museum-grade clarity while preserving untouched regions.',
  });

  const payload: any = {
    model: 'gemini-nano-banana-3',
    input,
    response_modalities: ['text', 'image'],
    generation_config: { thinking_level: body?.thinkingLevel === 'high' ? 'high' : 'medium' },
    response_format: {
      type: 'image',
      mime_type: 'image/png',
      aspect_ratio: aspectRatio,
      image_size: imageSize,
    },
  };
  if (previousInteractionId && !maskImage?.data) {
    payload.previous_interaction_id = previousInteractionId;
  }
  return payload;
}

export const onRequestOptions = async () => new Response(null, { status: 204, headers: CORS_HEADERS });

export const onRequestGet = async (context: { env: Env }) => {
  return jsonResponse({
    ok: true,
    model: 'gemini-nano-banana-3',
    hasServerKey: Boolean(context.env?.GEMINI_API_KEY),
    modes: ['pin_edit', 'layer_split', 'isolate', 'svg_layering', 'upscale'],
  });
};

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const apiKey = (
      context.request.headers.get('x-gemini-api-key') ||
      context.env?.GEMINI_API_KEY ||
      ''
    ).trim();

    if (!apiKey) {
      return jsonResponse(
        { error: 'No Gemini API key provided. Paste a paid-tier Gemini API key in the Banana 3 bar (or configure GEMINI_API_KEY in Cloudflare Pages).' },
        400
      );
    }

    const body = await context.request.json();
    const payload = buildNb3Payload(body);

    const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    const data: any = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return jsonResponse(
        {
          error: data?.error?.message || `Gemini API returned HTTP ${upstream.status}`,
          details: data?.error || data,
        },
        upstream.status
      );
    }

    return jsonResponse(extractInteractionAssets(data), 200);
  } catch (err: any) {
    return jsonResponse({ error: String(err?.message || err) }, 500);
  }
};
