/**
 * /pairings.json — machine-readable commerce-editorial cross-index.
 *
 * Mirrors /pairings for agents: every mood slug, with block + product counts
 * and compact sample entries. Checkout stays outbound; this endpoint is
 * discovery + routing only.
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
  shopLaneUrl,
  sourceKind,
  sourceLabel,
} from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count, X-PointCast-Commerce-Version',
} as const;

type Row = {
  mood: string;
  template: ReturnType<typeof resolveMoodTemplate>;
  blocks: { count: number; sample: { id: string; title: string; url: string; channel: string; type: string; timestamp: string }[] };
  products: { count: number; sample: { slug: string; name: string; url: string; productPage: string; checkoutHost: string; sourceKind: string; sourceLabel: string; laneSlug: string; laneLabel: string; laneUrl: string; category: string | null; availability: string; priceUsd: number | null; currency: string; vibeProfile: string | null }[] };
  vibeProfile: string | null;
  url: string;
};

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const byMood = new Map<string, Row>();

  function ensure(mood: string): Row {
    let row = byMood.get(mood);
    if (!row) {
      row = {
        mood,
        template: resolveMoodTemplate(mood),
        blocks: { count: 0, sample: [] },
        products: { count: 0, sample: [] },
        vibeProfile: null,
        url: `https://pointcast.xyz/pairings/${mood}`,
      };
      byMood.set(mood, row);
    }
    return row;
  }

  const blocksByMood = new Map<string, (typeof blocks)[number][]>();
  for (const block of blocks) {
    if (!block.data.mood) continue;
    const list = blocksByMood.get(block.data.mood) ?? [];
    list.push(block);
    blocksByMood.set(block.data.mood, list);
  }

  for (const [mood, list] of blocksByMood.entries()) {
    const row = ensure(mood);
    row.blocks.count = list.length;
    row.blocks.sample = list
      .slice()
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
      .slice(0, 6)
      .map((b) => ({
        id: b.data.id,
        title: b.data.title,
        url: `https://pointcast.xyz/b/${b.data.id}`,
        channel: b.data.channel,
        type: b.data.type,
        timestamp: b.data.timestamp.toISOString(),
      }));
  }

  const productsByMood = new Map<string, (typeof products)[number][]>();
  for (const product of products) {
    for (const mood of product.data.pairsWithMood ?? []) {
      const list = productsByMood.get(mood) ?? [];
      list.push(product);
      productsByMood.set(mood, list);
    }
  }

  for (const [mood, list] of productsByMood.entries()) {
    const row = ensure(mood);
    row.products.count = list.length;

    const sorted = list
      .slice()
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

    row.vibeProfile = sorted.find((p) => p.data.vibeProfile)?.data.vibeProfile ?? null;

    row.products.sample = sorted.slice(0, 6).map((p) => {
      const kind = sourceKind(p.data);
      const lane = commerceLane(p.data);
      return {
        slug: p.data.slug,
        name: p.data.name,
        url: p.data.url,
        productPage: `https://pointcast.xyz/products/${p.data.slug}`,
        checkoutHost: checkoutHost(p.data.url),
        sourceKind: kind,
        sourceLabel: sourceLabel(kind),
        laneSlug: lane,
        laneLabel: commerceLaneLabel(lane),
        laneUrl: shopLaneUrl(lane, true),
        category: p.data.category ?? null,
        availability: p.data.availability,
        priceUsd: p.data.priceUsd ?? null,
        currency: p.data.currency,
        vibeProfile: p.data.vibeProfile ?? null,
      };
    });
  }

  const rows = Array.from(byMood.values())
    .sort((a, b) => (b.blocks.count + b.products.count) - (a.blocks.count + a.products.count) || a.mood.localeCompare(b.mood));

  const withProducts = rows.filter((r) => r.products.count > 0).length;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index of blocks and products. A pairing exists because a block mood or product pairings list earned it. Checkout stays outbound; this endpoint is discovery + routing only.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    productsJson: 'https://pointcast.xyz/products.json',
    checkoutPolicy: CHECKOUT_POLICY,
    count: rows.length,
    withProducts,
    pairings: rows,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(rows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
