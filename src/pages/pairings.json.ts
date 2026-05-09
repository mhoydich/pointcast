/**
 * /pairings.json — agent-readable index of moods that cross-link blocks and products.
 *
 * Complements the human page at /pairings by exposing counts + templates and
 * stable links to the per-mood JSON payloads at /pairings/{mood}.json.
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
    blocks: number;
    products: number;
    vibeProfile: string | null;
  };

  const rowMap = new Map<string, Row>();

  blocks.forEach((block) => {
    if (!block.data.mood) return;
    const mood = block.data.mood;
    const row = rowMap.get(mood) ?? {
      mood,
      template: resolveMoodTemplate(mood),
      blocks: 0,
      products: 0,
      vibeProfile: null,
    };
    row.blocks += 1;
    rowMap.set(mood, row);
  });

  products.forEach((product) => {
    const moods = product.data.pairsWithMood ?? [];
    moods.forEach((mood) => {
      const row = rowMap.get(mood) ?? {
        mood,
        template: resolveMoodTemplate(mood),
        blocks: 0,
        products: 0,
        vibeProfile: null,
      };
      row.products += 1;
      if (!row.vibeProfile && product.data.vibeProfile) row.vibeProfile = product.data.vibeProfile;
      rowMap.set(mood, row);
    });
  });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index that links blocks, products, and soundtrack templates. Checkout stays outbound at canonical shop URLs.',
    generatedAt: new Date().toISOString(),
    count: rows.length,
    urls: {
      html: 'https://pointcast.xyz/pairings',
      moodHtmlTemplate: 'https://pointcast.xyz/pairings/{mood}',
      moodJsonTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    },
    moods: rows.map((row) => ({
      mood: row.mood,
      label: row.template.label,
      dek: row.template.dek,
      register: row.template.register,
      accent: row.template.accent,
      wash: row.template.wash,
      ink: row.template.ink,
      blocks: row.blocks,
      products: row.products,
      vibeProfile: row.vibeProfile,
      url: `https://pointcast.xyz/pairings/${row.mood}`,
      json: `https://pointcast.xyz/pairings/${row.mood}.json`,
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

