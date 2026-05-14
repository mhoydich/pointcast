/**
 * /products/{slug}.json — machine-readable per-product detail.
 *
 * Companion to /products/{slug}. Mirrors the product content entry plus
 * computed commerce routing metadata (lane, checkout host, pairings URLs).
 * CORS-open. Checkout stays outbound — this endpoint never captures PII.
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
  return products.map((product) => ({
    params: { slug: product.data.slug },
    props: { product },
  }));
}

type Props = { product: CollectionEntry<'products'> };

export const GET: APIRoute<Props> = async ({ props }) => {
  const { product } = props;
  const d = product.data;
  const kind = sourceKind(d);
  const lane = commerceLane(d);
  const moods = d.pairsWithMood ?? [];

  const payload = {
    $schema: 'https://pointcast.xyz/products/{slug}.json',
    version: COMMERCE_VERSION,
    slug: d.slug,
    name: d.name,
    brand: d.brand,
    description: d.description,
    dek: d.dek ?? null,
    category: d.category ?? null,
    availability: d.availability,
    priceUsd: d.priceUsd ?? null,
    currency: d.currency,
    effects: d.effects ?? [],
    ingredients: d.ingredients ?? [],
    image: d.image ?? [],
    pairsWithMood: moods,
    pairingsUrls: pairingsUrls(moods),
    vibeProfile: d.vibeProfile ?? null,
    addedAt: d.addedAt.toISOString(),
    author: d.author,
    source: d.source ?? null,
    urls: {
      canonical: `https://pointcast.xyz/products/${d.slug}`,
      json: `https://pointcast.xyz/products/${d.slug}.json`,
      shop: d.url,
      checkout: d.url,
      checkoutHost: checkoutHost(d.url),
    },
    checkoutPolicy: CHECKOUT_POLICY,
    routing: {
      sourceKind: kind,
      sourceLabel: sourceLabel(kind),
      laneSlug: lane,
      laneLabel: commerceLaneLabel(lane),
      laneUrl: shopLaneUrl(lane, true),
    },
    schemaOrg: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: d.name,
      brand: d.brand,
      description: d.description,
      url: `https://pointcast.xyz/products/${d.slug}`,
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

