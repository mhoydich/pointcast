/**
 * /pairings.json — machine-readable mood cross-index.
 *
 * Indexes every mood slug used by at least one Block OR at least one
 * Product pairing tag. Each mood links to:
 *   - the human page: /pairings/{mood}
 *   - the detailed JSON: /pairings/{mood}.json
 *
 * Checkout remains outbound-only; this is discovery metadata only.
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

type MoodRow = {
  mood: string;
  template: ReturnType<typeof resolveMoodTemplate>;
  blocks: string[];
  products: string[];
  vibeProfiles: string[];
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, MoodRow>();
  const getRow = (mood: string) => {
    const existing = rowMap.get(mood);
    if (existing) return existing;
    const row: MoodRow = {
      mood,
      template: resolveMoodTemplate(mood),
      blocks: [],
      products: [],
      vibeProfiles: [],
    };
    rowMap.set(mood, row);
    return row;
  };

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const row = getRow(b.data.mood);
    row.blocks.push(b.data.id);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const row = getRow(mood);
      row.products.push(p.data.slug);
      if (p.data.vibeProfile) row.vibeProfiles.push(p.data.vibeProfile);
    });
  });

  const rows = Array.from(rowMap.values())
    .map((row) => ({
      ...row,
      blocks: Array.from(new Set(row.blocks)).sort(),
      products: Array.from(new Set(row.products)).sort(),
      vibeProfiles: Array.from(new Set(row.vibeProfiles)).sort(),
    }))
    .sort((a, b) => (b.blocks.length + b.products.length) - (a.blocks.length + a.products.length));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast Pairings Index',
    description: 'Mood cross-index mapping blocks + products. Links to per-mood pages and per-mood JSON detail.',
    generatedAt: new Date().toISOString(),
    count: rows.length,
    endpoints: {
      shop: 'https://pointcast.xyz/shop',
      shopJson: 'https://pointcast.xyz/shop.json',
      products: 'https://pointcast.xyz/products',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    },
    moods: rows.map((row) => ({
      mood: row.mood,
      label: row.template.label,
      register: row.template.register,
      dek: row.template.dek,
      accent: row.template.accent,
      wash: row.template.wash,
      ink: row.template.ink,
      counts: {
        blocks: row.blocks.length,
        products: row.products.length,
      },
      urls: {
        page: `https://pointcast.xyz/pairings/${row.mood}`,
        json: `https://pointcast.xyz/pairings/${row.mood}.json`,
      },
      samples: {
        blockIds: row.blocks.slice(0, 5),
        productSlugs: row.products.slice(0, 5),
        vibeProfiles: row.vibeProfiles.slice(0, 5),
      },
    })),
    notes: {
      freshness: 'Static build output; regenerated on each publish.',
      policy: 'Discovery-only. Checkout stays outbound at canonical shop URLs.',
    },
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

