/**
 * /pairings/{mood}.json — machine-readable mood pairing payload.
 *
 * Mirrors /pairings/{mood} (HTML): editorial blocks + products that share a
 * mood slug. Checkout stays outbound (product checkoutUrl points at the
 * source shop).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, checkoutHost, isPublicProduct } from '../../lib/commerce';
import { resolveMoodTemplate } from '../../lib/moods-soundtracks';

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
  const blocks = await getCollection('blocks', ({ data }) => !data.draft);
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));

  const moods = new Set<string>();
  blocks.forEach((b) => { if (b.data.mood) moods.add(b.data.mood); });
  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((m) => moods.add(m));
  });

  return Array.from(moods).map((mood) => ({ params: { mood } }));
}

export const GET: APIRoute = async ({ params }) => {
  const mood = String(params.mood || '').trim();
  if (!mood) return new Response('Missing mood', { status: 400 });

  const template = resolveMoodTemplate(mood);

  const [allBlocks, allProducts] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const blocks = allBlocks
    .filter((b) => b.data.mood === mood)
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());

  const products = allProducts
    .filter((p) => (p.data.pairsWithMood ?? []).includes(mood))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const vibeProfile = products.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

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
    .map(([m, count]) => ({
      mood: m,
      count,
      url: `https://pointcast.xyz/pairings/${m}`,
      json: `https://pointcast.xyz/pairings/${m}.json`,
    }));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.mood.json',
    version: COMMERCE_VERSION,
    mood,
    label: template.label,
    register: template.register,
    dek: template.dek,
    accent: template.accent,
    wash: template.wash,
    ink: template.ink,
    generatedAt: new Date().toISOString(),
    homepage: `https://pointcast.xyz/pairings/${mood}`,
    pairingsIndex: 'https://pointcast.xyz/pairings',
    pairingsIndexJson: 'https://pointcast.xyz/pairings.json',
    vibeProfile,
    counts: {
      blocks: blocks.length,
      products: products.length,
    },
    adjacentMoods,
    blocks: blocks.map((b) => ({
      id: b.data.id,
      title: b.data.title,
      channel: b.data.channel,
      type: b.data.type,
      timestamp: b.data.timestamp.toISOString(),
      url: `https://pointcast.xyz/b/${b.data.id}`,
      json: `https://pointcast.xyz/b/${b.data.id}.json`,
    })),
    products: products.map((p) => ({
      slug: p.data.slug,
      name: p.data.name,
      brand: p.data.brand,
      dek: p.data.dek ?? null,
      description: p.data.description,
      category: p.data.category ?? null,
      availability: p.data.availability,
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      productPage: `https://pointcast.xyz/products/${p.data.slug}`,
      checkoutUrl: p.data.url,
      checkoutHost: checkoutHost(p.data.url),
      image: p.data.image ?? [],
      pairsWithMood: p.data.pairsWithMood ?? [],
      vibeProfile: p.data.vibeProfile ?? null,
      addedAt: p.data.addedAt.toISOString(),
      author: p.data.author,
      source: p.data.source ?? null,
    })),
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

