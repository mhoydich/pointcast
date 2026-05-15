/**
 * /products/{slug}.json — machine-readable per-product payload.
 *
 * Mirrors the product fields used by /products.json (catalog) with a single
 * product as the root entity. CORS-open. Cached 5 min.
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

export async function getStaticPaths() {
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));
  return products.map((product) => ({
    params: { slug: product.data.slug },
    props: { product },
  }));
}

interface Props {
  product: CollectionEntry<'products'>;
}

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute<Props> = async ({ props }) => {
  const { product } = props;
  const d = product.data;
  const kind = sourceKind(d);
  const lane = commerceLane(d);
  const moods = d.pairsWithMood ?? [];

  const payload = {
    $schema: 'https://pointcast.xyz/products.json',
    version: COMMERCE_VERSION,
    checkoutPolicy: CHECKOUT_POLICY,
    generatedAt: new Date().toISOString(),
    slug: d.slug,
    name: d.name,
    brand: d.brand,
    description: d.description,
    dek: d.dek ?? null,
    url: d.url,
    canonical: `https://pointcast.xyz/products/${d.slug}`,
    json: `https://pointcast.xyz/products/${d.slug}.json`,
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
      url: `https://pointcast.xyz/products/${d.slug}`,
      ...(d.image && d.image.length ? { image: d.image } : {}),
      ...(d.priceUsd !== undefined
        ? {
            offers: {
              '@type': 'Offer',
              price: d.priceUsd,
              priceCurrency: d.currency,
              availability: schemaAvailability(d.availability),
              url: d.url,
            },
          }
        : {}),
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

