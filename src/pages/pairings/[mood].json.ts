/**
 * /pairings/{mood}.json — machine-readable pairing detail.
 *
 * For a mood slug, cross-index every published block with that mood and every
 * public product whose `pairsWithMood` includes it. This endpoint is designed
 * to be citation-friendly: it returns links + light metadata, not full block
 * bodies (blocks.jsonl is the full-text mirror).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { checkoutHost, COMMERCE_VERSION, isPublicProduct } from '../../lib/commerce';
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
  blocks.forEach((b) => { if (b.data.mood) moods.add(b.data.mood); });
  products.forEach((p) => (p.data.pairsWithMood ?? []).forEach((m) => moods.add(m)));

  return Array.from(moods).map((mood) => ({
    params: { mood },
    props: { mood },
  }));
}

export const GET: APIRoute = async ({ params }) => {
  const mood = String(params.mood ?? '');
  if (!mood) return new Response('not found', { status: 404 });

  const template = resolveMoodTemplate(mood);
  const [allBlocks, allProducts] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blocks = allBlocks
    .filter((b) => b.data.mood === mood)
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
    .map((b) => ({
      id: b.data.id,
      title: b.data.title,
      channel: b.data.channel,
      type: b.data.type,
      timestamp: b.data.timestamp.toISOString(),
      url: `https://pointcast.xyz/b/${b.data.id}`,
      json: `https://pointcast.xyz/b/${b.data.id}.json`,
    }));

  const products = allProducts
    .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
    .map((p) => ({
      slug: p.data.slug,
      name: p.data.name,
      brand: p.data.brand,
      dek: p.data.dek ?? null,
      availability: p.data.availability,
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      productPage: `https://pointcast.xyz/products/${p.data.slug}`,
      checkoutUrl: p.data.url,
      checkoutHost: checkoutHost(p.data.url),
      image: p.data.image?.[0] ?? null,
      vibeProfile: p.data.vibeProfile ?? null,
      addedAt: p.data.addedAt.toISOString(),
      source: p.data.source ?? null,
    }));

  const vibeProfile = products.find((p) => p.vibeProfile)?.vibeProfile ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/{mood}.json',
    version: COMMERCE_VERSION,
    mood: {
      slug: mood,
      label: template.label,
      dek: template.dek,
      register: template.register,
      accent: template.accent,
      wash: template.wash,
      ink: template.ink,
      url: `https://pointcast.xyz/pairings/${mood}`,
      json: `https://pointcast.xyz/pairings/${mood}.json`,
    },
    vibeProfile,
    counts: {
      blocks: blocks.length,
      products: products.length,
    },
    blocks,
    products,
    related: {
      pairingsIndex: 'https://pointcast.xyz/pairings',
      pairingsIndexJson: 'https://pointcast.xyz/pairings.json',
      shop: 'https://pointcast.xyz/shop',
      shopJson: 'https://pointcast.xyz/shop.json',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      moodBlocksOnly: `https://pointcast.xyz/mood/${mood}`,
      forAgents: 'https://pointcast.xyz/for-agents',
    },
    generatedAt: new Date().toISOString(),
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

