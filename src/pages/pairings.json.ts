/**
 * /pairings.json — machine-readable mood cross-index.
 *
 * A single JSON payload listing every mood that appears on at least one
 * published block OR in any public product's `pairsWithMood`. Each entry
 * includes mood template metadata plus counts + lightweight pointers to
 * matching blocks and products.
 *
 * Built for agents: decide the mood first, then open the pairing page,
 * then choose the product. Checkout stays outbound.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  COMMERCE_VERSION,
  commerceLane,
  commerceLaneLabel,
  checkoutHost,
  isPublicProduct,
  shopLaneUrl,
  sourceKind,
  sourceLabel,
} from '../lib/commerce';
import { getSoundtrack, resolveMoodTemplate } from '../lib/moods-soundtracks';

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

type PairingBlock = {
  id: string;
  url: string;
  channel: string;
  type: string;
  title: string;
  timestamp: string;
};

type PairingProduct = {
  slug: string;
  name: string;
  brand: string;
  availability: string;
  priceUsd: number | null;
  currency: string;
  canonical: string;
  checkoutUrl: string;
  checkoutHost: string;
  sourceKind: ReturnType<typeof sourceKind>;
  sourceLabel: string;
  laneSlug: string;
  laneLabel: string;
  laneUrl: string;
  vibeProfile: string | null;
};

type PairingRow = {
  mood: string;
  blocksCount: number;
  productsCount: number;
  blocks: PairingBlock[];
  products: PairingProduct[];
};

function takeLatestBlocks(blocks: PairingBlock[], limit = 6): PairingBlock[] {
  return blocks
    .slice()
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    .slice(0, limit);
}

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rows = new Map<string, PairingRow>();
  const ensureRow = (mood: string): PairingRow => {
    const existing = rows.get(mood);
    if (existing) return existing;
    const row: PairingRow = { mood, blocksCount: 0, productsCount: 0, blocks: [], products: [] };
    rows.set(mood, row);
    return row;
  };

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const row = ensureRow(b.data.mood);
    row.blocksCount += 1;
    row.blocks.push({
      id: b.data.id,
      url: `https://pointcast.xyz/b/${b.data.id}`,
      channel: b.data.channel,
      type: b.data.type,
      title: b.data.title,
      timestamp: b.data.timestamp.toISOString(),
    });
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const row = ensureRow(mood);
      row.productsCount += 1;

      const kind = sourceKind(p.data);
      const lane = commerceLane(p.data);
      row.products.push({
        slug: p.data.slug,
        name: p.data.name,
        brand: p.data.brand,
        availability: p.data.availability,
        priceUsd: p.data.priceUsd ?? null,
        currency: p.data.currency,
        canonical: `https://pointcast.xyz/products/${p.data.slug}`,
        checkoutUrl: p.data.url,
        checkoutHost: checkoutHost(p.data.url),
        sourceKind: kind,
        sourceLabel: sourceLabel(kind),
        laneSlug: lane,
        laneLabel: commerceLaneLabel(lane),
        laneUrl: shopLaneUrl(lane, true),
        vibeProfile: p.data.vibeProfile ?? null,
      });
    });
  });

  const sorted = Array.from(rows.values())
    .map((row) => ({
      ...row,
      blocks: takeLatestBlocks(row.blocks, 6),
      products: row.products
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .sort((a, b) => (b.blocksCount + b.productsCount) - (a.blocksCount + a.productsCount));

  const withProducts = sorted.filter((row) => row.productsCount > 0).length;

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index across published blocks and public products. Use /pairings/{mood} to browse the full loop. Checkout stays outbound.',
    generatedAt: new Date().toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    count: sorted.length,
    moodsWithProducts: withProducts,
    shop: 'https://pointcast.xyz/shop',
    shopJson: 'https://pointcast.xyz/shop.json',
    products: 'https://pointcast.xyz/products',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    pairings: sorted.map((row) => {
      const template = resolveMoodTemplate(row.mood);
      const soundtrack = getSoundtrack(template.soundtrack);
      return {
        mood: row.mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        palette: { accent: template.accent, wash: template.wash, ink: template.ink },
        soundtrack: soundtrack
          ? { id: template.soundtrack, ...soundtrack }
          : { id: template.soundtrack },
        url: `https://pointcast.xyz/pairings/${row.mood}`,
        blocksCount: row.blocksCount,
        productsCount: row.productsCount,
        blocks: row.blocks,
        products: row.products,
      };
    }),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(sorted.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};
