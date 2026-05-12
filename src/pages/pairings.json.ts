/**
 * /pairings.json — machine-readable index of every mood pairing.
 *
 * Complements the HTML index at /pairings with a compact payload for agents:
 * counts for blocks + products, plus pointers to the detail JSON endpoint.
 *
 * No checkout logic lives here — every product entry continues to route to
 * its canonical shop URL (outbound-only).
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

function moodSlug(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  if (!/^[a-z0-9][a-z0-9-]{0,38}$/.test(value)) return null;
  return value;
}

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const rowMap = new Map<string, { mood: string; blocks: number; products: number }>();

  blocks.forEach((b) => {
    const mood = moodSlug(b.data.mood);
    if (!mood) return;
    const row = rowMap.get(mood) ?? { mood, blocks: 0, products: 0 };
    row.blocks += 1;
    rowMap.set(mood, row);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((m) => {
      const mood = moodSlug(m);
      if (!mood) return;
      const row = rowMap.get(mood) ?? { mood, blocks: 0, products: 0 };
      row.products += 1;
      rowMap.set(mood, row);
    });
  });

  const rows = Array.from(rowMap.values())
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    generatedAt: new Date().toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    count: rows.length,
    homepage: 'https://pointcast.xyz/pairings',
    pairingsJson: 'https://pointcast.xyz/pairings.json',
    moods: rows.map((row) => {
      const template = resolveMoodTemplate(row.mood);
      return {
        mood: row.mood,
        label: template.label,
        register: template.register,
        dek: template.dek,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        blocks: row.blocks,
        products: row.products,
        urls: {
          html: `https://pointcast.xyz/pairings/${row.mood}`,
          json: `https://pointcast.xyz/pairings/${row.mood}.json`,
          blocksOnly: `https://pointcast.xyz/mood/${row.mood}`,
        },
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

