/**
 * /pairings.json — machine-readable mood × blocks × products cross-index.
 *
 * Agents can discover pairing routes (and their matching block/product sets)
 * without scraping /pairings HTML. Checkout remains outbound-only: product
 * links always point at the canonical shop URL on the source storefront.
 *
 * Draft blocks and draft/unavailable PointCast merch stay hidden via:
 *   - blocks: !data.draft
 *   - products: isPublicProduct(data)
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, checkoutHost, isPublicProduct } from '../lib/commerce';
import { respondWithConditionalCache } from '../lib/http-cache';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version, ETag, Last-Modified',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

type BlockPreview = {
  id: string;
  url: string;
  title: string;
  timestamp: string;
  channel: string;
  type: string;
};

type ProductPreview = {
  slug: string;
  name: string;
  brand: string;
  productPage: string;
  checkoutUrl: string;
  checkoutHost: string;
  availability: string;
  priceUsd: number | null;
  currency: string;
};

export const GET: APIRoute = async ({ request }) => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moodSet = new Set<string>();
  blocks.forEach((block) => {
    if (block.data.mood) moodSet.add(block.data.mood);
  });
  products.forEach((product) => {
    (product.data.pairsWithMood ?? []).forEach((mood) => moodSet.add(mood));
  });

  const moods = Array.from(moodSet).sort((a, b) => a.localeCompare(b));

  const newestBlock = blocks.reduce<Date>((latest, block) => {
    const at = block.data.timestamp;
    return at instanceof Date && at > latest ? at : latest;
  }, new Date(0));

  const newestProduct = products.reduce<Date>((latest, product) => {
    const at = product.data.addedAt;
    return at instanceof Date && at > latest ? at : latest;
  }, new Date(0));

  const lastModified = newestBlock > newestProduct ? newestBlock : newestProduct;

  const byMood = moods.map((mood) => {
    const template = resolveMoodTemplate(mood);

    const moodBlocks = blocks
      .filter((block) => block.data.mood === mood)
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());

    const moodProducts = products
      .filter((product) => (product.data.pairsWithMood ?? []).includes(mood))
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

    const vibeProfile = moodProducts.find((product) => product.data.vibeProfile)?.data.vibeProfile ?? null;

    const blockIds = moodBlocks.map((block) => block.data.id);
    const productSlugs = moodProducts.map((product) => product.data.slug);

    const blocksTop: BlockPreview[] = moodBlocks.slice(0, 5).map((block) => ({
      id: block.data.id,
      url: `https://pointcast.xyz/b/${block.data.id}`,
      title: block.data.title,
      timestamp: block.data.timestamp.toISOString(),
      channel: block.data.channel,
      type: block.data.type,
    }));

    const productsTop: ProductPreview[] = moodProducts.slice(0, 5).map((product) => ({
      slug: product.data.slug,
      name: product.data.name,
      brand: product.data.brand,
      productPage: `https://pointcast.xyz/products/${product.data.slug}`,
      checkoutUrl: product.data.url,
      checkoutHost: checkoutHost(product.data.url),
      availability: product.data.availability,
      priceUsd: product.data.priceUsd ?? null,
      currency: product.data.currency,
    }));

    return {
      slug: mood,
      label: template.label,
      dek: template.dek,
      register: template.register,
      url: `https://pointcast.xyz/pairings/${mood}`,
      moodUrl: `https://pointcast.xyz/mood/${mood}`,
      vibeProfile,
      blocksCount: blockIds.length,
      productsCount: productSlugs.length,
      blockIds,
      productSlugs,
      blocksTop,
      productsTop,
    };
  });

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood routes that cross-index published blocks with public Good Feels products. Use this feed to route discovery while keeping checkout outbound-only.',
    generatedAt: lastModified.toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    checkoutPolicy: CHECKOUT_POLICY,
    sources: {
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    },
    count: moods.length,
    moods: byMood,
  };

  const body = JSON.stringify(payload, null, 2);
  return respondWithConditionalCache({
    request,
    body,
    contentType: 'application/json; charset=utf-8',
    cacheControl: 'public, max-age=300',
    lastModified,
    headers: {
      'X-Total-Count': String(moods.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

