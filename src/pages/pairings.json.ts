/**
 * /pairings.json — agent-readable index of mood pairings.
 *
 * Mirrors the /pairings HTML surface, but in a single JSON fetch so agents
 * can enumerate moods, counts, and the per-mood JSON mirrors.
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

  const blockCounts = new Map<string, number>();
  for (const b of blocks) {
    const mood = b.data.mood;
    if (!mood) continue;
    blockCounts.set(mood, (blockCounts.get(mood) ?? 0) + 1);
  }

  const productCounts = new Map<string, number>();
  const vibeByMood = new Map<string, string>();
  for (const p of products) {
    const moods = p.data.pairsWithMood ?? [];
    for (const mood of moods) {
      productCounts.set(mood, (productCounts.get(mood) ?? 0) + 1);
      if (!vibeByMood.has(mood) && p.data.vibeProfile) vibeByMood.set(mood, p.data.vibeProfile);
    }
  }

  const moodSlugs = Array.from(new Set([...blockCounts.keys(), ...productCounts.keys()])).sort();
  const today = new Date().toISOString().slice(0, 10);

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    updatedAt: today,
    count: moodSlugs.length,
    checkoutPolicy: CHECKOUT_POLICY,
    template: {
      moodJson: 'https://pointcast.xyz/pairings/{mood}.json',
      moodHtml: 'https://pointcast.xyz/pairings/{mood}',
    },
    moods: moodSlugs.map((mood) => {
      const template = resolveMoodTemplate(mood);
      return {
        mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        blocks: blockCounts.get(mood) ?? 0,
        products: productCounts.get(mood) ?? 0,
        vibeProfile: vibeByMood.get(mood) ?? null,
        html: `https://pointcast.xyz/pairings/${mood}`,
        json: `https://pointcast.xyz/pairings/${mood}.json`,
      };
    }),
    note:
      'Pairings are the commerce-editorial cross-index. Each mood exists because at least one block or product earned the tag.',
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(moodSlugs.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

