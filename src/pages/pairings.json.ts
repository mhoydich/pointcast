/**
 * /pairings.json — machine index of every mood pairing.
 *
 * Humans browse /pairings and /pairings/{mood}. Agents can fetch this one file
 * to discover which moods exist, how many blocks/products occupy each mood,
 * and which product JSON endpoints to open next.
 */
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import {
  CHECKOUT_POLICY,
  COMMERCE_VERSION,
  commerceLane,
  commerceLaneLabel,
  checkoutHost,
  isPublicProduct,
  pairingsUrls,
  shopLaneUrl,
  sourceKind,
  sourceLabel,
} from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';
import {
  digestFromString,
  etagFromString,
  stableLastModified,
  toUtcHttpDate,
} from '../lib/http-cache';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, If-None-Match, If-Modified-Since',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified, X-PointCast-Commerce-Digest, X-Total-Count, X-PointCast-Commerce-Version',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

type ProductEntry = CollectionEntry<'products'>;

function summarizeProduct(product: ProductEntry) {
  const kind = sourceKind(product.data);
  const lane = commerceLane(product.data);
  const moods = product.data.pairsWithMood ?? [];

  return {
    slug: product.data.slug,
    name: product.data.name,
    brand: product.data.brand,
    dek: product.data.dek ?? null,
    category: product.data.category ?? null,
    availability: product.data.availability,
    priceUsd: product.data.priceUsd ?? null,
    currency: product.data.currency,
    productPage: `https://pointcast.xyz/products/${product.data.slug}`,
    productJson: `https://pointcast.xyz/products/${product.data.slug}.json`,
    checkoutUrl: product.data.url,
    checkoutHost: checkoutHost(product.data.url),
    sourceKind: kind,
    sourceLabel: sourceLabel(kind),
    laneSlug: lane,
    laneLabel: commerceLaneLabel(lane),
    laneUrl: shopLaneUrl(lane, true),
    image: product.data.image ?? [],
    effects: product.data.effects ?? [],
    ingredients: product.data.ingredients ?? [],
    pairsWithMood: moods,
    pairingsUrls: pairingsUrls(moods),
    vibeProfile: product.data.vibeProfile ?? null,
    addedAt: product.data.addedAt.toISOString(),
    author: product.data.author,
    source: product.data.source ?? null,
  };
}

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);
  const sortedProducts = [...products].sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());
  const latestBlockTimestamp = stableLastModified(blocks.map((block) => block.data.timestamp));
  const lastModifiedDate = stableLastModified([latestBlockTimestamp, sortedProducts[0]?.data.addedAt]);
  const generatedAt = lastModifiedDate.toISOString();

  const blockCounts = new Map<string, number>();
  blocks.forEach((block) => {
    if (!block.data.mood) return;
    blockCounts.set(block.data.mood, (blockCounts.get(block.data.mood) ?? 0) + 1);
  });

  const productsByMood = new Map<string, ProductEntry[]>();
  products.forEach((product) => {
    (product.data.pairsWithMood ?? []).forEach((mood) => {
      const list = productsByMood.get(mood) ?? [];
      list.push(product);
      productsByMood.set(mood, list);
    });
  });

  const moodSlugs = Array.from(new Set([...blockCounts.keys(), ...productsByMood.keys()]));

  const moods = moodSlugs
    .map((mood) => {
      const template = resolveMoodTemplate(mood);
      const matchingProducts = (productsByMood.get(mood) ?? [])
        .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
        .map(summarizeProduct);

      return {
        slug: mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        palette: {
          accent: template.accent,
          wash: template.wash,
          ink: template.ink,
        },
        soundtrack: template.soundtrack,
        blocksCount: blockCounts.get(mood) ?? 0,
        productsCount: matchingProducts.length,
        url: `https://pointcast.xyz/pairings/${mood}`,
        moodBlocksUrl: `https://pointcast.xyz/mood/${mood}.json`,
        products: matchingProducts,
      };
    })
    .sort((a, b) => (b.blocksCount + b.productsCount) - (a.blocksCount + a.productsCount) || a.slug.localeCompare(b.slug));

  const contentDigest = digestFromString(moods.map((mood) => {
    return [
      mood.slug,
      String(mood.blocksCount),
      String(mood.productsCount),
      mood.palette.accent,
      mood.palette.wash,
      mood.palette.ink,
      mood.register,
      mood.products.map((product) => product.slug).join('|'),
    ].join('\t');
  }).join('\n'));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index linking blocks, products, and soundtrack templates. Checkout stays outbound at canonical shop URLs.',
    generatedAt,
    lastModified: generatedAt,
    contentDigest,
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    shopJson: 'https://pointcast.xyz/shop.json',
    products: 'https://pointcast.xyz/products',
    productsJson: 'https://pointcast.xyz/products.json',
    productJsonTemplate: 'https://pointcast.xyz/products/{slug}.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    checkoutPolicy: CHECKOUT_POLICY,
    count: moods.length,
    moods,
  };

  const body = JSON.stringify(payload, null, 2);
  const validators = {
    etag: etagFromString(body),
    lastModified: toUtcHttpDate(lastModifiedDate),
  };

  const headers = {
    'Cache-Control': 'public, max-age=300',
    ETag: validators.etag,
    'Last-Modified': validators.lastModified,
    'X-PointCast-Commerce-Digest': contentDigest,
    'X-Total-Count': String(moods.length),
    'X-PointCast-Commerce-Version': COMMERCE_VERSION,
    ...CORS_HEADERS,
  };

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...headers,
    },
  });
};
