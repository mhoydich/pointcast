/**
 * /pairings/{mood}.json — agent-readable pairing payload for one mood.
 *
 * Cross-indexes blocks (editorial) and products (commerce) sharing the mood.
 * No checkout happens on PointCast; product checkout URLs are outbound-only.
 */
import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { CHANNELS } from '../../lib/channels';
import { CHECKOUT_POLICY, COMMERCE_VERSION, checkoutHost, isPublicProduct } from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version',
} as const;

export async function getStaticPaths() {
  const blocks = await getCollection('blocks', ({ data }) => !data.draft);
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));

  const moods = new Set<string>();
  for (const block of blocks) if (block.data.mood) moods.add(block.data.mood);
  for (const product of products) for (const mood of product.data.pairsWithMood ?? []) moods.add(mood);

  return Array.from(moods).map((mood) => ({
    params: { mood },
    props: { mood },
  }));
}

interface Props { mood: string; }

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

function blockSummary(block: CollectionEntry<'blocks'>) {
  const ch = CHANNELS[block.data.channel];
  return {
    id: block.data.id,
    title: block.data.title,
    dek: block.data.dek,
    timestamp: block.data.timestamp.toISOString(),
    url: `https://pointcast.xyz/b/${block.data.id}`,
    channel: {
      code: ch.code,
      slug: ch.slug,
      name: ch.name,
      color600: ch.color600,
    },
    mood: block.data.mood ?? null,
  };
}

export const GET: APIRoute<Props> = async ({ props }) => {
  const { mood } = props;
  const template = resolveMoodTemplate(mood);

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
  for (const block of allBlocks) {
    if (!block.data.mood || block.data.mood === mood) continue;
    moodCounts.set(block.data.mood, (moodCounts.get(block.data.mood) ?? 0) + 1);
  }
  for (const product of allProducts) {
    for (const other of product.data.pairsWithMood ?? []) {
      if (other === mood) continue;
      moodCounts.set(other, (moodCounts.get(other) ?? 0) + 1);
    }
  }

  const adjacentMoods = Array.from(moodCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([slug, count]) => ({
      mood: slug,
      count,
      url: `https://pointcast.xyz/pairings/${slug}`,
      jsonUrl: `https://pointcast.xyz/pairings/${slug}.json`,
    }));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/mood.json',
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    mood,
    label: template.label,
    dek: template.dek,
    register: template.register,
    palette: {
      accent: template.accent,
      wash: template.wash,
      ink: template.ink,
    },
    soundtrack: template.soundtrack,
    checkoutPolicy: CHECKOUT_POLICY,
    urls: {
      index: 'https://pointcast.xyz/pairings',
      indexJson: 'https://pointcast.xyz/pairings.json',
      page: `https://pointcast.xyz/pairings/${mood}`,
      json: `https://pointcast.xyz/pairings/${mood}.json`,
      moodBlocksOnly: `https://pointcast.xyz/mood/${mood}`,
    },
    counts: {
      blocks: blocks.length,
      products: products.length,
    },
    vibeProfile,
    adjacentMoods,
    blocks: blocks.map(blockSummary),
    products: products.map((product) => ({
      slug: product.data.slug,
      name: product.data.name,
      brand: product.data.brand,
      dek: product.data.dek ?? null,
      description: product.data.description,
      availability: product.data.availability,
      category: product.data.category ?? null,
      image: product.data.image ?? [],
      priceUsd: product.data.priceUsd ?? null,
      currency: product.data.currency,
      pairsWithMood: product.data.pairsWithMood ?? [],
      vibeProfile: product.data.vibeProfile ?? null,
      productPage: `https://pointcast.xyz/products/${product.data.slug}`,
      checkoutUrl: product.data.url,
      checkoutHost: checkoutHost(product.data.url),
      source: product.data.source ?? null,
      addedAt: product.data.addedAt.toISOString(),
    })),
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

