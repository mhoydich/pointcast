/**
 * /pairings/{mood}.json — machine-readable pairing detail.
 *
 * Cross-indexes every non-draft block with a given mood and every public
 * product that declares the mood in `pairsWithMood`. This is the JSON
 * sibling of /pairings/{mood} (HTML).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  CHECKOUT_POLICY,
  COMMERCE_VERSION,
  checkoutHost,
  isPublicProduct,
  pairingsJsonIndexUrl,
  pairingsJsonUrl,
  pairingsUrls,
  pairingsJsonUrls,
  productPage,
} from '../../lib/commerce';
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
  blocks.forEach((b) => {
    if (b.data.mood) moods.add(b.data.mood);
  });
  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => moods.add(mood));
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
  const mood = String(params.mood || '').trim();
  const template = resolveMoodTemplate(mood);

  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const matchingBlocks = blocks
    .filter((b) => b.data.mood === mood)
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());

  const matchingProducts = products
    .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const vibeProfile = matchingProducts.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings/mood.json',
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
      soundtrack: template.soundtrack,
    },
    checkoutPolicy: CHECKOUT_POLICY,
    urls: {
      homepage: 'https://pointcast.xyz/pairings',
      pairingsJson: pairingsJsonIndexUrl(),
      html: `https://pointcast.xyz/pairings/${mood}`,
      json: pairingsJsonUrl(mood),
    },
    counts: {
      blocks: matchingBlocks.length,
      products: matchingProducts.length,
    },
    vibeProfile,
    blocks: matchingBlocks.map((b) => ({
      id: b.data.id,
      url: `https://pointcast.xyz/b/${b.data.id}`,
      jsonUrl: `https://pointcast.xyz/b/${b.data.id}.json`,
      channel: b.data.channel,
      type: b.data.type,
      title: b.data.title,
      dek: b.data.dek ?? null,
      timestamp: b.data.timestamp.toISOString(),
    })),
    products: matchingProducts.map((p) => {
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
        image: p.data.image ?? [],
        productPage: productPage(p.data.slug),
        checkoutUrl: p.data.url,
        checkoutHost: checkoutHost(p.data.url),
        pairsWithMood: moods,
        pairingsUrls: pairingsUrls(moods),
        pairingsJsonUrls: pairingsJsonUrls(moods),
        vibeProfile: p.data.vibeProfile ?? null,
        addedAt: p.data.addedAt.toISOString(),
        source: p.data.source ?? null,
      };
    }),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(matchingBlocks.length + matchingProducts.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

