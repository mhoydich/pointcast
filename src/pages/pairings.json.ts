/**
 * /pairings.json — machine-readable commerce-editorial cross-index.
 *
 * Lists every mood slug that appears on at least one block OR in any
 * product's `pairsWithMood`, plus counts and sample ids/slugs so an agent
 * can jump straight into /pairings/{mood}, /mood/{mood}, or /products/{slug}.
 *
 * Checkout stays outbound — this endpoint is discovery only.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  type Row = {
    mood: string;
    blocks: number;
    products: number;
    total: number;
    freshest: string | null;
    sampleBlockIds: string[];
    sampleProductSlugs: string[];
    template: ReturnType<typeof resolveMoodTemplate>;
    url: string;
    moodUrl: string;
  };

  const byMood = new Map<string, Row>();
  const freshestMs = new Map<string, number>();

  function ensure(mood: string): Row {
    let row = byMood.get(mood);
    if (!row) {
      row = {
        mood,
        blocks: 0,
        products: 0,
        total: 0,
        freshest: null,
        sampleBlockIds: [],
        sampleProductSlugs: [],
        template: resolveMoodTemplate(mood),
        url: `https://pointcast.xyz/pairings/${mood}`,
        moodUrl: `https://pointcast.xyz/mood/${mood}`,
      };
      byMood.set(mood, row);
      freshestMs.set(mood, 0);
    }
    return row;
  }

  for (const block of blocks) {
    if (!block.data.mood) continue;
    const row = ensure(block.data.mood);
    row.blocks += 1;
    row.total += 1;
    const ms = block.data.timestamp.getTime();
    if (ms > (freshestMs.get(row.mood) ?? 0)) freshestMs.set(row.mood, ms);
  }

  for (const product of products) {
    const moods = product.data.pairsWithMood ?? [];
    for (const mood of moods) {
      const row = ensure(mood);
      row.products += 1;
      row.total += 1;
      const ms = product.data.addedAt.getTime();
      if (ms > (freshestMs.get(row.mood) ?? 0)) freshestMs.set(row.mood, ms);
    }
  }

  for (const row of byMood.values()) {
    row.freshest = new Date(freshestMs.get(row.mood) ?? 0).toISOString();
    row.sampleBlockIds = blocks
      .filter((b) => b.data.mood === row.mood)
      .sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime())
      .slice(0, 3)
      .map((b) => b.data.id);
    row.sampleProductSlugs = products
      .filter((p) => (p.data.pairsWithMood ?? []).includes(row.mood))
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
      .slice(0, 3)
      .map((p) => p.data.slug);
  }

  const rows = Array.from(byMood.values()).sort(
    (a, b) =>
      b.total - a.total ||
      (freshestMs.get(b.mood) ?? 0) - (freshestMs.get(a.mood) ?? 0),
  );

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    name: 'PointCast · pairings',
    description:
      'Mood cross-index over blocks + products. Each mood is a /pairings/{mood} route that loops editorial and commerce. Checkout stays outbound at canonical shop surfaces.',
    generatedAt: new Date().toISOString(),
    home: 'https://pointcast.xyz/pairings',
    count: rows.length,
    withProducts: rows.filter((r) => r.products > 0).length,
    pairings: rows,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      'Access-Control-Allow-Origin': '*',
    },
  });
};

