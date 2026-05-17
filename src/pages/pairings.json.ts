/**
 * /pairings.json — machine-readable index of every mood pairing on PointCast.
 *
 * Mirrors the union of:
 *   - block moods (blocks collection; non-draft)
 *   - product pairings (products collection; public-only)
 *
 * Purpose: let agents enumerate pairing routes + counts without scraping HTML.
 * Checkout remains outbound-only; this feed contains no carts, payment, or PII.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { respondWithConditionalCache } from '../lib/http-cache';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version, ETag, Last-Modified',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

type PairingRow = {
  mood: string;
  blocksCount: number;
  productsCount: number;
  productSlugs: Set<string>;
};

export const GET: APIRoute = async ({ request }) => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blocksSorted = blocks
    .slice()
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());
  const productsSorted = products
    .slice()
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const lastModifiedMs = Math.max(
    blocksSorted[0]?.data.timestamp?.getTime?.() ?? 0,
    productsSorted[0]?.data.addedAt?.getTime?.() ?? 0,
  );
  const lastModified = new Date(lastModifiedMs || 0);

  const rowMap = new Map<string, PairingRow>();

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const mood = b.data.mood;
    const row = rowMap.get(mood) ?? { mood, blocksCount: 0, productsCount: 0, productSlugs: new Set<string>() };
    row.blocksCount += 1;
    rowMap.set(mood, row);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const row = rowMap.get(mood) ?? { mood, blocksCount: 0, productsCount: 0, productSlugs: new Set<string>() };
      row.productsCount += 1;
      row.productSlugs.add(p.data.slug);
      rowMap.set(mood, row);
    });
  });

  const moods = Array.from(rowMap.values())
    .map((row) => {
      const template = resolveMoodTemplate(row.mood);
      return {
        mood: row.mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        blocksCount: row.blocksCount,
        productsCount: row.productsCount,
        total: row.blocksCount + row.productsCount,
        pairingUrl: `https://pointcast.xyz/pairings/${row.mood}`,
        productSlugs: Array.from(row.productSlugs).sort((a, b) => a.localeCompare(b)),
      };
    })
    .sort((a, b) => (b.total - a.total) || a.mood.localeCompare(b.mood));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.schema.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings',
    description: 'Mood cross-index linking PointCast blocks and public products. Each mood row points at /pairings/{mood}.',
    generatedAt: lastModified.toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    pairingsJson: 'https://pointcast.xyz/pairings.json',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    checkoutPolicy: CHECKOUT_POLICY,
    count: moods.length,
    moods,
  };

  const body = JSON.stringify(payload, null, 2);
  return respondWithConditionalCache({
    request,
    body,
    contentType: 'application/json; charset=utf-8',
    cacheControl: 'public, max-age=300',
    lastModified,
    headers: {
      'X-Total-Count': String(moods.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

