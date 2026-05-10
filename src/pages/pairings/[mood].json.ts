/**
 * /pairings/{mood}.json — agent-readable mood pairing payload.
 *
 * Cross-index blocks tagged with the mood against products whose
 * `pairsWithMood` includes the mood slug.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, commerceLane, commerceLaneLabel, checkoutHost, isPublicProduct, pairingsUrls, shopLaneUrl, sourceKind, sourceLabel } from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version',
} as const;

export async function getStaticPaths() {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moods = new Set<string>();
  blocks.forEach((b) => { if (b.data.mood) moods.add(b.data.mood); });
  products.forEach((p) => (p.data.pairsWithMood ?? []).forEach((m) => moods.add(m)));

  return Array.from(moods).map((mood) => ({ params: { mood } }));
}

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute = async ({ params }) => {
  const mood = params.mood;
  if (!mood) {
    return new Response(JSON.stringify({ error: 'Missing mood param.' }, null, 2), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8', ...CORS_HEADERS },
    });
  }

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
    }));

  const products = allProducts
    .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
    .map((p) => {
      const kind = sourceKind(p.data);
      const lane = commerceLane(p.data);
      const moods = p.data.pairsWithMood ?? [];
      return {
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
        checkoutUrl: p.data.url,
        checkoutHost: checkoutHost(p.data.url),
        sourceKind: kind,
        sourceLabel: sourceLabel(kind),
        laneSlug: lane,
        laneLabel: commerceLaneLabel(lane),
        laneUrl: shopLaneUrl(lane, true),
        image: p.data.image ?? [],
        effects: p.data.effects ?? [],
        ingredients: p.data.ingredients ?? [],
        pairsWithMood: moods,
        pairingsUrls: pairingsUrls(moods),
        vibeProfile: p.data.vibeProfile ?? null,
        addedAt: p.data.addedAt.toISOString(),
        author: p.data.author,
        source: p.data.source ?? null,
      };
    });

  const vibeProfile = products.find((p) => p.vibeProfile)?.vibeProfile ?? null;

  const moodCounts = new Map<string, number>();
  allBlocks.forEach((b) => {
    if (!b.data.mood || b.data.mood === mood) return;
    moodCounts.set(b.data.mood, (moodCounts.get(b.data.mood) ?? 0) + 1);
  });
  allProducts.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((m) => {
      if (m === mood) return;
      moodCounts.set(m, (moodCounts.get(m) ?? 0) + 1);
    });
  });
  const adjacentMoods = Array.from(moodCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([slug, count]) => ({
      mood: slug,
      url: `https://pointcast.xyz/pairings/${slug}`,
      jsonUrl: `https://pointcast.xyz/pairings/${slug}.json`,
      count,
    }));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/mood.json',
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
      jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
    },
    counts: {
      blocks: blocks.length,
      products: products.length,
    },
    vibeProfile,
    adjacentMoods,
    blocks,
    products,
    endpoints: {
      shopJson: 'https://pointcast.xyz/shop.json',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      pairingsIndexJson: 'https://pointcast.xyz/pairings.json',
    },
    checkoutPolicy: {
      mode: 'outbound-only',
      summary: 'PointCast routes discovery only. Checkout happens at the product checkoutUrl host.',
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

