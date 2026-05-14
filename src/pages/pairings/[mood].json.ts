/**
 * /pairings/{mood}.json — machine-readable detail for a single mood.
 *
 * Mirrors the /pairings/{mood} page with explicit lists of blocks and
 * products, suitable for agent retrieval without HTML parsing.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, checkoutHost, isPublicProduct } from '../../lib/commerce';
import { CHANNELS } from '../../lib/channels';
import { BLOCK_TYPES } from '../../lib/block-types';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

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

export async function getStaticPaths() {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moods = new Set<string>();
  blocks.forEach((b) => {
    if (b.data.mood) moods.add(b.data.mood);
  });
  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((m) => moods.add(m));
  });

  return Array.from(moods).map((mood) => ({ params: { mood } }));
}

export const GET: APIRoute = async ({ params }) => {
  const mood = String(params.mood || '');
  const template = resolveMoodTemplate(mood);

  const [allBlocks, allProducts] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blocks = allBlocks
    .filter((b) => b.data.mood === mood)
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());

  const products = allProducts
    .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    mood,
    moodUrl: `https://pointcast.xyz/mood/${mood}`,
    template: {
      label: template.label,
      dek: template.dek,
      register: template.register,
      accent: template.accent,
      wash: template.wash,
      ink: template.ink,
    },
    urls: {
      page: `https://pointcast.xyz/pairings/${mood}`,
      json: `https://pointcast.xyz/pairings/${mood}.json`,
    },
    generatedAt: new Date().toISOString(),
    counts: {
      blocks: blocks.length,
      products: products.length,
    },
    blocks: blocks.map((b) => {
      const ch = CHANNELS[b.data.channel];
      const t = BLOCK_TYPES[b.data.type];
      return {
        id: b.data.id,
        url: `https://pointcast.xyz/b/${b.data.id}`,
        json: `https://pointcast.xyz/b/${b.data.id}.json`,
        channel: { code: ch.code, slug: ch.slug, name: ch.name },
        type: { code: t.code, label: t.label },
        title: b.data.title,
        dek: b.data.dek ?? null,
        timestamp: b.data.timestamp.toISOString(),
        author: b.data.author,
        source: b.data.source ?? null,
      };
    }),
    products: products.map((p) => ({
      slug: p.data.slug,
      name: p.data.name,
      brand: p.data.brand,
      category: p.data.category ?? null,
      dek: p.data.dek ?? null,
      description: p.data.description,
      canonical: `https://pointcast.xyz/products/${p.data.slug}`,
      checkoutUrl: p.data.url,
      checkoutHost: checkoutHost(p.data.url),
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      availability: p.data.availability,
      image: p.data.image ?? [],
      vibeProfile: p.data.vibeProfile ?? null,
      pairsWithMood: p.data.pairsWithMood ?? [],
      author: p.data.author,
      source: p.data.source ?? null,
      addedAt: p.data.addedAt.toISOString(),
    })),
    notes: {
      freshness: 'Static build output; regenerated on each publish.',
      checkout: 'Outbound-only. PointCast does not process payment or collect PII.',
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(blocks.length + products.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

