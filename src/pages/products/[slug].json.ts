/**
 * /products/{slug}.json — per-product machine-readable payload.
 *
 * Built for agents and integrators who want a single product without
 * downloading /products.json or streaming /api/products.jsonl.
 *
 * Checkout stays outbound-only at the canonical product URL.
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
  'Access-Control-Expose-Headers': 'X-PointCast-Commerce-Version',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export async function getStaticPaths() {
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));
  return products.map((p) => ({ params: { slug: p.data.slug } }));
}

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug;
  if (!slug) {
    return new Response(JSON.stringify({ error: 'missing slug' }, null, 2), {
      status: 400,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
        ...CORS_HEADERS,
      },
    });
  }

  const matches = await getCollection('products', ({ data }) => isPublicProduct(data) && data.slug === slug);
  const product = matches[0];

  if (!product) {
    return new Response(JSON.stringify({ error: 'not found', slug }, null, 2), {
      status: 404,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
        'X-PointCast-Commerce-Version': COMMERCE_VERSION,
        ...CORS_HEADERS,
      },
    });
  }

  const p = product.data;
  const kind = sourceKind(p);
  const lane = commerceLane(p);
  const moods = p.pairsWithMood ?? [];

  const payload = {
    $schema: `https://pointcast.xyz/products/${p.slug}.json`,
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    product: {
      slug: p.slug,
      name: p.name,
      brand: p.brand,
      description: p.description,
      dek: p.dek ?? null,
      productPage: `https://pointcast.xyz/products/${p.slug}`,
      jsonUrl: `https://pointcast.xyz/products/${p.slug}.json`,
      checkoutUrl: p.url,
      checkoutHost: checkoutHost(p.url),
      sourceKind: kind,
      sourceLabel: sourceLabel(kind),
      laneSlug: lane,
      laneLabel: commerceLaneLabel(lane),
      laneUrl: shopLaneUrl(lane, true),
      image: p.image ?? [],
      priceUsd: p.priceUsd ?? null,
      currency: p.currency,
      availability: p.availability,
      category: p.category ?? null,
      effects: p.effects ?? [],
      ingredients: p.ingredients ?? [],
      pairsWithMood: moods,
      pairingsUrls: pairingsUrls(moods),
      vibeProfile: p.vibeProfile ?? null,
      addedAt: p.addedAt.toISOString(),
      author: p.author,
      source: p.source ?? null,
      schemaOrg: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: p.name,
        brand: p.brand,
        description: p.description,
        url: `https://pointcast.xyz/products/${p.slug}`,
        ...(p.image && p.image.length ? { image: p.image } : {}),
        ...(p.priceUsd !== undefined ? {
          offers: {
            '@type': 'Offer',
            price: p.priceUsd,
            priceCurrency: p.currency,
            availability: schemaAvailability(p.availability),
            url: p.url,
          },
        } : {}),
      },
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
