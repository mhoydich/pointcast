/**
 * /pairings.json — machine-readable index of every mood pairing.
 *
 * Mirrors /pairings (HTML) for agents and other machine consumers. Each
 * mood row includes block + product counts and links to:
 * - /pairings/{mood} (HTML)
 * - /pairings/{mood}.json (JSON)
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

  type Row = { mood: string; blocks: number; products: number };
  const rowMap = new Map<string, Row>();

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const row = rowMap.get(b.data.mood) ?? { mood: b.data.mood, blocks: 0, products: 0 };
    row.blocks += 1;
    rowMap.set(b.data.mood, row);
  });
  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((m) => {
      const row = rowMap.get(m) ?? { mood: m, blocks: 0, products: 0 };
      row.products += 1;
      rowMap.set(m, row);
    });
  });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products))
    .map((row) => {
      const template = resolveMoodTemplate(row.mood);
      return {
        mood: row.mood,
        label: template.label,
        register: template.register,
        dek: template.dek,
        accent: template.accent,
        wash: template.wash,
        blocks: row.blocks,
        products: row.products,
        url: `https://pointcast.xyz/pairings/${row.mood}`,
        json: `https://pointcast.xyz/pairings/${row.mood}.json`,
      };
    });

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index that joins editorial blocks and products. Each mood has HTML and JSON mirrors.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    moodJsonTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    count: rows.length,
    rows,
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

