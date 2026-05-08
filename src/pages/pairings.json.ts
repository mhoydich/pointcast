/**
 * /pairings.json — machine-readable index of mood pairings.
 *
 * Mirrors the /pairings page: counts of blocks + products per mood, plus
 * stable URLs for /pairings/{mood} and /pairings/{mood}.json.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { getSoundtrack, resolveMoodTemplate } from '../lib/moods-soundtracks';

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

type Row = {
  mood: string;
  blocks: number;
  products: number;
  vibeProfile: string | null;
  template: ReturnType<typeof resolveMoodTemplate>;
};

function ensureRow(map: Map<string, Row>, mood: string): Row {
  const existing = map.get(mood);
  if (existing) return existing;
  const created: Row = {
    mood,
    blocks: 0,
    products: 0,
    vibeProfile: null,
    template: resolveMoodTemplate(mood),
  };
  map.set(mood, created);
  return created;
}

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, Row>();

  blocks.forEach((block) => {
    if (!block.data.mood) return;
    const row = ensureRow(rowMap, block.data.mood);
    row.blocks += 1;
  });

  products.forEach((product) => {
    const moods = product.data.pairsWithMood ?? [];
    moods.forEach((mood) => {
      const row = ensureRow(rowMap, mood);
      row.products += 1;
      if (!row.vibeProfile && product.data.vibeProfile) row.vibeProfile = product.data.vibeProfile;
    });
  });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const withProducts = rows.filter((row) => row.products > 0).length;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast Pairings',
    description: 'Index of every mood that appears on at least one published block or public product. Use /pairings/{mood}.json for the full cross-index payload.',
    generatedAt: new Date().toISOString(),
    count: rows.length,
    withProducts,
    pairingsUrl: 'https://pointcast.xyz/pairings',
    moodUrlTemplate: 'https://pointcast.xyz/pairings/{mood}',
    moodJsonUrlTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    rows: rows.map((row) => {
      const soundtrack = getSoundtrack(row.template.soundtrack);
      return {
        mood: row.mood,
        label: row.template.label,
        dek: row.template.dek,
        register: row.template.register,
        accent: row.template.accent,
        wash: row.template.wash,
        ink: row.template.ink,
        soundtrack: soundtrack ? {
          id: row.template.soundtrack,
          label: soundtrack.label,
          url: soundtrack.url,
          source: soundtrack.source,
          description: soundtrack.description,
        } : null,
        blocks: row.blocks,
        products: row.products,
        vibeProfile: row.vibeProfile,
        url: `https://pointcast.xyz/pairings/${row.mood}`,
        jsonUrl: `https://pointcast.xyz/pairings/${row.mood}.json`,
      };
    }),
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

