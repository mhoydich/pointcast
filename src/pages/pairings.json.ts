/**
 * /pairings.json — machine-readable mood→(blocks,products) cross-index.
 *
 * Designed for agents: one request yields every mood slug, a stable URL,
 * counts, and small samples for joining against /api/blocks.jsonl and
 * /products.json without scanning the whole corpus first.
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

  // Keep samples small and stable: newest-first for blocks, newest-first for products.
  const sortedBlocks = blocks.sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());
  const sortedProducts = products.sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const blockIdsByMood = new Map<string, string[]>();
  const blockCountByMood = new Map<string, number>();
  for (const b of sortedBlocks) {
    const mood = b.data.mood;
    if (!mood) continue;
    const list = blockIdsByMood.get(mood) ?? [];
    if (list.length < 5) list.push(b.data.id);
    blockIdsByMood.set(mood, list);
    blockCountByMood.set(mood, (blockCountByMood.get(mood) ?? 0) + 1);
  }

  const productSlugsByMood = new Map<string, string[]>();
  const vibeProfilesByMood = new Map<string, string[]>();
  for (const p of sortedProducts) {
    const moods = p.data.pairsWithMood ?? [];
    for (const mood of moods) {
      const slugs = productSlugsByMood.get(mood) ?? [];
      slugs.push(p.data.slug);
      productSlugsByMood.set(mood, slugs);

      const vibe = p.data.vibeProfile;
      if (vibe) {
        const vibes = vibeProfilesByMood.get(mood) ?? [];
        if (!vibes.includes(vibe)) vibes.push(vibe);
        vibeProfilesByMood.set(mood, vibes);
      }
    }
  }

  const moods = new Set<string>([
    ...blockIdsByMood.keys(),
    ...productSlugsByMood.keys(),
  ]);

  const rows = Array.from(moods)
    .map((mood) => {
      const template = resolveMoodTemplate(mood);
      const blockIds = blockIdsByMood.get(mood) ?? [];
      const productSlugs = productSlugsByMood.get(mood) ?? [];
      const vibeProfiles = vibeProfilesByMood.get(mood) ?? [];
      return {
        mood,
        template,
        blocks: blockCountByMood.get(mood) ?? 0,
        products: productSlugs.length,
        blockIdsRecent: blockIds,
        productSlugs,
        vibeProfiles,
      };
    })
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index mapping blocks ↔ products ↔ vibe cues. Checkout stays outbound; PointCast is discovery + routing only.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    count: rows.length,
    pairings: rows.map((r) => ({
      slug: r.mood,
      label: r.template.label,
      dek: r.template.dek,
      register: r.template.register,
      soundtrack: r.template.soundtrack,
      palette: { accent: r.template.accent, wash: r.template.wash, ink: r.template.ink },
      url: `https://pointcast.xyz/pairings/${r.mood}`,
      blocksCount: r.blocks,
      productsCount: r.products,
      blockIdsRecent: r.blockIdsRecent,
      productSlugs: r.productSlugs,
      vibeProfiles: r.vibeProfiles,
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

