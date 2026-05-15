/**
 * /pairings.json — machine-readable mood cross-index.
 *
 * One row per mood. Each row reports how many blocks and how many products
 * share that mood, plus small samples with stable URLs.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, checkoutHost, isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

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

type MoodSampleBlock = {
  id: string;
  url: string;
  jsonUrl: string;
  channel: string;
  type: string;
  title: string;
  timestamp: string;
};

type MoodSampleProduct = {
  slug: string;
  name: string;
  canonical: string;
  checkoutUrl: string;
  checkoutHost: string;
  availability: string;
  priceUsd: number | null;
  currency: string;
};

type MoodRow = {
  mood: string;
  label: string;
  register: string;
  accent: string;
  wash: string;
  blocks: number;
  products: number;
  url: string;
  samples: {
    blocks: MoodSampleBlock[];
    products: MoodSampleProduct[];
  };
};

function rowForMood(rowMap: Map<string, MoodRow>, mood: string): MoodRow {
  const existing = rowMap.get(mood);
  if (existing) return existing;
  const template = resolveMoodTemplate(mood);
  const row: MoodRow = {
    mood,
    label: template.label,
    register: template.register,
    accent: template.accent,
    wash: template.wash,
    blocks: 0,
    products: 0,
    url: `https://pointcast.xyz/pairings/${mood}`,
    samples: { blocks: [], products: [] },
  };
  rowMap.set(mood, row);
  return row;
}

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, MoodRow>();

  blocks
    .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
    .forEach((block) => {
      const mood = block.data.mood;
      if (!mood) return;
      const row = rowForMood(rowMap, mood);
      row.blocks += 1;
      if (row.samples.blocks.length < 3) {
        row.samples.blocks.push({
          id: block.data.id,
          url: `https://pointcast.xyz/b/${block.data.id}`,
          jsonUrl: `https://pointcast.xyz/b/${block.data.id}.json`,
          channel: block.data.channel,
          type: block.data.type,
          title: block.data.title,
          timestamp: block.data.timestamp.toISOString(),
        });
      }
    });

  products
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
    .forEach((product) => {
      const moods = product.data.pairsWithMood ?? [];
      moods.forEach((mood) => {
        const row = rowForMood(rowMap, mood);
        row.products += 1;
        if (row.samples.products.length < 3) {
          row.samples.products.push({
            slug: product.data.slug,
            name: product.data.name,
            canonical: `https://pointcast.xyz/products/${product.data.slug}`,
            checkoutUrl: product.data.url,
            checkoutHost: checkoutHost(product.data.url),
            availability: product.data.availability,
            priceUsd: product.data.priceUsd ?? null,
            currency: product.data.currency,
          });
        }
      });
    });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings',
    description: 'Mood cross-index: blocks × products × vibe. One row per mood, with counts and small samples.',
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    count: rows.length,
    homepage: 'https://pointcast.xyz/pairings',
    shop: 'https://pointcast.xyz/shop',
    products: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    pairingsJsonl: 'https://pointcast.xyz/api/pairings.jsonl',
    moods: rows,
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

