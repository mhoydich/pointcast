/**
 * /pairings.json — machine-readable mood cross-index.
 *
 * Mirrors the /pairings HTML index without scraping: every mood that appears
 * on at least one non-draft block or one public product, with counts plus
 * lightweight pointers for agent routing. Checkout remains outbound-only.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';
import { respondWithConditionalCache } from '../lib/http-cache';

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

type PreviewBlock = {
  id: string;
  title: string;
  channel: string;
  type: string;
  timestamp: string;
  url: string;
};

type MoodRow = {
  mood: string;
  label: string;
  register: string;
  dek: string;
  accent: string;
  wash: string;
  ink: string;
  url: string;
  blocks: number;
  products: number;
  productSlugs: string[];
  latestBlocks: PreviewBlock[];
};

export const GET: APIRoute = async ({ request }) => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const latestBlockAt = blocks.reduce<Date>(
    (latest, b) => (b.data.timestamp > latest ? b.data.timestamp : latest),
    new Date(0),
  );
  const latestProductAt = products.reduce<Date>(
    (latest, p) => (p.data.addedAt > latest ? p.data.addedAt : latest),
    new Date(0),
  );
  const lastModified = new Date(Math.max(latestBlockAt.getTime(), latestProductAt.getTime()));

  type InternalRow = MoodRow & {
    _productSlugs: Set<string>;
    _latestBlocks: Array<{ ts: number; item: PreviewBlock }>;
  };
  const rowsByMood = new Map<string, InternalRow>();

  function ensureRow(mood: string): InternalRow {
    const existing = rowsByMood.get(mood);
    if (existing) return existing;
    const template = resolveMoodTemplate(mood);
    const row: InternalRow = {
      mood,
      label: template.label,
      register: template.register,
      dek: template.dek,
      accent: template.accent,
      wash: template.wash,
      ink: template.ink,
      url: `https://pointcast.xyz/pairings/${mood}`,
      blocks: 0,
      products: 0,
      productSlugs: [],
      latestBlocks: [],
      _productSlugs: new Set<string>(),
      _latestBlocks: [],
    };
    rowsByMood.set(mood, row);
    return row;
  }

  for (const b of blocks) {
    if (!b.data.mood) continue;
    const row = ensureRow(b.data.mood);
    row.blocks += 1;
    row._latestBlocks.push({
      ts: b.data.timestamp.getTime(),
      item: {
        id: b.data.id,
        title: b.data.title,
        channel: b.data.channel,
        type: b.data.type,
        timestamp: b.data.timestamp.toISOString(),
        url: `https://pointcast.xyz/b/${b.data.id}`,
      },
    });
  }

  for (const p of products) {
    const moods = p.data.pairsWithMood ?? [];
    if (!moods.length) continue;
    for (const mood of moods) {
      const row = ensureRow(mood);
      row.products += 1;
      row._productSlugs.add(p.data.slug);
    }
  }

  const moodRows: MoodRow[] = Array.from(rowsByMood.values())
    .map((row) => {
      const productSlugs = Array.from(row._productSlugs).sort((a, b) => a.localeCompare(b));
      const latestBlocks = row._latestBlocks
        .sort((a, b) => b.ts - a.ts)
        .slice(0, 10)
        .map((x) => x.item);

      return {
        mood: row.mood,
        label: row.label,
        register: row.register,
        dek: row.dek,
        accent: row.accent,
        wash: row.wash,
        ink: row.ink,
        url: row.url,
        blocks: row.blocks,
        products: row.products,
        productSlugs,
        latestBlocks,
      };
    })
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description:
      'Mood cross-index for blocks × products × vibe. Derived from non-draft blocks and public products. Checkout stays outbound at canonical shop URLs.',
    generatedAt: lastModified.toISOString(),
    homepage: 'https://pointcast.xyz/pairings',
    checkoutPolicy: CHECKOUT_POLICY,
    blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
    productsJson: 'https://pointcast.xyz/products.json',
    productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    count: moodRows.length,
    moods: moodRows,
  };

  const body = JSON.stringify(payload, null, 2);
  return respondWithConditionalCache({
    request,
    body,
    contentType: 'application/json; charset=utf-8',
    cacheControl: 'public, max-age=300',
    lastModified,
    headers: {
      'X-Total-Count': String(moodRows.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      ...CORS_HEADERS,
    },
  });
};

