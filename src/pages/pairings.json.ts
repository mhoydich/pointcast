/**
 * /pairings.json — machine-readable index of every mood pairing.
 *
 * Mirrors /pairings for agents. Each mood row links to:
 *  - /pairings/{mood} (human surface)
 *  - /pairings/{mood}.json (agent surface: blocks + products)
 *
 * Checkout stays outbound-only; PointCast is discovery + routing.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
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
    blocks: number;
    products: number;
    url: string;
    jsonUrl: string;
  };

  const rowMap = new Map<string, Row>();
  const ensure = (mood: string) => {
    const existing = rowMap.get(mood);
    if (existing) return existing;
    const template = resolveMoodTemplate(mood);
    const row: Row = {
      mood,
      template,
      blocks: 0,
      products: 0,
      url: `https://pointcast.xyz/pairings/${mood}`,
      jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
    };
    rowMap.set(mood, row);
    return row;
  };

  for (const b of blocks) {
    if (!b.data.mood) continue;
    ensure(b.data.mood).blocks += 1;
  }
  for (const p of products) {
    for (const mood of p.data.pairsWithMood ?? []) {
      ensure(mood).products += 1;
    }
  }

  const rows = Array.from(rowMap.values()).sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));
  const withProducts = rows.filter((r) => r.products > 0).length;
  const withBlocks = rows.filter((r) => r.blocks > 0).length;

  const newestBlockMs = blocks.reduce((max, b) => Math.max(max, b.data.timestamp.getTime()), 0);
  const newestProductMs = products.reduce((max, p) => Math.max(max, p.data.addedAt.getTime()), 0);
  const newestMs = Math.max(newestBlockMs, newestProductMs);
  const generatedAt = new Date((newestMs || Date.now())).toISOString();

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index linking blocks and products. Each mood row resolves to /pairings/{mood}.json with enough metadata to route into /b/{id}.json and /products/{slug}.',
    generatedAt,
    homepage: 'https://pointcast.xyz/pairings',
    checkoutPolicy: CHECKOUT_POLICY,
    count: rows.length,
    withProducts,
    withBlocks,
    moods: rows.map((r) => ({
      mood: r.mood,
      prettyMood: r.template.label,
      register: r.template.register,
      template: r.template,
      counts: {
        blocks: r.blocks,
        products: r.products,
        total: r.blocks + r.products,
      },
      url: r.url,
      jsonUrl: r.jsonUrl,
    })),
    ...(rows.length === 0 ? {
      note: 'No pairings yet. A pairing exists when at least one block declares mood=... or at least one product declares pairsWithMood=[...].',
    } : {}),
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

