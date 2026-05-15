/**
 * /products/{slug}.json — per-product machine endpoint.
 *
 * Mirrors the Product schema emitted by /products/{slug} and the catalog
 * row in /products.json. CORS-open, cached 5 min, outbound-only checkout.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import {
  CHECKOUT_POLICY,
  COMMERCE_VERSION,
  checkoutHost,
  isPublicProduct,
  pairingsUrls,
  schemaAvailability,
  sourceKind,
  sourceLabel,
} from '../../lib/commerce';
import { shortDigest } from '../../lib/commerce-digest';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, If-None-Match, If-Modified-Since',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified, X-PointCast-Commerce-Version, X-PointCast-Commerce-Digest',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

type Props = {
  product: CollectionEntry<'products'>;
};

export const getStaticPaths: GetStaticPaths = async () => {
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));
  return products.map((product) => ({
    params: { slug: product.data.slug },
    props: { product },
  }));
};

export const GET: APIRoute<Props> = async ({ props }) => {
  const { product } = props;
  const d = product.data;
  const kind = sourceKind(d);
  const moods = d.pairsWithMood ?? [];
  const lastModifiedAt = new Date(d.addedAt.getTime() || 0).toISOString();

  const basePayload = {
    $schema: 'https://pointcast.xyz/products/{slug}.json',
    version: COMMERCE_VERSION,
    generatedAt: lastModifiedAt,
    lastModified: lastModifiedAt,
    checkoutPolicy: CHECKOUT_POLICY,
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
    effects: d.effects ?? [],
    ingredients: d.ingredients ?? [],
    pairsWithMood: moods,
    pairingsUrls: pairingsUrls(moods),
    vibeProfile: d.vibeProfile ?? null,
    addedAt: d.addedAt.toISOString(),
    author: d.author,
    source: d.source ?? null,
    sourceKind: kind,
    sourceLabel: sourceLabel(kind),
    canonical: `https://pointcast.xyz/products/${d.slug}`,
    productJson: `https://pointcast.xyz/products/${d.slug}.json`,
    shop: 'https://pointcast.xyz/shop',
    productsJson: 'https://pointcast.xyz/products.json',
    pairingsJson: 'https://pointcast.xyz/pairings.json',
    checkoutUrl: d.url,
    checkoutHost: checkoutHost(d.url),
    schemaOrg: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: d.name,
      brand: d.brand,
      description: d.description,
      url: `https://pointcast.xyz/products/${d.slug}`,
      ...(d.image && d.image.length ? { image: d.image } : {}),
      ...(d.category ? { category: d.category } : {}),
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
  const contentDigest = shortDigest(JSON.stringify(basePayload));
  const payload = { ...basePayload, contentDigest };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      ETag: `W/"${contentDigest}"`,
      'Last-Modified': lastModifiedAt,
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      'X-PointCast-Commerce-Digest': contentDigest,
      ...CORS_HEADERS,
    },
  });
};
