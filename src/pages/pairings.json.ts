/**
 * /pairings.json — machine-readable index of every pairing mood.
 *
 * Mirrors /pairings (human page) with block + product counts, plus the mood
 * template metadata used for color + register rendering.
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

  type Entry = { mood: string; blocks: number; products: number };
  const entries = new Map<string, Entry>();

  blocks.forEach((b) => {
    const mood = b.data.mood;
    if (!mood) return;
    const row = entries.get(mood) ?? { mood, blocks: 0, products: 0 };
    row.blocks += 1;
    entries.set(mood, row);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const row = entries.get(mood) ?? { mood, blocks: 0, products: 0 };
      row.products += 1;
      entries.set(mood, row);
    });
  });

  const moods = Array.from(entries.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products))
    .map((row) => {
      const template = resolveMoodTemplate(row.mood);
      return {
        mood: row.mood,
        label: template.label,
        register: template.register,
        accent: template.accent,
        wash: template.wash,
        blocks: row.blocks,
        products: row.products,
        url: `https://pointcast.xyz/pairings/${row.mood}`,
      };
    });

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index of editorial blocks and Good Feels products. Each row links to the human /pairings/{mood} page.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    count: moods.length,
    withProductsCount: moods.filter((m) => m.products > 0).length,
    sources: {
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    },
    moods,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(moods.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

