/**
 * /pairings.json — machine-readable mood pairing index.
 *
 * Mirrors /pairings for agents: every mood slug observed on any non-draft
 * block or any public product pairing. Includes counts and stable pointers
 * to the HTML + per-mood JSON detail endpoints.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  COMMERCE_VERSION,
  isPublicProduct,
  pairingsJsonIndexUrl,
  pairingsJsonUrl,
} from '../lib/commerce';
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
    template: ReturnType<typeof resolveMoodTemplate>;
    blocks: number;
    products: number;
  };

  const rowMap = new Map<string, Row>();
  const getRow = (mood: string): Row =>
    rowMap.get(mood) ?? { mood, template: resolveMoodTemplate(mood), blocks: 0, products: 0 };

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const row = getRow(b.data.mood);
    row.blocks += 1;
    rowMap.set(b.data.mood, row);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const row = getRow(mood);
      row.products += 1;
      rowMap.set(mood, row);
    });
  });

  const rows = Array.from(rowMap.values()).sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast Pairings',
    description: 'Mood pairings index: cross-links every mood into blocks, products, and vibe surfaces. Checkout stays outbound.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    pairingsJson: pairingsJsonIndexUrl(),
    count: rows.length,
    moodsWithProducts: rows.filter((row) => row.products > 0).length,
    moodsWithBlocks: rows.filter((row) => row.blocks > 0).length,
    byMoodTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    moods: rows.map((row) => ({
      mood: row.mood,
      label: row.template.label,
      dek: row.template.dek,
      register: row.template.register,
      accent: row.template.accent,
      wash: row.template.wash,
      blocksCount: row.blocks,
      productsCount: row.products,
      url: `https://pointcast.xyz/pairings/${row.mood}`,
      jsonUrl: pairingsJsonUrl(row.mood),
    })),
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

