/**
 * /pairings.json — machine-readable mood pairing index.
 *
 * Cross-indexes blocks and products by shared `mood` / `pairsWithMood`.
 * CORS-open. Cached 5 min — pairings change when blocks/products publish.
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

type PairingRow = {
  mood: string;
  blocks: number;
  products: number;
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, PairingRow>();
  const upsert = (mood: string) => {
    const existing = rowMap.get(mood) ?? { mood, blocks: 0, products: 0 };
    rowMap.set(mood, existing);
    return existing;
  };

  blocks.forEach((block) => {
    if (!block.data.mood) return;
    upsert(block.data.mood).blocks += 1;
  });

  products.forEach((product) => {
    (product.data.pairsWithMood ?? []).forEach((mood) => {
      upsert(mood).products += 1;
    });
  });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast mood pairings index',
    description: 'Cross-index of every mood that appears on at least one PointCast block or product. Each entry reports how many blocks and products share that mood.',
    generatedAt: new Date().toISOString(),
    count: rows.length,
    withProducts: rows.filter((r) => r.products > 0).length,
    pairings: rows.map((row) => {
      const template = resolveMoodTemplate(row.mood);
      return {
        mood: row.mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        blocks: row.blocks,
        products: row.products,
        url: `https://pointcast.xyz/pairings/${row.mood}`,
      };
    }),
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

