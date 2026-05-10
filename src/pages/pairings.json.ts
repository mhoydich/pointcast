/**
 * /pairings.json — machine-readable index of every mood pairing.
 *
 * Mirrors /pairings for agents and integrators. Each row includes the
 * counts of blocks and products keyed to the mood, plus stable URLs to
 * the human page and the per-mood JSON payload.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'X-Total-Count',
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
    slug: string;
    template: ReturnType<typeof resolveMoodTemplate>;
    blocks: number;
    products: number;
    total: number;
    url: string;
    jsonUrl: string;
  };

  const byMood = new Map<string, Row>();

  function ensure(slug: string): Row {
    let row = byMood.get(slug);
    if (!row) {
      row = {
        slug,
        template: resolveMoodTemplate(slug),
        blocks: 0,
        products: 0,
        total: 0,
        url: `https://pointcast.xyz/pairings/${slug}`,
        jsonUrl: `https://pointcast.xyz/pairings/${slug}.json`,
      };
      byMood.set(slug, row);
    }
    return row;
  }

  for (const b of blocks) {
    if (!b.data.mood) continue;
    const row = ensure(b.data.mood);
    row.blocks += 1;
    row.total += 1;
  }

  for (const p of products) {
    for (const mood of p.data.pairsWithMood ?? []) {
      const row = ensure(mood);
      row.products += 1;
      row.total += 1;
    }
  }

  const rows = Array.from(byMood.values()).sort(
    (a, b) =>
      b.total - a.total ||
      b.blocks - a.blocks ||
      b.products - a.products ||
      a.slug.localeCompare(b.slug),
  );

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    name: 'PointCast · pairings',
    description:
      'Index of every mood that cross-links PointCast editorial blocks to Good Feels product entries. Each mood has a /pairings/{mood} page and /pairings/{mood}.json payload.',
    generatedAt: new Date().toISOString(),
    home: 'https://pointcast.xyz/pairings',
    moodJsonTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    moodCount: rows.length,
    totals: {
      blocks: blocks.filter((b) => Boolean(b.data.mood)).length,
      products: products.filter((p) => (p.data.pairsWithMood ?? []).length > 0).length,
    },
    moods: rows,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'X-Total-Count': String(rows.length),
      ...CORS_HEADERS,
    },
  });
};
