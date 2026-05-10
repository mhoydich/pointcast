/**
 * /pairings/{mood}.json — per-mood pairing payload (blocks + products).
 *
 * Companion to the visible /pairings/{mood} page. Designed for agent
 * retrieval: one mood in, matching editorial blocks + matching products out.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  CHECKOUT_POLICY,
  COMMERCE_VERSION,
  commerceLane,
  commerceLaneLabel,
  checkoutHost,
  isPublicProduct,
  pairingsUrls,
  shopLaneUrl,
  sourceKind,
  sourceLabel,
} from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Block-Count, X-Product-Count, X-PointCast-Commerce-Version',
} as const;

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

  return Array.from(moods).map((mood) => ({
    params: { mood },
  }));
}

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute = async ({ params }) => {
  const mood = String(params.mood ?? '').trim();
  if (!mood) return new Response('not found', { status: 404 });

  const template = resolveMoodTemplate(mood);
  const [blocksAll, productsAll] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blocks = blocksAll
    .filter((b) => b.data.mood === mood)
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());

  const products = productsAll
    .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const vibeProfile = products.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/{mood}.json',
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    mood: {
      slug: mood,
      label: template.label,
      dek: template.dek,
      register: template.register,
      accent: template.accent,
      wash: template.wash,
      ink: template.ink,
      vibeProfile,
      html: `https://pointcast.xyz/pairings/${mood}`,
      json: `https://pointcast.xyz/pairings/${mood}.json`,
      productsCount: products.length,
      blocksCount: blocks.length,
    },
    blocks: blocks.map((b) => ({
      id: b.data.id,
      title: b.data.title,
      channel: b.data.channel,
      type: b.data.type,
      timestamp: b.data.timestamp.toISOString(),
      mood: b.data.mood ?? null,
      url: `https://pointcast.xyz/b/${b.data.id}`,
      json: `https://pointcast.xyz/b/${b.data.id}.json`,
    })),
    products: products.map((p) => {
      const kind = sourceKind(p.data);
      const lane = commerceLane(p.data);
      const moods = p.data.pairsWithMood ?? [];
      return {
        slug: p.data.slug,
        name: p.data.name,
        brand: p.data.brand,
        description: p.data.description,
        dek: p.data.dek ?? null,
        canonical: `https://pointcast.xyz/products/${p.data.slug}`,
        checkoutUrl: p.data.url,
        checkoutHost: checkoutHost(p.data.url),
        sourceKind: kind,
        sourceLabel: sourceLabel(kind),
        laneSlug: lane,
        laneLabel: commerceLaneLabel(lane),
        laneUrl: shopLaneUrl(lane, true),
        image: p.data.image ?? null,
        priceUsd: p.data.priceUsd ?? null,
        currency: p.data.currency,
        availability: p.data.availability,
        category: p.data.category ?? null,
        effects: p.data.effects ?? [],
        ingredients: p.data.ingredients ?? [],
        pairsWithMood: moods,
        pairingsUrls: pairingsUrls(moods),
        vibeProfile: p.data.vibeProfile ?? null,
        addedAt: p.data.addedAt.toISOString(),
        author: p.data.author,
        source: p.data.source ?? null,
      };
    }),
    note:
      'Pairings are outbound-only: PointCast routes discovery and keeps checkout on canonical shop surfaces. This endpoint is a retrieval convenience mirror of /pairings/{mood}.',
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

