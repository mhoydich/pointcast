/**
 * /pairings.json — machine-readable index of every pairing mood.
 *
 * Mirrors /pairings (HTML) in a compact JSON form for agents and crawlers.
 * CORS-open. Cached 5 min — moods shift only when blocks/products publish.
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

type PairingRow = {
  mood: string;
  blocks: number;
  products: number;
  vibeProfile: string | null;
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, PairingRow>();

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const row = rowMap.get(b.data.mood) ?? { mood: b.data.mood, blocks: 0, products: 0, vibeProfile: null };
    row.blocks += 1;
    rowMap.set(b.data.mood, row);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const row = rowMap.get(mood) ?? { mood, blocks: 0, products: 0, vibeProfile: null };
      row.products += 1;
      if (!row.vibeProfile && p.data.vibeProfile) row.vibeProfile = p.data.vibeProfile;
      rowMap.set(mood, row);
    });
  });

  const rows = Array.from(rowMap.values()).sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Machine-readable mood index that cross-links editorial blocks and Good Feels products. Each mood maps to /pairings/{mood}. Checkout remains outbound-only.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    count: rows.length,
    pairings: rows.map((row) => {
      const template = resolveMoodTemplate(row.mood);
      const soundtrack = getSoundtrack(template.soundtrack);
      return {
        mood: row.mood,
        label: template.label,
        url: `https://pointcast.xyz/pairings/${row.mood}`,
        blocks: row.blocks,
        products: row.products,
        vibeProfile: row.vibeProfile,
        template: {
          slug: template.slug,
          dek: template.dek,
          register: template.register,
          accent: template.accent,
          wash: template.wash,
          ink: template.ink,
          soundtrack: template.soundtrack,
          agentUse: template.agentUse,
        },
        ...(soundtrack ? { soundtrack } : {}),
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
