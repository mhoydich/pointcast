/**
 * /pairings.json — machine-readable index of every mood pairing.
 *
 * Each row links the editorial+commerce pairing page (/pairings/{mood})
 * and the per-mood JSON payload (/pairings/{mood}.json).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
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

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  type Row = {
    mood: string;
    blocks: number;
    products: number;
  };

  const rowsByMood = new Map<string, Row>();

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const mood = b.data.mood;
    const row = rowsByMood.get(mood) ?? { mood, blocks: 0, products: 0 };
    row.blocks += 1;
    rowsByMood.set(mood, row);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((mood) => {
      const row = rowsByMood.get(mood) ?? { mood, blocks: 0, products: 0 };
      row.products += 1;
      rowsByMood.set(mood, row);
    });
  });

  const rows = Array.from(rowsByMood.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast pairings index',
    description: 'Mood cross-index: blocks × products × vibe. Each mood row links the editorial pairing page and the per-mood JSON payload. Checkout stays outbound at canonical shop surfaces.',
    generatedAt: new Date().toISOString(),
    count: rows.length,
    homepage: 'https://pointcast.xyz/pairings',
    pairingsHtml: 'https://pointcast.xyz/pairings',
    pairingsJson: 'https://pointcast.xyz/pairings.json',
    pairingsMoodJsonTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    checkoutPolicy: CHECKOUT_POLICY,
    moods: rows.map((row) => {
      const t = resolveMoodTemplate(row.mood);
      return {
        mood: row.mood,
        label: t.label,
        dek: t.dek,
        register: t.register,
        accent: t.accent,
        wash: t.wash,
        ink: t.ink,
        blocks: row.blocks,
        products: row.products,
        url: `https://pointcast.xyz/pairings/${row.mood}`,
        json: `https://pointcast.xyz/pairings/${row.mood}.json`,
      };
    }),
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
