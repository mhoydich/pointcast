/**
 * /pairings.json — machine-readable mood cross-index for commerce + editorial.
 *
 * Pairings are "moods" that blocks and products can both occupy.
 * This endpoint mirrors /pairings (HTML) with stable JSON for agents:
 * - each mood row includes counts for blocks + products
 * - blocks live behind /mood/{slug}.json + /api/blocks.jsonl
 * - products live behind /products.json + /api/products.jsonl
 *
 * Checkout is always outbound; PointCast never takes payment or PII.
 */
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { COMMERCE_VERSION, isPublicProduct, checkoutHost, sourceKind, sourceLabel } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';
import { computeCommerceMeta, latestIsoDate } from '../lib/http-cache';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, If-None-Match, If-Modified-Since',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version, X-PointCast-Commerce-Digest, X-PointCast-Commerce-Last-Modified, ETag, Last-Modified',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

type BlockEntry = CollectionEntry<'blocks'>;
type ProductEntry = CollectionEntry<'products'>;

type PairingRow = {
  mood: string;
  prettyMood: string;
  template: ReturnType<typeof resolveMoodTemplate>;
  url: string;
  jsonUrl: string;
  counts: {
    blocks: number;
    products: number;
    total: number;
  };
  products: Array<{
    slug: string;
    name: string;
    brand: string;
    url: string;
    canonical: string;
    checkoutHost: string;
    sourceKind: ReturnType<typeof sourceKind>;
    sourceLabel: string;
    availability: string;
    priceUsd: number | null;
    currency: string;
    addedAt: string;
  }>;
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blockCounts = new Map<string, number>();
  for (const block of blocks as BlockEntry[]) {
    const mood = block.data.mood;
    if (!mood) continue;
    blockCounts.set(mood, (blockCounts.get(mood) ?? 0) + 1);
  }

  const productsByMood = new Map<string, ProductEntry[]>();
  for (const product of products as ProductEntry[]) {
    for (const mood of product.data.pairsWithMood ?? []) {
      const list = productsByMood.get(mood) ?? ([] as ProductEntry[]);
      list.push(product);
      productsByMood.set(mood, list);
    }
  }

  const moods = new Set<string>([...blockCounts.keys(), ...productsByMood.keys()]);
  const rows: PairingRow[] = Array.from(moods)
    .map((mood) => {
      const matchingProducts = (productsByMood.get(mood) ?? [])
        .slice()
        .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());
      const template = resolveMoodTemplate(mood);
      const blocksCount = blockCounts.get(mood) ?? 0;
      const productsCount = matchingProducts.length;

      return {
        mood,
        prettyMood: template.label,
        template,
        url: `https://pointcast.xyz/pairings/${mood}`,
        jsonUrl: `https://pointcast.xyz/mood/${mood}.json`,
        counts: {
          blocks: blocksCount,
          products: productsCount,
          total: blocksCount + productsCount,
        },
        products: matchingProducts.map((product) => {
          const kind = sourceKind(product.data);
          return {
            slug: product.data.slug,
            name: product.data.name,
            brand: product.data.brand,
            url: product.data.url,
            canonical: `https://pointcast.xyz/products/${product.data.slug}`,
            checkoutHost: checkoutHost(product.data.url),
            sourceKind: kind,
            sourceLabel: sourceLabel(kind),
            availability: product.data.availability,
            priceUsd: product.data.priceUsd ?? null,
            currency: product.data.currency,
            addedAt: product.data.addedAt.toISOString(),
          };
        }),
      };
    })
    .sort((a, b) => b.counts.total - a.counts.total);

  const lastModified = latestIsoDate([
    ...blocks.map((block) => block.data.timestamp),
    ...products.map((product) => product.data.addedAt),
  ]);

  const payloadBase = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast Pairings',
    description: 'Mood cross-index for blocks + products (with soundtrack templates). Fetch /mood/{slug}.json for editorial + gallery evidence; fetch /products.json or /api/products.jsonl for the full commerce catalog.',
    generatedAt: lastModified,
    lastModified,
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    count: rows.length,
    rows,
  };

  const baseBody = JSON.stringify(payloadBase, null, 2);
  const meta = computeCommerceMeta(baseBody, lastModified);
  const payload = { ...payloadBase, contentDigest: meta.contentDigest };
  const body = JSON.stringify(payload, null, 2);

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      'X-PointCast-Commerce-Digest': meta.contentDigest,
      'X-PointCast-Commerce-Last-Modified': meta.lastModified,
      ETag: meta.etag,
      'Last-Modified': meta.lastModifiedHttp,
      ...CORS_HEADERS,
    },
  });
};
