/**
 * /pairings.json — agent-readable index of every mood with block + product counts.
 *
 * Mirrors the /pairings HTML cross-index, but returns compact JSON so agents
 * can discover which moods exist and jump directly to /pairings/{mood}.json.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  type Row = {
    mood: string;
    label: string;
    dek: string;
    register: string;
    accent: string;
    wash: string;
    ink: string;
    blocks: number;
    products: number;
    url: string;
    jsonUrl: string;
  };

  const rowMap = new Map<string, Row>();

  blocks.forEach((b) => {
    const mood = b.data.mood;
    if (!mood) return;
    const existing = rowMap.get(mood);
    const blocksCount = (existing?.blocks ?? 0) + 1;
    const template = existing
      ? null
      : resolveMoodTemplate(mood);
    rowMap.set(mood, {
      mood,
      label: existing?.label ?? template!.label,
      dek: existing?.dek ?? template!.dek,
      register: existing?.register ?? template!.register,
      accent: existing?.accent ?? template!.accent,
      wash: existing?.wash ?? template!.wash,
      ink: existing?.ink ?? template!.ink,
      blocks: blocksCount,
      products: existing?.products ?? 0,
      url: `https://pointcast.xyz/pairings/${mood}`,
      jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
    });
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const existing = rowMap.get(mood);
      const productsCount = (existing?.products ?? 0) + 1;
      const template = existing
        ? null
        : resolveMoodTemplate(mood);
      rowMap.set(mood, {
        mood,
        label: existing?.label ?? template!.label,
        dek: existing?.dek ?? template!.dek,
        register: existing?.register ?? template!.register,
        accent: existing?.accent ?? template!.accent,
        wash: existing?.wash ?? template!.wash,
        ink: existing?.ink ?? template!.ink,
        blocks: existing?.blocks ?? 0,
        products: productsCount,
        url: `https://pointcast.xyz/pairings/${mood}`,
        jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
      });
    });
  });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const withProducts = rows.filter((r) => r.products > 0).length;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast Pairings',
    description: 'Mood cross-index tying blocks + products to a shared coordinate. Use this index to find moods and jump to /pairings/{mood}.json for the full payload.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    template: {
      html: 'https://pointcast.xyz/pairings/{mood}',
      json: 'https://pointcast.xyz/pairings/{mood}.json',
    },
    endpoints: {
      shopJson: 'https://pointcast.xyz/shop.json',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      moodsJson: 'https://pointcast.xyz/moods.json',
    },
    count: rows.length,
    withProducts,
    moods: rows,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

