/**
 * /pairings/{mood}.json — machine-readable pairing view.
 *
 * Mirrors /pairings/{mood} (HTML). Cross-indexes blocks carrying `mood` with
 * products whose `pairsWithMood` includes it. Checkout remains outbound; this
 * is discovery + routing only.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import {
  COMMERCE_VERSION,
  commerceLane,
  commerceLaneLabel,
  checkoutHost,
  isPublicProduct,
  shopLaneUrl,
  sourceKind,
  sourceLabel,
} from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
};

export const getStaticPaths: GetStaticPaths = async () => {
  const blocks = await getCollection('blocks', ({ data }) => !data.draft);
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));

  const moods = new Set<string>();
  for (const b of blocks) if (b.data.mood) moods.add(b.data.mood);
  for (const p of products) for (const m of p.data.pairsWithMood ?? []) moods.add(m);

  return Array.from(moods).map((mood) => {
    const matchingBlocks = blocks
      .filter((b) => b.data.mood === mood)
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());
    const matchingProducts = products
      .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

    return {
      params: { mood },
      props: {
        mood,
        blocks: matchingBlocks,
        products: matchingProducts,
      },
    };
  });
};

type Props = {
  mood: string;
  blocks: CollectionEntry<'blocks'>[];
  products: CollectionEntry<'products'>[];
};

export const GET: APIRoute<Props> = async ({ props }) => {
  const { mood, blocks, products } = props;
  const template = resolveMoodTemplate(mood);

  const vibeProfile = products.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/{mood}.json',
    version: COMMERCE_VERSION,
    mood,
    prettyMood: template.label,
    template,
    generatedAt: new Date().toISOString(),
    home: `https://pointcast.xyz/pairings/${mood}`,
    jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
    counts: {
      blocks: blocks.length,
      products: products.length,
      total: blocks.length + products.length,
    },
    vibeProfile,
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
      const kind = sourceKind(p.data);
      const lane = commerceLane(p.data);
      const checkout = checkoutHost(p.data.url);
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
        checkoutHost: checkout,
        sourceKind: kind,
        sourceLabel: sourceLabel(kind),
        laneSlug: lane,
        laneLabel: commerceLaneLabel(lane),
        laneUrl: shopLaneUrl(lane, true),
        image: p.data.image ?? [],
        effects: p.data.effects ?? [],
        ingredients: p.data.ingredients ?? [],
        pairsWithMood: p.data.pairsWithMood ?? [],
        vibeProfile: p.data.vibeProfile ?? null,
        addedAt: p.data.addedAt.toISOString(),
        author: p.data.author,
        source: p.data.source ?? null,
      };
    }),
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

