/**
 * /api/pairings.jsonl — NDJSON feed of every mood pairing.
 *
 * One mood per line. Each line includes block/product counts and the
 * canonical pairing URL under https://pointcast.xyz/pairings/{mood}.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, isPublicProduct } from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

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

  const lines = rows.map((row) => {
    const template = resolveMoodTemplate(row.mood);
    return JSON.stringify({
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
    });
  }).join('\n') + '\n';

  return new Response(lines, {
    status: 200,
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

