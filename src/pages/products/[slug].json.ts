/**
 * /products/{slug}.json — per-product machine endpoint.
 *
 * One JSON response per file in src/content/products/. Designed for agents
 * that want a single product without paging through the full catalog.
 *
 * Checkout stays outbound at the canonical shop URL.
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
  return products.map((p) => ({ params: { slug: p.data.slug }, props: { product: p } }));
}

type Props = { product?: CollectionEntry<'products'> };

export const GET: APIRoute = async ({ params, props }) => {
  const slug = params.slug;
  const product = (props as Props).product;

  if (!slug || !product) {
    return new Response(JSON.stringify({ error: 'not found' }, null, 2), {
      status: 404,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        ...CORS_HEADERS,
      },
    });
  }

  const d = product.data;
  const kind = sourceKind(d);
  const lane = commerceLane(d);
  const moods = d.pairsWithMood ?? [];

  const payload = {
    $schema: `https://pointcast.xyz/products/${slug}.json`,
    version: COMMERCE_VERSION,
    kind: 'product',
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    product: {
      slug: d.slug,
      name: d.name,
      brand: d.brand,
      description: d.description,
      dek: d.dek ?? null,
      category: d.category ?? null,
      availability: d.availability,
      priceUsd: d.priceUsd ?? null,
      currency: d.currency,
      image: d.image ?? [],
      productPage: `https://pointcast.xyz/products/${d.slug}`,
      productJson: `https://pointcast.xyz/products/${d.slug}.json`,
      checkoutUrl: d.url,
      checkoutHost: checkoutHost(d.url),
      sourceKind: kind,
      sourceLabel: sourceLabel(kind),
      laneSlug: lane,
      laneLabel: commerceLaneLabel(lane),
      laneUrl: shopLaneUrl(lane, true),
      effects: d.effects ?? [],
      ingredients: d.ingredients ?? [],
      pairsWithMood: moods,
      pairingsUrls: pairingsUrls(moods),
      vibeProfile: d.vibeProfile ?? null,
      addedAt: d.addedAt.toISOString(),
      author: d.author,
      source: d.source ?? null,
    },
    schemaOrg: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: d.name,
      brand: d.brand,
      description: d.description,
      url: `https://pointcast.xyz/products/${d.slug}`,
      ...(d.image && d.image.length ? { image: d.image } : {}),
      ...(d.category ? { category: d.category } : {}),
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

