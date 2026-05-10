/**
 * /pairings.json — machine-readable index of the commerce-editorial cross-index.
 *
 * Lists every mood slug that appears on at least one block OR at least one
 * product's `pairsWithMood`. Each mood row links to the human page
 * (/pairings/{mood}) and its JSON mirror (/pairings/{mood}.json).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version',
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
    counts: { blocks: number; products: number; total: number };
    freshest: { block: string | null; product: string | null };
    vibeProfile: string | null;
    url: string;
    jsonUrl: string;
    sample: { blockIds: string[]; productSlugs: string[] };
  };

  const byMood = new Map<string, Row>();
  const freshestBlockMs = new Map<string, number>();
  const freshestProductMs = new Map<string, number>();

  function ensure(mood: string): Row {
    let row = byMood.get(mood);
    if (!row) {
      row = {
        mood,
        template: resolveMoodTemplate(mood),
        counts: { blocks: 0, products: 0, total: 0 },
        freshest: { block: null, product: null },
        vibeProfile: null,
        url: `https://pointcast.xyz/pairings/${mood}`,
        jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
        sample: { blockIds: [], productSlugs: [] },
      };
      byMood.set(mood, row);
      freshestBlockMs.set(mood, 0);
      freshestProductMs.set(mood, 0);
    }
    return row;
  }

  for (const block of blocks) {
    if (!block.data.mood) continue;
    const row = ensure(block.data.mood);
    row.counts.blocks += 1;
    row.counts.total += 1;
    const ms = block.data.timestamp.getTime();
    if (ms > (freshestBlockMs.get(row.mood) ?? 0)) freshestBlockMs.set(row.mood, ms);
  }

  for (const product of products) {
    for (const mood of product.data.pairsWithMood ?? []) {
      const row = ensure(mood);
      row.counts.products += 1;
      row.counts.total += 1;
      const ms = product.data.addedAt.getTime();
      if (ms > (freshestProductMs.get(row.mood) ?? 0)) freshestProductMs.set(row.mood, ms);
      if (!row.vibeProfile && product.data.vibeProfile) row.vibeProfile = product.data.vibeProfile;
    }
  }

  for (const row of byMood.values()) {
    const blockMs = freshestBlockMs.get(row.mood) ?? 0;
    const productMs = freshestProductMs.get(row.mood) ?? 0;
    row.freshest.block = blockMs ? new Date(blockMs).toISOString() : null;
    row.freshest.product = productMs ? new Date(productMs).toISOString() : null;
    row.sample.blockIds = blocks
      .filter((b) => b.data.mood === row.mood)
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
      .slice(0, 3)
      .map((b) => b.data.id);
    row.sample.productSlugs = products
      .filter((p) => (p.data.pairsWithMood ?? []).includes(row.mood))
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
      .slice(0, 3)
      .map((p) => p.data.slug);
  }

  const rows = Array.from(byMood.values()).sort((a, b) => {
    if (b.counts.total !== a.counts.total) return b.counts.total - a.counts.total;
    const aFresh = Math.max(freshestBlockMs.get(a.mood) ?? 0, freshestProductMs.get(a.mood) ?? 0);
    const bFresh = Math.max(freshestBlockMs.get(b.mood) ?? 0, freshestProductMs.get(b.mood) ?? 0);
    return bFresh - aFresh;
  });

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description:
      'Mood cross-index connecting blocks (editorial) and products (commerce). Each mood row links to /pairings/{mood} (HTML) and /pairings/{mood}.json (machine-readable).',
    generatedAt: new Date().toISOString(),
    home: 'https://pointcast.xyz/pairings',
    count: rows.length,
    endpoints: {
      shopJson: 'https://pointcast.xyz/shop.json',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      pairingsIndexJson: 'https://pointcast.xyz/pairings.json',
      pairingsMoodJsonTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    },
    moods: rows,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

