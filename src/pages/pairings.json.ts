/**
 * /pairings.json — mood cross-index over blocks + products.
 *
 * Pairings are the commerce-editorial loop: a shared mood slug links
 * blocks, products, and (optionally) vibe soundtracks.
 *
 * This endpoint is CORS-open and safe for agents to ingest. It only
 * includes public products (draft or out-of-stock PointCast merch stays
 * hidden until active).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { shortDigest } from '../lib/commerce-digest';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, If-None-Match, If-Modified-Since',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified, X-Total-Count, X-PointCast-Commerce-Version, X-PointCast-Commerce-Digest',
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

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const row = rowMap.get(b.data.mood) ?? {
      mood: b.data.mood,
      template: resolveMoodTemplate(b.data.mood),
      blocks: 0,
      products: 0,
    };
    row.blocks += 1;
    rowMap.set(b.data.mood, row);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const row = rowMap.get(mood) ?? {
        mood,
        template: resolveMoodTemplate(mood),
        blocks: 0,
        products: 0,
      };
      row.products += 1;
      rowMap.set(mood, row);
    });
  });

  const rows = Array.from(rowMap.values()).sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));
  const withProducts = rows.filter((r) => r.products > 0).length;

  const newestBlock = blocks.reduce<number>((max, b) => Math.max(max, b.data.timestamp.getTime()), 0);
  const newestProduct = products.reduce<number>((max, p) => Math.max(max, p.data.addedAt.getTime()), 0);
  const lastModifiedMs = Math.max(newestBlock, newestProduct);
  const lastModifiedAt = new Date(lastModifiedMs || 0).toISOString();

  const basePayload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings',
    description: 'Mood cross-index linking blocks, products, and vibe soundtracks. Checkout stays outbound at canonical shop surfaces.',
    generatedAt: lastModifiedAt,
    lastModified: lastModifiedAt,
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    checkoutPolicy: CHECKOUT_POLICY,
    count: rows.length,
    withProducts,
    pairings: rows.map((r) => ({
      mood: r.mood,
      label: r.template.label,
      register: r.template.register,
      counts: {
        blocks: r.blocks,
        products: r.products,
        total: r.blocks + r.products,
      },
      url: `https://pointcast.xyz/pairings/${r.mood}`,
      moodJson: `https://pointcast.xyz/mood/${r.mood}.json`,
      accent: r.template.accent,
      wash: r.template.wash,
      ink: r.template.ink,
    })),
  };
  const contentDigest = shortDigest(JSON.stringify(basePayload));
  const payload = { ...basePayload, contentDigest };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      ETag: `W/"${contentDigest}"`,
      'Last-Modified': lastModifiedAt,
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      'X-PointCast-Commerce-Digest': contentDigest,
      ...CORS_HEADERS,
    },
  });
};
