/**
 * /pairings.json — agent-readable index of mood pairings.
 *
 * Each mood row includes counts for blocks and products, plus links to the
 * human HTML page (/pairings/{mood}) and the machine JSON page
 * (/pairings/{mood}.json).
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
  };

  const rowMap = new Map<string, Row>();

  for (const block of blocks) {
    if (!block.data.mood) continue;
    const mood = block.data.mood;
    const row = rowMap.get(mood) ?? {
      mood,
      template: resolveMoodTemplate(mood),
      blocks: 0,
      products: 0,
    };
    row.blocks += 1;
    rowMap.set(mood, row);
  }

  for (const product of products) {
    for (const mood of product.data.pairsWithMood ?? []) {
      const row = rowMap.get(mood) ?? {
        mood,
        template: resolveMoodTemplate(mood),
        blocks: 0,
        products: 0,
      };
      row.products += 1;
      rowMap.set(mood, row);
    }
  }

  const rows = Array.from(rowMap.values()).sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));
  const withProducts = rows.filter((row) => row.products > 0).length;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast Pairings Index',
    description: 'Mood cross-index connecting PointCast editorial blocks and Good Feels products. Checkout remains outbound at canonical shop URLs.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    pairingsIndexJson: 'https://pointcast.xyz/pairings.json',
    pairingsMoodJsonTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    checkoutPolicy: CHECKOUT_POLICY,
    count: rows.length,
    moodsWithProducts: withProducts,
    moods: rows.map((row) => ({
      mood: row.mood,
      label: row.template.label,
      dek: row.template.dek,
      register: row.template.register,
      accent: row.template.accent,
      wash: row.template.wash,
      ink: row.template.ink,
      soundtrack: row.template.soundtrack,
      blocks: row.blocks,
      products: row.products,
      url: `https://pointcast.xyz/pairings/${row.mood}`,
      jsonUrl: `https://pointcast.xyz/pairings/${row.mood}.json`,
    })),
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

