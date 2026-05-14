/**
 * /products/{slug}.json — per-product machine endpoint.
 *
 * Small, cacheable JSON surface so agents can fetch one product without
 * downloading the entire catalog. CORS-open. Checkout stays outbound.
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
import {
  digestFromString,
  etagFromString,
  stableLastModified,
  toUtcHttpDate,
} from '../../lib/http-cache';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, If-None-Match, If-Modified-Since',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified, X-PointCast-Commerce-Digest, X-PointCast-Commerce-Version, X-PointCast-Product-Slug',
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
  const kind = sourceKind(product.data);
  const lane = commerceLane(product.data);
  const moods = product.data.pairsWithMood ?? [];

  const lastModifiedDate = stableLastModified([product.data.addedAt]);
  const generatedAt = lastModifiedDate.toISOString();
  const contentDigest = digestFromString([
    product.data.slug,
    product.data.addedAt.toISOString(),
    product.data.url,
    product.data.availability,
    String(product.data.priceUsd ?? ''),
    product.data.currency,
    product.data.category ?? '',
    moods.join('|'),
  ].join('\t'));

  const payload = {
    $schema: 'https://pointcast.xyz/products.json',
    version: COMMERCE_VERSION,
    generatedAt,
    lastModified: generatedAt,
    contentDigest,
    checkoutPolicy: CHECKOUT_POLICY,
    product: {
      slug: product.data.slug,
      name: product.data.name,
      brand: product.data.brand,
      description: product.data.description,
      dek: product.data.dek ?? null,
      url: product.data.url,
      canonical: `https://pointcast.xyz/products/${product.data.slug}`,
      productJson: `https://pointcast.xyz/products/${product.data.slug}.json`,
      checkoutHost: checkoutHost(product.data.url),
      sourceKind: kind,
      sourceLabel: sourceLabel(kind),
      laneSlug: lane,
      laneLabel: commerceLaneLabel(lane),
      laneUrl: shopLaneUrl(lane, true),
      image: product.data.image ?? [],
      priceUsd: product.data.priceUsd ?? null,
      currency: product.data.currency,
      availability: product.data.availability,
      availabilitySchemaOrg: schemaAvailability(product.data.availability),
      category: product.data.category ?? null,
      effects: product.data.effects ?? [],
      ingredients: product.data.ingredients ?? [],
      pairsWithMood: moods,
      pairingsUrls: pairingsUrls(moods),
      vibeProfile: product.data.vibeProfile ?? null,
      addedAt: product.data.addedAt.toISOString(),
      author: product.data.author,
      source: product.data.source ?? null,
      schemaOrg: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `https://pointcast.xyz/products/${product.data.slug}`,
        name: product.data.name,
        brand: product.data.brand,
        description: product.data.description,
        url: `https://pointcast.xyz/products/${product.data.slug}`,
        ...(product.data.image && product.data.image.length ? { image: product.data.image } : {}),
        ...(product.data.category ? { category: product.data.category } : {}),
        ...(product.data.priceUsd !== undefined ? {
          offers: {
            '@type': 'Offer',
            price: product.data.priceUsd,
            priceCurrency: product.data.currency,
            availability: schemaAvailability(product.data.availability),
            url: product.data.url,
          },
        } : {}),
      },
    },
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
    'X-PointCast-Commerce-Version': COMMERCE_VERSION,
    'X-PointCast-Product-Slug': product.data.slug,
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
