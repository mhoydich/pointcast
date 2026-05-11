/**
 * /pairings.json — machine-readable mood cross-index (blocks × products).
 *
 * One row per mood slug present on at least one block OR in any product's
 * `pairsWithMood`. Intended for agents that want a single fetch for
 * "what moods exist and which product slugs are keyed to each."
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { createHash } from 'node:crypto';
import { COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

export const prerender = true;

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

type MoodRow = {
  mood: string;
  label: string;
  dek: string;
  register: string;
  accent: string;
  wash: string;
  ink: string;
  blocks: number;
  products: number;
  productSlugs: string[];
  url: string;
};

function computePairingsFingerprint(rows: MoodRow[]): string {
  const canonical = rows
    .slice()
    .sort((a, b) => a.mood.localeCompare(b.mood))
    .map((row) => ({
      mood: row.mood,
      blocks: row.blocks,
      products: row.products,
      productSlugs: row.productSlugs.slice().sort(),
    }));

  const payload = JSON.stringify({ version: COMMERCE_VERSION, rows: canonical });
  return createHash('sha256').update(payload).digest('hex');
}

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, { blocks: number; products: number; productSlugs: Set<string> }>();

  blocks.forEach((block) => {
    const mood = block.data.mood;
    if (!mood) return;
    const row = rowMap.get(mood) ?? { blocks: 0, products: 0, productSlugs: new Set<string>() };
    row.blocks += 1;
    rowMap.set(mood, row);
  });

  products.forEach((product) => {
    const moods = product.data.pairsWithMood ?? [];
    moods.forEach((mood) => {
      const row = rowMap.get(mood) ?? { blocks: 0, products: 0, productSlugs: new Set<string>() };
      row.products += 1;
      row.productSlugs.add(product.data.slug);
      rowMap.set(mood, row);
    });
  });

  const rows: MoodRow[] = Array.from(rowMap.entries())
    .map(([mood, stats]) => {
      const template = resolveMoodTemplate(mood);
      return {
        mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        blocks: stats.blocks,
        products: stats.products,
        productSlugs: Array.from(stats.productSlugs).sort(),
        url: `https://pointcast.xyz/pairings/${mood}`,
      };
    })
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const latestBlock = blocks.reduce((max, block) => Math.max(max, block.data.timestamp.getTime()), 0);
  const latestProduct = products.reduce((max, product) => Math.max(max, product.data.addedAt.getTime()), 0);
  const lastModified = new Date(Math.max(latestBlock, latestProduct) || 0);
  const fingerprint = computePairingsFingerprint(rows);
  const etag = `"pc-pairings-${fingerprint}"`;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    fingerprint,
    lastModified: lastModified.toISOString(),
    generatedAt: lastModified.toISOString(),
    url: 'https://pointcast.xyz/pairings',
    pairingsPage: 'https://pointcast.xyz/pairings',
    count: rows.length,
    moods: rows,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      ETag: etag,
      'Last-Modified': lastModified.toUTCString(),
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
