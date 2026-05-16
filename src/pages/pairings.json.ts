/**
 * /pairings.json — machine-readable index of mood pairings.
 *
 * Mirrors /pairings (HTML). Each mood row includes block + product counts and
 * stable URLs to the human pairing page and the per-mood JSON mirror.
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
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  type Row = {
    mood: string;
    template: ReturnType<typeof resolveMoodTemplate>;
    blocks: number;
    products: number;
    total: number;
    url: string;
    jsonUrl: string;
    sampleBlockIds: string[];
    sampleProductSlugs: string[];
  };

  const rowMap = new Map<string, Row>();

  function ensure(mood: string): Row {
    const existing = rowMap.get(mood);
    if (existing) return existing;
    const r: Row = {
      mood,
      template: resolveMoodTemplate(mood),
      blocks: 0,
      products: 0,
      total: 0,
      url: `https://pointcast.xyz/pairings/${mood}`,
      jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
      sampleBlockIds: [],
      sampleProductSlugs: [],
    };
    rowMap.set(mood, r);
    return r;
  }

  for (const b of blocks) {
    if (!b.data.mood) continue;
    const r = ensure(b.data.mood);
    r.blocks += 1;
    r.total += 1;
  }

  for (const p of products) {
    for (const mood of p.data.pairsWithMood ?? []) {
      const r = ensure(mood);
      r.products += 1;
      r.total += 1;
    }
  }

  for (const row of rowMap.values()) {
    row.sampleBlockIds = blocks
      .filter((b) => b.data.mood === row.mood)
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
      .slice(0, 3)
      .map((b) => b.data.id);
    row.sampleProductSlugs = products
      .filter((p) => (p.data.pairsWithMood ?? []).includes(row.mood))
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
      .slice(0, 3)
      .map((p) => p.data.slug);
  }

  const rows = Array.from(rowMap.values()).sort(
    (a, b) => b.total - a.total || b.blocks - a.blocks || b.products - a.products || a.mood.localeCompare(b.mood),
  );

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast · pairings index',
    description:
      'Mood cross-index for PointCast blocks and Good Feels products. Each mood exists because something on PointCast chose it.',
    generatedAt: new Date().toISOString(),
    home: 'https://pointcast.xyz/pairings',
    count: rows.length,
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    pairings: rows,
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

