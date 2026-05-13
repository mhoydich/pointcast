/**
 * /pairings/{mood}.json — machine-readable pairing page.
 *
 * Mirrors the HTML pairing surface at /pairings/{mood} in a compact JSON shape:
 * blocks carrying the mood + products whose `pairsWithMood` includes it.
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

export async function getStaticPaths() {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moods = new Set<string>();
  blocks.forEach((b) => { if (b.data.mood) moods.add(b.data.mood); });
  products.forEach((p) => { (p.data.pairsWithMood ?? []).forEach((m) => moods.add(m)); });

  return Array.from(moods).map((mood) => ({
    params: { mood },
    props: { mood },
  }));
}

interface Props { mood: string; }

export const GET: APIRoute<Props> = async ({ props }) => {
  const mood = props.mood;
  const template = resolveMoodTemplate(mood);

  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blocksForMood = blocks
    .filter((b) => b.data.mood === mood)
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
    .map((b) => ({
      id: b.data.id,
      url: `https://pointcast.xyz/b/${b.data.id}`,
      title: b.data.title,
      channel: b.data.channel,
      type: b.data.type,
      timestamp: b.data.timestamp.toISOString(),
      mood: b.data.mood ?? null,
      dek: b.data.dek ?? null,
    }));

  const productsForMood = products
    .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
    .map((p) => ({
      slug: p.data.slug,
      name: p.data.name,
      brand: p.data.brand,
      description: p.data.description,
      dek: p.data.dek ?? null,
      canonical: `https://pointcast.xyz/products/${p.data.slug}`,
      checkoutUrl: p.data.url,
      checkoutHost: checkoutHost(p.data.url),
      availability: p.data.availability,
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      image: p.data.image ?? [],
      vibeProfile: p.data.vibeProfile ?? null,
      addedAt: p.data.addedAt.toISOString(),
      source: p.data.source ?? null,
    }));

  const vibeProfile = productsForMood.find((p) => p.vibeProfile)?.vibeProfile ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/{mood}.json',
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    mood: {
      slug: mood,
      label: template.label,
      dek: template.dek,
      register: template.register,
      accent: template.accent,
      wash: template.wash,
      ink: template.ink,
    },
    url: `https://pointcast.xyz/pairings/${mood}`,
    checkoutPolicy: CHECKOUT_POLICY,
    vibeProfile,
    counts: {
      blocks: blocksForMood.length,
      products: productsForMood.length,
      total: blocksForMood.length + productsForMood.length,
    },
    blocks: blocksForMood,
    products: productsForMood,
    links: {
      pairingsIndex: 'https://pointcast.xyz/pairings',
      pairingsIndexJson: 'https://pointcast.xyz/pairings.json',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      moodBlocksOnly: `https://pointcast.xyz/mood/${mood}.json`,
      forAgents: 'https://pointcast.xyz/for-agents',
      agents: 'https://pointcast.xyz/agents.json',
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(blocksForMood.length + productsForMood.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

