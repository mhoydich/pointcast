/**
 * /pairings.json — machine-readable index of every mood pairing.
 *
 * Each row reports how many editorial blocks and how many commerce products
 * share a mood slug, plus pointers to the per-mood HTML + JSON mirrors.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { commerceLatestAddedAt, commerceProductsFingerprint } from '../lib/commerce-fingerprint';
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
  const productsFingerprint = commerceProductsFingerprint(products.map((p) => ({
    slug: p.data.slug,
    url: p.data.url,
    addedAt: p.data.addedAt,
    availability: p.data.availability,
    priceUsd: p.data.priceUsd ?? null,
    currency: p.data.currency,
    pairsWithMood: p.data.pairsWithMood ?? null,
  })));
  const productsLatestAddedAt = commerceLatestAddedAt(products.map((p) => ({
    slug: p.data.slug,
    url: p.data.url,
    addedAt: p.data.addedAt,
  })));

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

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const withProducts = rows.filter((row) => row.products > 0).length;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    url: 'https://pointcast.xyz/pairings',
    count: rows.length,
    withProducts,
    productsFingerprint,
    productsLatestAddedAt,
    rows: rows.map((row) => ({
      mood: {
        slug: row.mood,
        label: row.template.label,
        dek: row.template.dek,
        register: row.template.register,
        accent: row.template.accent,
        wash: row.template.wash,
        ink: row.template.ink,
      },
      counts: {
        blocks: row.blocks,
        products: row.products,
      },
      url: `https://pointcast.xyz/pairings/${row.mood}`,
      jsonUrl: `https://pointcast.xyz/pairings/${row.mood}.json`,
    })),
    links: {
      index: 'https://pointcast.xyz/pairings',
      moods: 'https://pointcast.xyz/moods',
      shopJson: 'https://pointcast.xyz/shop.json',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    },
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
