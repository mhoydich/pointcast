/**
 * /pairings/{mood}.json — machine-readable detail for one pairing.
 *
 * Returns the blocks + products keyed to the given mood slug, plus stable
 * pointers to product JSON and block JSON endpoints.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, checkoutHost, isPublicProduct } from '../../lib/commerce';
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

function moodSlug(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  if (!/^[a-z0-9][a-z0-9-]{0,38}$/.test(value)) return null;
  return value;
}

export async function getStaticPaths() {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moods = new Set<string>();
  blocks.forEach((b) => {
    const mood = moodSlug(b.data.mood);
    if (mood) moods.add(mood);
  });
  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((m) => {
      const mood = moodSlug(m);
      if (mood) moods.add(mood);
    });
  });

  return Array.from(moods).map((mood) => ({
    params: { mood },
    props: { mood },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const mood = moodSlug((props as { mood?: unknown }).mood);
  if (!mood) return new Response('Not found', { status: 404 });

  const template = resolveMoodTemplate(mood);

  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft && data.mood === mood),
    getCollection('products', ({ data }) => isPublicProduct(data) && (data.pairsWithMood ?? []).includes(mood)),
  ]);

  const sortedBlocks = blocks
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());

  const sortedProducts = products
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const payload = {
    $schema: `https://pointcast.xyz/pairings/${mood}.json`,
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    mood: {
      slug: mood,
      label: template.label,
      register: template.register,
      dek: template.dek,
      accent: template.accent,
      wash: template.wash,
      ink: template.ink,
      urls: {
        html: `https://pointcast.xyz/pairings/${mood}`,
        json: `https://pointcast.xyz/pairings/${mood}.json`,
        blocksOnly: `https://pointcast.xyz/mood/${mood}`,
      },
    },
    counts: {
      blocks: sortedBlocks.length,
      products: sortedProducts.length,
    },
    blocks: sortedBlocks.map((b) => ({
      id: b.data.id,
      url: `https://pointcast.xyz/b/${b.data.id}`,
      jsonUrl: `https://pointcast.xyz/b/${b.data.id}.json`,
      channel: b.data.channel,
      type: b.data.type,
      title: b.data.title,
      dek: b.data.dek ?? null,
      timestamp: b.data.timestamp.toISOString(),
      author: b.data.author,
      source: b.data.source ?? null,
    })),
    products: sortedProducts.map((p) => ({
      slug: p.data.slug,
      name: p.data.name,
      brand: p.data.brand,
      description: p.data.description,
      dek: p.data.dek ?? null,
      category: p.data.category ?? null,
      availability: p.data.availability,
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      productPage: `https://pointcast.xyz/products/${p.data.slug}`,
      productJson: `https://pointcast.xyz/products/${p.data.slug}.json`,
      checkoutUrl: p.data.url,
      checkoutHost: checkoutHost(p.data.url),
      image: p.data.image ?? [],
      effects: p.data.effects ?? [],
      ingredients: p.data.ingredients ?? [],
      pairsWithMood: p.data.pairsWithMood ?? [],
      vibeProfile: p.data.vibeProfile ?? null,
      addedAt: p.data.addedAt.toISOString(),
      author: p.data.author,
      source: p.data.source ?? null,
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(sortedBlocks.length + sortedProducts.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

