/**
 * /pairings/{mood}.json — machine-readable pairing view.
 *
 * Mirrors the /pairings/{mood} HTML page: blocks (left lane) and products
 * (right lane) keyed to the same mood slug. Includes enough metadata for
 * agents to pivot into /b/{id}.json, /products/{slug}, and the outbound
 * checkout URL without additional scraping.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { COMMERCE_VERSION, checkoutHost, isPublicProduct, pairingsUrls, sourceKind, sourceLabel } from '../../lib/commerce';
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

export const getStaticPaths: GetStaticPaths = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moods = new Set<string>();
  for (const b of blocks) if (b.data.mood) moods.add(b.data.mood);
  for (const p of products) for (const m of p.data.pairsWithMood ?? []) moods.add(m);

  const globalCounts = new Map<string, number>();
  for (const b of blocks) if (b.data.mood) globalCounts.set(b.data.mood, (globalCounts.get(b.data.mood) ?? 0) + 1);
  for (const p of products) for (const m of p.data.pairsWithMood ?? []) globalCounts.set(m, (globalCounts.get(m) ?? 0) + 1);

  return Array.from(moods).map((mood) => {
    const matchingBlocks = blocks
      .filter((b) => b.data.mood === mood)
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());
    const matchingProducts = products
      .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

    const adjacentMoods = Array.from(globalCounts.entries())
      .filter(([slug]) => slug !== mood)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([slug, count]) => ({ mood: slug, count }));

    const vibeProfile = matchingProducts.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

    return {
      params: { mood },
      props: {
        mood,
        blocks: matchingBlocks,
        products: matchingProducts,
        adjacentMoods,
        vibeProfile,
      },
    };
  });
};

type Props = {
  mood: string;
  blocks: CollectionEntry<'blocks'>[];
  products: CollectionEntry<'products'>[];
  adjacentMoods: { mood: string; count: number }[];
  vibeProfile: string | null;
};

export const GET: APIRoute<Props> = async ({ props }) => {
  const { mood, blocks, products, adjacentMoods, vibeProfile } = props;
  const template = resolveMoodTemplate(mood);

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/{mood}.json',
    version: COMMERCE_VERSION,
    mood,
    prettyMood: template.label,
    template,
    home: `https://pointcast.xyz/pairings/${mood}`,
    generatedAt: new Date().toISOString(),
    counts: {
      blocks: blocks.length,
      products: products.length,
      total: blocks.length + products.length,
    },
    vibeProfile,
    adjacentMoods,
    blocks: blocks.map((b) => ({
      id: b.data.id,
      channel: b.data.channel,
      type: b.data.type,
      title: b.data.title,
      dek: b.data.dek ?? null,
      timestamp: b.data.timestamp.toISOString(),
      url: `https://pointcast.xyz/b/${b.data.id}`,
      jsonUrl: `https://pointcast.xyz/b/${b.data.id}.json`,
      author: b.data.author,
    })),
    products: products.map((p) => {
      const moods = p.data.pairsWithMood ?? [];
      const kind = sourceKind(p.data);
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
    }),
    endpoints: {
      shop: 'https://pointcast.xyz/shop',
      shopJson: 'https://pointcast.xyz/shop.json',
      products: 'https://pointcast.xyz/products',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      pairingsIndexJson: 'https://pointcast.xyz/pairings.json',
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(payload.counts.total),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

