/**
 * /api/pairings.jsonl — NDJSON feed of every mood pairing on PointCast.
 *
 * One mood per line, newest-first by total activity (blocks + products),
 * then alphabetical. Each line includes counts + stable URLs so agents can
 * jump into /pairings/{mood}, /mood/{mood}.json, /products.json, etc.
 *
 * Checkout stays outbound. No PII, no cart, no payment capture.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { APIRoute } from 'astro';
import { COMMERCE_VERSION, isPublicProduct } from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified, X-Total-Count, X-PointCast-Commerce-Version',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function newestTimestampMs(
  blocks: CollectionEntry<'blocks'>[],
  products: CollectionEntry<'products'>[],
): number {
  let newest = 0;
  for (const b of blocks) newest = Math.max(newest, b.data.timestamp.getTime());
  for (const p of products) newest = Math.max(newest, p.data.addedAt.getTime());
  return newest;
}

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

  const rows = Array.from(byMood.values())
    .map(({ mood, blocks: moodBlocks, products: moodProducts }) => {
      const template = resolveMoodTemplate(mood);
      const sortedBlocks = moodBlocks
        .slice()
        .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());
      const sortedProducts = moodProducts
        .slice()
        .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

      const freshestMs = newestTimestampMs(sortedBlocks, sortedProducts);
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
        sampleBlockIds: sortedBlocks.slice(0, 3).map((b) => b.data.id),
        sampleProductSlugs: sortedProducts.slice(0, 5).map((p) => p.data.slug),
      };
    })
    .sort((a, b) => b.counts.total - a.counts.total || a.mood.localeCompare(b.mood));

  const newestMs = rows.reduce((max, row) => Math.max(max, row.freshest ? Date.parse(row.freshest) : 0), 0);
  const lastModified = new Date(newestMs || 0);

  const lines = rows.map((row) => JSON.stringify(row)).join('\n') + '\n';
  const digest = await sha256Hex(lines);
  const etag = `W/"${digest}"`;

  return new Response(lines, {
    status: 200,
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'ETag': etag,
      'Last-Modified': lastModified.toUTCString(),
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
