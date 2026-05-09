/**
 * /pairings.json — machine-readable mood index for commerce pairings.
 *
 * Lists every mood that appears either on a published block OR in any
 * public product's `pairsWithMood`. Each row includes counts and pointers
 * to the HTML and JSON pairing surfaces.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

export const prerender = true;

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

type Row = {
  mood: string;
  blocks: number;
  products: number;
  updatedAt: string | null;
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, Row>();
  const touch = (mood: string, partial: Partial<Row>) => {
    const existing = rowMap.get(mood) ?? { mood, blocks: 0, products: 0, updatedAt: null };
    const updatedAtCandidates = [existing.updatedAt, partial.updatedAt].filter((v): v is string => Boolean(v));
    const updatedAt = updatedAtCandidates.sort().at(-1) ?? null;
    rowMap.set(mood, { ...existing, ...partial, updatedAt });
  };

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const mood = b.data.mood;
    const existing = rowMap.get(mood) ?? { mood, blocks: 0, products: 0, updatedAt: null };
    touch(mood, {
      blocks: existing.blocks + 1,
      updatedAt: b.data.timestamp.toISOString(),
    });
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const existing = rowMap.get(mood) ?? { mood, blocks: 0, products: 0, updatedAt: null };
      touch(mood, {
        products: existing.products + 1,
        updatedAt: p.data.addedAt.toISOString(),
      });
    });
  });

  const rows = Array.from(rowMap.values())
    .map((row) => {
      const template = resolveMoodTemplate(row.mood);
      return {
        mood: row.mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        palette: {
          accent: template.accent,
          wash: template.wash,
          ink: template.ink,
        },
        blocks: row.blocks,
        products: row.products,
        updatedAt: row.updatedAt,
        url: `https://pointcast.xyz/pairings/${row.mood}`,
        jsonUrl: `https://pointcast.xyz/pairings/${row.mood}.json`,
      };
    })
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const catalogUpdatedAtCandidates = rows.map((r) => r.updatedAt).filter((v): v is string => Boolean(v));
  const catalogUpdatedAt = catalogUpdatedAtCandidates.sort().at(-1) ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description:
      'Mood index for the commerce-editorial cross-index. Each mood row links blocks + products, with checkout staying outbound at canonical shop URLs.',
    generatedAt: new Date().toISOString(),
    catalogUpdatedAt,
    count: rows.length,
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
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
