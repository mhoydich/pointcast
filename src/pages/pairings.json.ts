/**
 * /pairings.json — machine-readable mood pairings index.
 *
 * Summarizes every mood that appears on at least one published block OR any
 * public product's `pairsWithMood`. Each entry includes block/product counts
 * and stable links back to the HTML pairing pages.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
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

type PairingRow = {
  mood: string;
  label: string;
  dek: string;
  register: string;
  accent: string;
  wash: string;
  ink: string;
  blocks: number;
  products: number;
  url: string;
  json: string;
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rows = new Map<string, PairingRow>();
  const ensure = (mood: string): PairingRow => {
    const existing = rows.get(mood);
    if (existing) return existing;
    const template = resolveMoodTemplate(mood);
    const created: PairingRow = {
      mood,
      label: template.label,
      dek: template.dek,
      register: template.register,
      accent: template.accent,
      wash: template.wash,
      ink: template.ink,
      blocks: 0,
      products: 0,
      url: `https://pointcast.xyz/pairings/${mood}`,
      json: `https://pointcast.xyz/pairings/${mood}.json`,
    };
    rows.set(mood, created);
    return created;
  };

  for (const b of blocks) {
    if (!b.data.mood) continue;
    ensure(b.data.mood).blocks += 1;
  }

  for (const p of products) {
    for (const mood of p.data.pairsWithMood ?? []) {
      ensure(mood).products += 1;
    }
  }

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast Pairings',
    description: 'Machine-readable mood index for the commerce-editorial cross-link: blocks × products × vibe.',
    generatedAt: new Date().toISOString(),
    count: rows.size,
    pairings: Array.from(rows.values())
      .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products)),
    related: {
      html: 'https://pointcast.xyz/pairings',
      shop: 'https://pointcast.xyz/shop',
      shopJson: 'https://pointcast.xyz/shop.json',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      forAgents: 'https://pointcast.xyz/for-agents',
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(rows.size),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

