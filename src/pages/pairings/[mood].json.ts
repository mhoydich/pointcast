/**
 * /pairings/{mood}.json — per-mood pairing payload.
 *
 * Mirrors /pairings/{mood} (HTML) as JSON: blocks + products + vibeProfile
 * in one fetch. This stays discovery-only: checkout remains outbound-only.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import {
  CHECKOUT_POLICY,
  COMMERCE_VERSION,
  checkoutHost,
  isPublicProduct,
  pairingsUrls,
} from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

export const prerender = true;

export const getStaticPaths: GetStaticPaths = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moods = new Set<string>();
  blocks.forEach((block) => {
    if (block.data.mood) moods.add(block.data.mood);
  });
  products.forEach((product) => {
    (product.data.pairsWithMood ?? []).forEach((mood) => moods.add(mood));
  });

  return Array.from(moods).map((mood) => ({
    params: { mood },
    props: { mood },
  }));
};

type Props = { mood: string };

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-PointCast-Commerce-Version',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute<Props> = async ({ props }) => {
  const { mood } = props;
  const template = resolveMoodTemplate(mood);

  const [allBlocks, allProducts] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blocks = allBlocks
    .filter((block) => block.data.mood === mood)
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
    .map((block) => ({
      id: block.data.id,
      channel: block.data.channel,
      type: block.data.type,
      title: block.data.title,
      timestamp: block.data.timestamp.toISOString(),
      url: `https://pointcast.xyz/b/${block.data.id}`,
      jsonUrl: `https://pointcast.xyz/b/${block.data.id}.json`,
    }));

  const products = allProducts
    .filter((product) => (product.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
    .map((product) => {
      const d = product.data;
      const moods = d.pairsWithMood ?? [];
      return {
        slug: d.slug,
        name: d.name,
        brand: d.brand,
        description: d.description,
        dek: d.dek ?? null,
        url: d.url,
        productPage: `https://pointcast.xyz/products/${d.slug}`,
        jsonUrl: `https://pointcast.xyz/products/${d.slug}.json`,
        checkoutHost: checkoutHost(d.url),
        image: d.image ?? [],
        priceUsd: d.priceUsd ?? null,
        currency: d.currency,
        availability: d.availability,
        category: d.category ?? null,
        effects: d.effects ?? [],
        ingredients: d.ingredients ?? [],
        pairsWithMood: moods,
        pairingsUrls: pairingsUrls(moods),
        vibeProfile: d.vibeProfile ?? null,
        addedAt: d.addedAt.toISOString(),
        author: d.author,
        source: d.source ?? null,
      };
    });

  const vibeProfiles = products
    .map((product) => product.vibeProfile)
    .filter((profile): profile is string => Boolean(profile));
  const vibeProfile = vibeProfiles[0] ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/{mood}.json',
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    mood,
    template,
    url: `https://pointcast.xyz/pairings/${mood}`,
    jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
    blocksCount: blocks.length,
    productsCount: products.length,
    vibeProfile,
    blocks,
    products,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

