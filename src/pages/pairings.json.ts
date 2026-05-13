/**
 * /pairings.json — machine-readable index of every mood pairing.
 *
 * Mirrors /pairings (HTML) as JSON so agents can discover which moods have
 * editorial blocks, which have Good Feels products, and where to fetch the
 * per-mood JSON payload at /pairings/{mood}.json.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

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

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  type Row = {
    mood: string;
    template: ReturnType<typeof resolveMoodTemplate>;
    blocksCount: number;
    productsCount: number;
    totalCount: number;
    freshest: string | null;
    url: string;
    jsonUrl: string;
    sampleBlockIds: string[];
    sampleProductSlugs: string[];
    vibeProfiles: string[];
  };

  const rows = new Map<string, Row>();
  const freshestMs = new Map<string, number>();

  function ensure(mood: string): Row {
    let row = rows.get(mood);
    if (!row) {
      row = {
        mood,
        template: resolveMoodTemplate(mood),
        blocksCount: 0,
        productsCount: 0,
        totalCount: 0,
        freshest: null,
        url: `https://pointcast.xyz/pairings/${mood}`,
        jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
        sampleBlockIds: [],
        sampleProductSlugs: [],
        vibeProfiles: [],
      };
      rows.set(mood, row);
      freshestMs.set(mood, 0);
    }
    return row;
  }

  for (const block of blocks) {
    if (!block.data.mood) continue;
    const row = ensure(block.data.mood);
    row.blocksCount += 1;
    row.totalCount += 1;
    const ms = block.data.timestamp.getTime();
    if (ms > (freshestMs.get(row.mood) ?? 0)) freshestMs.set(row.mood, ms);
  }

  for (const product of products) {
    for (const mood of product.data.pairsWithMood ?? []) {
      const row = ensure(mood);
      row.productsCount += 1;
      row.totalCount += 1;
      const ms = product.data.addedAt.getTime();
      if (ms > (freshestMs.get(row.mood) ?? 0)) freshestMs.set(row.mood, ms);
      if (product.data.vibeProfile) row.vibeProfiles.push(product.data.vibeProfile);
    }
  }

  for (const row of rows.values()) {
    row.freshest = new Date(freshestMs.get(row.mood) ?? 0).toISOString();
    row.sampleBlockIds = blocks
      .filter((b) => b.data.mood === row.mood)
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
      .slice(0, 3)
      .map((b) => b.data.id);
    row.sampleProductSlugs = products
      .filter((p) => (p.data.pairsWithMood ?? []).includes(row.mood))
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
      .slice(0, 3)
      .map((p) => p.data.slug);
    row.vibeProfiles = Array.from(new Set(row.vibeProfiles)).sort();
  }

  const sorted = Array.from(rows.values()).sort(
    (a, b) =>
      b.totalCount - a.totalCount ||
      (freshestMs.get(b.mood) ?? 0) - (freshestMs.get(a.mood) ?? 0),
  );

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast Pairings',
    description:
      'Index of mood pairings that cross-link PointCast editorial blocks with Good Feels products. Pairings are the commerce-editorial loop: mood → blocks + products + vibe.',
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    homepage: 'https://pointcast.xyz/pairings',
    pairingJsonTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    count: sorted.length,
    withProducts: sorted.filter((row) => row.productsCount > 0).length,
    pairings: sorted,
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

