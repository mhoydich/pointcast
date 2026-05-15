/**
 * /pairings.json — machine-readable mood cross-index for commerce + editorial.
 *
 * Lists every mood slug that appears in either:
 * - a published block (`blocks[*].mood`)
 * - a public product (`products[*].pairsWithMood`)
 *
 * Each mood row includes counts plus small samples so an agent can route
 * quickly into /pairings/{mood}, /mood/{mood}.json, /products.json, etc.
 *
 * Checkout stays outbound. No PII, no cart, no payment capture.
 */
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { COMMERCE_VERSION, checkoutHost, isPublicProduct, sourceKind, sourceLabel } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified, X-Total-Count, X-PointCast-Commerce-Version',
} as const;

function newestTimestampMs(
  blocks: CollectionEntry<'blocks'>[],
  products: CollectionEntry<'products'>[],
): number {
  let newest = 0;
  for (const b of blocks) newest = Math.max(newest, b.data.timestamp.getTime());
  for (const p of products) newest = Math.max(newest, p.data.addedAt.getTime());
  return newest;
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export const OPTIONS: APIRoute = async () => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

type MoodRow = {
  mood: string;
  label: string;
  register: string;
  dek: string;
  accent: string;
  wash: string;
  ink: string;
  counts: { blocks: number; products: number; total: number };
  freshest: string | null;
  url: string;
  moodJsonUrl: string;
  sampleBlockIds: string[];
  sampleProducts: Array<{
    slug: string;
    name: string;
    brand: string;
    category: string | null;
    productPage: string;
    checkoutUrl: string;
    checkoutHost: string;
    sourceKind: ReturnType<typeof sourceKind>;
    sourceLabel: string;
    addedAt: string;
  }>;
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const byMood = new Map<string, { mood: string; blocks: CollectionEntry<'blocks'>[]; products: CollectionEntry<'products'>[] }>();

  function ensure(mood: string) {
    let row = byMood.get(mood);
    if (!row) {
      row = { mood, blocks: [], products: [] };
      byMood.set(mood, row);
    }
    return row;
  }

  for (const b of blocks) {
    if (!b.data.mood) continue;
    ensure(b.data.mood).blocks.push(b);
  }

  for (const p of products) {
    for (const mood of p.data.pairsWithMood ?? []) ensure(mood).products.push(p);
  }

  const rows: MoodRow[] = Array.from(byMood.values())
    .map(({ mood, blocks: moodBlocks, products: moodProducts }) => {
      const template = resolveMoodTemplate(mood);
      const sortedBlocks = moodBlocks
        .slice()
        .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());
      const sortedProducts = moodProducts
        .slice()
        .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

      const freshestMs = newestTimestampMs(sortedBlocks, sortedProducts);
      const sampleBlockIds = sortedBlocks.slice(0, 5).map((b) => b.data.id);
      const sampleProducts = sortedProducts.slice(0, 8).map((p) => {
        const kind = sourceKind(p.data);
        return {
          slug: p.data.slug,
          name: p.data.name,
          brand: p.data.brand,
          category: p.data.category ?? null,
          productPage: `https://pointcast.xyz/products/${p.data.slug}`,
          checkoutUrl: p.data.url,
          checkoutHost: checkoutHost(p.data.url),
          sourceKind: kind,
          sourceLabel: sourceLabel(kind),
          addedAt: p.data.addedAt.toISOString(),
        };
      });

      return {
        mood,
        label: template.label,
        register: template.register,
        dek: template.dek,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        counts: {
          blocks: moodBlocks.length,
          products: moodProducts.length,
          total: moodBlocks.length + moodProducts.length,
        },
        freshest: freshestMs ? new Date(freshestMs).toISOString() : null,
        url: `https://pointcast.xyz/pairings/${mood}`,
        moodJsonUrl: `https://pointcast.xyz/mood/${mood}.json`,
        sampleBlockIds,
        sampleProducts,
      };
    })
    .sort((a, b) => b.counts.total - a.counts.total || a.mood.localeCompare(b.mood));

  const newestMs = rows.reduce((max, row) => Math.max(max, row.freshest ? new Date(row.freshest).getTime() : 0), 0);
  const generatedAt = new Date(newestMs || 0).toISOString();

  const unsignedPayload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index over published blocks and public products. Use /pairings/{mood} for the human loop; use this endpoint for machine routing + cache-friendly incremental polling.',
    generatedAt,
    home: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    shopJson: 'https://pointcast.xyz/shop.json',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    pairingsJsonl: 'https://pointcast.xyz/api/pairings.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    count: rows.length,
    pairings: rows,
  };

  const digest = await sha256Hex(JSON.stringify(unsignedPayload));
  const etag = `W/"${digest}"`;
  const lastModified = new Date(newestMs || 0);

  const payload = { ...unsignedPayload, contentDigest: `sha256:${digest}` };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'ETag': etag,
      'Last-Modified': lastModified.toUTCString(),
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
