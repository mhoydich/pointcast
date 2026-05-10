/**
 * /pairings/{mood}.json — machine-readable payload for one pairing mood.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  CHECKOUT_POLICY,
  COMMERCE_VERSION,
  commerceLane,
  commerceLaneLabel,
  checkoutHost,
  isPublicProduct,
  pairingsUrls,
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
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export function getStaticPaths() {
  return (async () => {
    const [blocks, products] = await Promise.all([
      getCollection('blocks', ({ data }) => !data.draft),
      getCollection('products', ({ data }) => isPublicProduct(data)),
    ]);

    const moods = new Set<string>();
    blocks.forEach((b) => { if (b.data.mood) moods.add(b.data.mood); });
    products.forEach((p) => (p.data.pairsWithMood ?? []).forEach((m) => moods.add(m)));

    return Array.from(moods).map((mood) => ({ params: { mood } }));
  })();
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

  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft && data.mood === mood),
    getCollection('products', ({ data }) => isPublicProduct(data) && (data.pairsWithMood ?? []).includes(mood)),
  ]);

  const productsSorted = products.sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());
  const vibeProfile = productsSorted.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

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
    generatedAt: new Date().toISOString(),
    homepage: `https://pointcast.xyz/pairings/${mood}`,
    json: `https://pointcast.xyz/pairings/${mood}.json`,
    pairingsIndex: 'https://pointcast.xyz/pairings.json',
    checkoutPolicy: CHECKOUT_POLICY,
    count: {
      blocks: blocks.length,
      products: productsSorted.length,
    },
    vibeProfile,
    blocks: blocks
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
      .map((b) => ({
        id: b.data.id,
        url: `https://pointcast.xyz/b/${b.data.id}`,
        channel: b.data.channel,
        type: b.data.type,
        title: b.data.title,
        dek: b.data.dek ?? null,
        timestamp: b.data.timestamp.toISOString(),
      })),
    products: productsSorted.map((p) => {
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
        pairsWithMood: moods,
        pairingsUrls: pairingsUrls(moods),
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
      'X-Total-Count': String(blocks.length + productsSorted.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
