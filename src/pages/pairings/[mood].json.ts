/**
 * /pairings/{mood}.json — machine-readable pairing surface.
 *
 * Cross-index blocks carrying `{mood}` with public products whose
 * `pairsWithMood` includes it. Built for agents: everything is linkable
 * (block JSON, product pages, and outbound checkout URLs).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, checkoutHost, isPublicProduct } from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

export const prerender = true;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Block-Count, X-Product-Count, X-PointCast-Commerce-Version',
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
  const mood = params.mood;
  if (!mood) return new Response('missing mood', { status: 400 });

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

  const vibeProfile = products.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

  const catalogUpdatedAtCandidates = [
    blocks[0]?.data.timestamp.toISOString(),
    products[0]?.data.addedAt.toISOString(),
  ].filter((v): v is string => Boolean(v));
  const catalogUpdatedAt = catalogUpdatedAtCandidates.sort().at(-1) ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/mood.json',
    version: COMMERCE_VERSION,
    mood,
    template: {
      slug: template.slug,
      label: template.label,
      dek: template.dek,
      register: template.register,
      palette: {
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
      },
      agentUse: template.agentUse,
      prompts: template.prompts,
    },
    generatedAt: new Date().toISOString(),
    catalogUpdatedAt,
    url: `https://pointcast.xyz/pairings/${mood}`,
    indexUrl: 'https://pointcast.xyz/pairings.json',
    jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
    vibeProfile,
    counts: {
      blocks: blocks.length,
      products: products.length,
    },
    blocks: blocks.map((b) => ({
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
      mood: b.data.mood ?? null,
    })),
    products: products.map((p) => ({
      slug: p.data.slug,
      name: p.data.name,
      brand: p.data.brand,
      dek: p.data.dek ?? null,
      description: p.data.description,
      category: p.data.category ?? null,
      availability: p.data.availability,
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      image: p.data.image ?? null,
      productPage: `https://pointcast.xyz/products/${p.data.slug}`,
      checkoutUrl: p.data.url,
      checkoutHost: checkoutHost(p.data.url),
      pairsWithMood: p.data.pairsWithMood ?? [],
      vibeProfile: p.data.vibeProfile ?? null,
      addedAt: p.data.addedAt.toISOString(),
      source: p.data.source ?? null,
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Block-Count': String(blocks.length),
      'X-Product-Count': String(products.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
