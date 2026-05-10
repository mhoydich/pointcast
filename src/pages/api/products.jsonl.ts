/**
 * /api/products.jsonl — NDJSON feed of every Good Feels product on PointCast.
 *
 * One product per line. Each line includes `pairsWithMood` (the cross-index
 * key), `vibeProfile` (soundtrack pointer), and `pairingsUrl` — the page on
 * PointCast that renders this product alongside matching blocks + vibe.
 *
 * Agents consuming this feed can answer "what Good Feels product fits the
 * mood I'm reading" without visiting the shop directly.
 */
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { createHash } from 'node:crypto';
import {
  COMMERCE_VERSION,
  commerceLane,
  commerceLaneLabel,
  checkoutHost,
  isPublicProduct,
  pairingsUrls,
  shopLaneUrl,
  sourceKind,
  sourceLabel,
} from '../../lib/commerce';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': [
    'X-Total-Count',
    'X-Generated-At',
    'X-PointCast-Commerce-Version',
    'X-PointCast-Commerce-Latest-Added-At',
    'X-PointCast-Commerce-Fingerprint',
  ].join(', '),
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute = async () => {
  const products = (await getCollection('products', ({ data }) => isPublicProduct(data)))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const latestAddedAt = products[0]?.data.addedAt.toISOString() ?? null;
  const generatedAt = latestAddedAt ?? new Date().toISOString();

  const lines = products.map((p) => {
    const kind = sourceKind(p.data);
    const lane = commerceLane(p.data);
    const moods = p.data.pairsWithMood ?? [];
    return JSON.stringify({
      slug: p.data.slug,
      name: p.data.name,
      brand: p.data.brand,
      description: p.data.description,
      dek: p.data.dek ?? null,
      productPage: `https://pointcast.xyz/products/${p.data.slug}`,
      shopUrl: p.data.url,
      checkoutUrl: p.data.url,
      checkoutHost: checkoutHost(p.data.url),
      sourceKind: kind,
      sourceLabel: sourceLabel(kind),
      laneSlug: lane,
      laneLabel: commerceLaneLabel(lane),
      laneUrl: shopLaneUrl(lane, true),
      image: p.data.image ?? null,
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      availability: p.data.availability,
      category: p.data.category ?? null,
      effects: p.data.effects ?? [],
      ingredients: p.data.ingredients ?? [],
      pairsWithMood: moods,
      vibeProfile: p.data.vibeProfile ?? null,
      pairingsUrls: pairingsUrls(moods),
      addedAt: p.data.addedAt.toISOString(),
      author: p.data.author,
      source: p.data.source ?? null,
    });
  }).join('\n') + '\n';

  const fingerprintSha256 = createHash('sha256').update(lines).digest('hex');

  return new Response(lines, {
    status: 200,
    headers: {
      'Content-Type': 'application/x-ndjson; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(products.length),
      'X-Generated-At': generatedAt,
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      'X-PointCast-Commerce-Latest-Added-At': latestAddedAt ?? generatedAt,
      'X-PointCast-Commerce-Fingerprint': fingerprintSha256,
      ...CORS_HEADERS,
    },
  });
};
