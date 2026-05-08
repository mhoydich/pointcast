/**
 * /pairings/{mood}.json — machine-readable pairing payload.
 *
 * Cross-index every block carrying the mood with every product whose
 * `pairsWithMood` includes it. This is the agent mirror of /pairings/{mood}.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHANNELS } from '../../lib/channels';
import {
  COMMERCE_VERSION,
  checkoutHost,
  isPublicProduct,
  pairingsUrls,
  sourceKind,
  sourceLabel,
} from '../../lib/commerce';
import { getSoundtrack, resolveMoodTemplate } from '../../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Blocks-Count, X-Products-Count, X-PointCast-Commerce-Version',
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
  blocks.forEach((block) => { if (block.data.mood) moods.add(block.data.mood); });
  products.forEach((product) => {
    (product.data.pairsWithMood ?? []).forEach((mood) => moods.add(mood));
  });

  return Array.from(moods).map((mood) => ({ params: { mood } }));
}

export const GET: APIRoute = async ({ params }) => {
  const mood = String(params.mood || '').trim();
  if (!mood) {
    return new Response(JSON.stringify({ error: 'missing mood param' }, null, 2), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS },
    });
  }

  const template = resolveMoodTemplate(mood);
  const soundtrack = getSoundtrack(template.soundtrack);

  const [allBlocks, allProducts] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blocks = allBlocks
    .filter((block) => block.data.mood === mood)
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());

  const products = allProducts
    .filter((product) => (product.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const vibeProfile = products.find((product) => product.data.vibeProfile)?.data.vibeProfile ?? null;

  const moodCounts = new Map<string, number>();
  allBlocks.forEach((block) => {
    if (!block.data.mood || block.data.mood === mood) return;
    moodCounts.set(block.data.mood, (moodCounts.get(block.data.mood) ?? 0) + 1);
  });
  allProducts.forEach((product) => {
    (product.data.pairsWithMood ?? []).forEach((otherMood) => {
      if (otherMood === mood) return;
      moodCounts.set(otherMood, (moodCounts.get(otherMood) ?? 0) + 1);
    });
  });
  const adjacentMoods = Array.from(moodCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([otherMood, count]) => ({
      mood: otherMood,
      label: resolveMoodTemplate(otherMood).label,
      count,
      url: `https://pointcast.xyz/pairings/${otherMood}`,
      jsonUrl: `https://pointcast.xyz/pairings/${otherMood}.json`,
    }));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/{mood}.json',
    version: COMMERCE_VERSION,
    mood,
    label: template.label,
    dek: template.dek,
    register: template.register,
    accent: template.accent,
    wash: template.wash,
    ink: template.ink,
    soundtrack: soundtrack ? {
      id: template.soundtrack,
      label: soundtrack.label,
      url: soundtrack.url,
      source: soundtrack.source,
      description: soundtrack.description,
    } : null,
    generatedAt: new Date().toISOString(),
    url: `https://pointcast.xyz/pairings/${mood}`,
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    shop: 'https://pointcast.xyz/shop',
    productsPage: 'https://pointcast.xyz/products',
    counts: {
      blocks: blocks.length,
      products: products.length,
    },
    vibeProfile,
    adjacentMoods,
    blocks: blocks.map((block) => ({
      id: block.data.id,
      url: `https://pointcast.xyz/b/${block.data.id}`,
      jsonUrl: `https://pointcast.xyz/b/${block.data.id}.json`,
      channel: block.data.channel,
      channelLabel: CHANNELS[block.data.channel]?.label ?? block.data.channel,
      type: block.data.type,
      title: block.data.title,
      dek: block.data.dek ?? null,
      timestamp: block.data.timestamp.toISOString(),
      author: block.data.author,
      source: block.data.source ?? null,
    })),
    products: products.map((product) => {
      const kind = sourceKind(product.data);
      const moods = product.data.pairsWithMood ?? [];
      return {
        slug: product.data.slug,
        name: product.data.name,
        brand: product.data.brand,
        description: product.data.description,
        dek: product.data.dek ?? null,
        category: product.data.category ?? null,
        availability: product.data.availability,
        priceUsd: product.data.priceUsd ?? null,
        currency: product.data.currency,
        productPage: `https://pointcast.xyz/products/${product.data.slug}`,
        checkoutUrl: product.data.url,
        checkoutHost: checkoutHost(product.data.url),
        sourceKind: kind,
        sourceLabel: sourceLabel(kind),
        image: product.data.image ?? [],
        effects: product.data.effects ?? [],
        ingredients: product.data.ingredients ?? [],
        pairsWithMood: moods,
        pairingsUrls: pairingsUrls(moods),
        vibeProfile: product.data.vibeProfile ?? null,
        addedAt: product.data.addedAt.toISOString(),
        author: product.data.author,
        source: product.data.source ?? null,
      };
    }),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Blocks-Count': String(blocks.length),
      'X-Products-Count': String(products.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

