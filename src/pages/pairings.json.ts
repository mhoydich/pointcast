/**
 * /pairings.json — machine-readable mood pairings index.
 *
 * Cross-indexes every mood that appears on at least one block OR at least one
 * product (`pairsWithMood`). Each entry points at both the HTML pairing page
 * and the JSON mirror for that mood.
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

  const moods = new Set<string>();
  blocks.forEach((b) => { if (b.data.mood) moods.add(b.data.mood); });
  products.forEach((p) => { (p.data.pairsWithMood ?? []).forEach((m) => moods.add(m)); });

  const blockCount = new Map<string, number>();
  blocks.forEach((b) => {
    if (!b.data.mood) return;
    blockCount.set(b.data.mood, (blockCount.get(b.data.mood) ?? 0) + 1);
  });

  const productCount = new Map<string, number>();
  const vibeProfileByMood = new Map<string, string>();
  products.forEach((p) => {
    const moodsForProduct = p.data.pairsWithMood ?? [];
    moodsForProduct.forEach((m) => {
      productCount.set(m, (productCount.get(m) ?? 0) + 1);
      if (!vibeProfileByMood.has(m) && p.data.vibeProfile) vibeProfileByMood.set(m, p.data.vibeProfile);
    });
  });

  const rows = Array.from(moods)
    .map((mood) => {
      const template = resolveMoodTemplate(mood);
      const blocksForMood = blockCount.get(mood) ?? 0;
      const productsForMood = productCount.get(mood) ?? 0;
      return {
        mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        counts: { blocks: blocksForMood, products: productsForMood, total: blocksForMood + productsForMood },
        url: `https://pointcast.xyz/pairings/${mood}`,
        jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
        vibeProfile: vibeProfileByMood.get(mood) ?? null,
      };
    })
    .sort((a, b) => (b.counts.total - a.counts.total) || a.mood.localeCompare(b.mood));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index for PointCast: blocks × products × vibe. Each mood lists its block/product counts and links to HTML + JSON pairing pages.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    checkoutPolicy: CHECKOUT_POLICY,
    count: rows.length,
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

