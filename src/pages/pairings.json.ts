/**
 * /pairings.json — machine-readable mood cross-index.
 *
 * Mirrors /pairings (HTML) as JSON for agents that want a single request:
 * mood → { blockCount, productCount, vibeProfile? } plus the mood template
 * palette/register metadata.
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

type Row = {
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

  const rowMap = new Map<string, Row>();

  blocks.forEach((b) => {
    const mood = b.data.mood;
    if (!mood) return;
    const row = rowMap.get(mood) ?? { mood, blocks: 0, products: 0, vibeProfile: null };
    row.blocks += 1;
    rowMap.set(mood, row);
  });

  products.forEach((p) => {
    const moods = p.data.pairsWithMood ?? [];
    moods.forEach((mood) => {
      const row = rowMap.get(mood) ?? { mood, blocks: 0, products: 0, vibeProfile: null };
      row.products += 1;
      if (!row.vibeProfile && p.data.vibeProfile) row.vibeProfile = p.data.vibeProfile;
      rowMap.set(mood, row);
    });
  });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products))
    .map((row) => {
      const template = resolveMoodTemplate(row.mood);
      return {
        mood: row.mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        soundtrack: template.soundtrack,
        agentUse: template.agentUse,
        prompts: template.prompts,
        blocks: row.blocks,
        products: row.products,
        total: row.blocks + row.products,
        vibeProfile: row.vibeProfile,
        url: `https://pointcast.xyz/pairings/${row.mood}`,
      };
    });

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index across blocks, products, and vibe. Agents can discover which moods have inventory (products), editorial context (blocks), and soundtrack cues (vibeProfile).',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    products: 'https://pointcast.xyz/products',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    count: rows.length,
    moodsWithProducts: rows.filter((r) => r.products > 0).length,
    moodsWithBlocks: rows.filter((r) => r.blocks > 0).length,
    moodsWithVibe: rows.filter((r) => Boolean(r.vibeProfile)).length,
    rows,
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

