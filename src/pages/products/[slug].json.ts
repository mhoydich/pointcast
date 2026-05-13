/**
 * /products/{slug}.json — per-product machine-readable mirror.
 *
 * Static-build endpoint generated from src/content/products/{slug}.json.
 * Keeps checkout outbound by only emitting the canonical shop URL.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  CHECKOUT_POLICY,
  COMMERCE_VERSION,
  commerceLane,
  commerceLaneLabel,
  checkoutHost,
  isPublicProduct,
  pairingsUrls,
  schemaAvailability,
  shopLaneUrl,
  sourceKind,
  sourceLabel,
} from '../../lib/commerce';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version',
} as const;

export async function getStaticPaths() {
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));
  return products.map((p) => ({ params: { slug: p.data.slug } }));
}

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug;
  if (!slug) return new Response(null, { status: 404, headers: CORS_HEADERS });

  const matches = await getCollection('products', ({ data }) => isPublicProduct(data) && data.slug === slug);
  const product = matches[0];
  if (!product) return new Response(null, { status: 404, headers: CORS_HEADERS });

  const d = product.data;
  const kind = sourceKind(d);
  const lane = commerceLane(d);
  const moods = d.pairsWithMood ?? [];
  const canonical = `https://pointcast.xyz/products/${d.slug}`;

  const payload = {
    $schema: `https://pointcast.xyz/products/${d.slug}.json`,
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    product: {
      slug: d.slug,
      name: d.name,
      brand: d.brand,
      description: d.description,
      dek: d.dek ?? null,
      url: d.url,
      canonical,
      checkoutHost: checkoutHost(d.url),
      sourceKind: kind,
      sourceLabel: sourceLabel(kind),
      laneSlug: lane,
      laneLabel: commerceLaneLabel(lane),
      laneUrl: shopLaneUrl(lane, true),
      image: d.image ?? [],
      priceUsd: d.priceUsd ?? null,
      currency: d.currency,
      availability: d.availability,
      category: d.category ?? null,
      effects: d.effects ?? [],
      ingredients: d.ingredients ?? [],
      pairsWithMood: moods,
      pairingsUrls: pairingsUrls(moods),
      vibeProfile: d.vibeProfile ?? null,
      addedAt: d.addedAt.toISOString(),
      author: d.author,
      source: d.source ?? null,
      schemaOrg: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: d.name,
        brand: d.brand,
        description: d.description,
        url: canonical,
        ...(d.image && d.image.length ? { image: d.image } : {}),
        ...(d.priceUsd !== undefined ? {
          offers: {
            '@type': 'Offer',
            price: d.priceUsd,
            priceCurrency: d.currency,
            availability: schemaAvailability(d.availability),
            url: d.url,
          },
        } : {}),
      },
    },
    links: {
      shop: 'https://pointcast.xyz/shop',
      shopJson: 'https://pointcast.xyz/shop.json',
      products: 'https://pointcast.xyz/products',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      lane: shopLaneUrl(lane, true),
      pairings: moods.map((mood) => `https://pointcast.xyz/pairings/${mood}`),
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': '1',
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
