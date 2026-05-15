/**
 * /api/pairings.jsonl — NDJSON mood cross-index feed.
 *
 * One mood per line, including block + product counts and small samples.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, checkoutHost, isPublicProduct } from '../../lib/commerce';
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

type MoodRow = {
  mood: string;
  label: string;
  register: string;
  accent: string;
  wash: string;
  blocks: number;
  products: number;
  url: string;
  samples: {
    blocks: Array<{ id: string; url: string; jsonUrl: string }>;
    products: Array<{ slug: string; canonical: string; checkoutUrl: string; checkoutHost: string }>;
  };
};

function rowForMood(rowMap: Map<string, MoodRow>, mood: string): MoodRow {
  const existing = rowMap.get(mood);
  if (existing) return existing;
  const template = resolveMoodTemplate(mood);
  const row: MoodRow = {
    mood,
    label: template.label,
    register: template.register,
    accent: template.accent,
    wash: template.wash,
    blocks: 0,
    products: 0,
    url: `https://pointcast.xyz/pairings/${mood}`,
    samples: { blocks: [], products: [] },
  };
  rowMap.set(mood, row);
  return row;
}

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, MoodRow>();

  blocks
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
    .forEach((block) => {
      const mood = block.data.mood;
      if (!mood) return;
      const row = rowForMood(rowMap, mood);
      row.blocks += 1;
      if (row.samples.blocks.length < 3) {
        row.samples.blocks.push({
          id: block.data.id,
          url: `https://pointcast.xyz/b/${block.data.id}`,
          jsonUrl: `https://pointcast.xyz/b/${block.data.id}.json`,
        });
      }
    });

  products
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
    .forEach((product) => {
      const moods = product.data.pairsWithMood ?? [];
      moods.forEach((mood) => {
        const row = rowForMood(rowMap, mood);
        row.products += 1;
        if (row.samples.products.length < 3) {
          row.samples.products.push({
            slug: product.data.slug,
            canonical: `https://pointcast.xyz/products/${product.data.slug}`,
            checkoutUrl: product.data.url,
            checkoutHost: checkoutHost(product.data.url),
          });
        }
      });
    });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const lines = rows.map((row) => JSON.stringify({
    mood: row.mood,
    label: row.label,
    register: row.register,
    accent: row.accent,
    wash: row.wash,
    blocks: row.blocks,
    products: row.products,
    url: row.url,
    samples: row.samples,
  })).join('\n') + '\n';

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

