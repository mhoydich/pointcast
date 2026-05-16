/**
 * /pairings.json — machine-readable mood × blocks × products cross-index.
 *
 * Mirrors the /pairings HTML index for agents and commerce integrators.
 * Each row points at /pairings/{mood} where the full editorial + commerce
 * pairing renders (with optional Sonic Postcard vibe player).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { respondWithConditionalCache } from '../lib/http-cache';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version, ETag, Last-Modified',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

type PairingRow = {
  mood: string;
  template: ReturnType<typeof resolveMoodTemplate>;
  blocksCount: number;
  productsCount: number;
  productSlugs: string[];
  vibeProfiles: string[];
  url: string;
};

export const GET: APIRoute = async ({ request }) => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const latestBlockMs = blocks
    .map((b) => (b.data.mood ? b.data.timestamp.getTime() : 0))
    .reduce((max, ms) => (ms > max ? ms : max), 0);
  const latestProductMs = products
    .map((p) => p.data.addedAt.getTime())
    .reduce((max, ms) => (ms > max ? ms : max), 0);
  const lastModified = new Date(Math.max(latestBlockMs, latestProductMs, 0));

  const rowMap = new Map<string, PairingRow>();

  function ensure(mood: string): PairingRow {
    const existing = rowMap.get(mood);
    if (existing) return existing;
    const row: PairingRow = {
      mood,
      template: resolveMoodTemplate(mood),
      blocksCount: 0,
      productsCount: 0,
      productSlugs: [],
      vibeProfiles: [],
      url: `https://pointcast.xyz/pairings/${mood}`,
    };
    rowMap.set(mood, row);
    return row;
  }

  for (const b of blocks) {
    if (!b.data.mood) continue;
    ensure(b.data.mood).blocksCount += 1;
  }

  for (const p of products) {
    const moods = p.data.pairsWithMood ?? [];
    for (const mood of moods) {
      const row = ensure(mood);
      row.productsCount += 1;
      row.productSlugs.push(p.data.slug);
      if (p.data.vibeProfile) row.vibeProfiles.push(p.data.vibeProfile);
    }
  }

  for (const row of rowMap.values()) {
    row.productSlugs = Array.from(new Set(row.productSlugs)).sort((a, b) => a.localeCompare(b));
    row.vibeProfiles = Array.from(new Set(row.vibeProfiles)).sort((a, b) => a.localeCompare(b));
  }

  const rows = Array.from(rowMap.values()).sort((a, b) => {
    const aTotal = a.blocksCount + a.productsCount;
    const bTotal = b.blocksCount + b.productsCount;
    return bTotal - aTotal || a.mood.localeCompare(b.mood);
  });

  const withProducts = rows.filter((r) => r.productsCount > 0).length;
  const withBlocks = rows.filter((r) => r.blocksCount > 0).length;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings',
    description:
      'Mood cross-index across blocks + products. Each mood row points at /pairings/{mood}, a page that co-surfaces editorial blocks, mirrored Good Feels products, and optional Sonic Postcard vibes.',
    generatedAt: lastModified.toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    checkoutPolicy: CHECKOUT_POLICY,
    moodCount: rows.length,
    withProducts,
    withBlocks,
    pairings: rows,
  };

  const body = JSON.stringify(payload, null, 2);
  return respondWithConditionalCache({
    request,
    body,
    contentType: 'application/json; charset=utf-8',
    cacheControl: 'public, max-age=300',
    lastModified,
    headers: {
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

