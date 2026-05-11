/**
 * /products/{slug}.json — machine-readable single product.
 *
 * Pairs with /products/{slug} (HTML) and /products.json (full catalog).
 * Intended for agents that want one product fetch + stable schema.org
 * Product graph without downloading the full catalog.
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
  computeCatalogFingerprint,
  computeCatalogLastModified,
} from '../../lib/commerce-fingerprint';

export const prerender = true;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, If-None-Match, If-Modified-Since',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified, X-PointCast-Commerce-Version',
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

interface Props { product: CollectionEntry<'products'>; }

export const GET: APIRoute<Props> = async ({ props }) => {
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));
  const lastModified = computeCatalogLastModified(products);
  const fingerprint = computeCatalogFingerprint(products, COMMERCE_VERSION);
  const etag = `"pc-product-${props.product.data.slug}-${fingerprint}"`;

  const p = props.product;
  const d = p.data;
  const kind = sourceKind(d);
  const lane = commerceLane(d);
  const moods = d.pairsWithMood ?? [];

  const payload = {
    $schema: 'https://pointcast.xyz/products.json',
    version: COMMERCE_VERSION,
    catalogFingerprint: fingerprint,
    catalogLastModified: lastModified.toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    url: `https://pointcast.xyz/products/${d.slug}.json`,
    pageUrl: `https://pointcast.xyz/products/${d.slug}`,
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
      canonical: `https://pointcast.xyz/products/${d.slug}`,
      checkoutUrl: d.url,
      checkoutHost: checkoutHost(d.url),
      sourceKind: kind,
      sourceLabel: sourceLabel(kind),
      laneSlug: lane,
      laneLabel: commerceLaneLabel(lane),
      laneUrl: shopLaneUrl(lane, true),
      image: d.image ?? [],
      effects: d.effects ?? [],
      ingredients: d.ingredients ?? [],
      pairsWithMood: moods,
      pairingsUrls: pairingsUrls(moods),
      vibeProfile: d.vibeProfile ?? null,
      addedAt: d.addedAt.toISOString(),
      author: d.author ?? null,
      source: d.source ?? null,
      schemaOrg: {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `https://pointcast.xyz/products/${d.slug}`,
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
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      ETag: etag,
      'Last-Modified': lastModified.toUTCString(),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
