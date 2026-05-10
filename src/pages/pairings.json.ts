/**
 * /pairings.json — index of every mood with block + product counts.
 *
 * Agent-readable companion to /pairings. Each row links to the HTML
 * pairing page and the per-mood JSON payload at /pairings/{mood}.json.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublicProduct } from '../lib/commerce';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  type Row = {
    mood: string;
    template: ReturnType<typeof resolveMoodTemplate>;
    blocks: number;
    products: number;
    total: number;
    url: string;
    jsonUrl: string;
  };

  const byMood = new Map<string, Row>();

  function ensure(mood: string): Row {
    let row = byMood.get(mood);
    if (!row) {
      row = {
        mood,
        template: resolveMoodTemplate(mood),
        blocks: 0,
        products: 0,
        total: 0,
        url: `https://pointcast.xyz/pairings/${mood}`,
        jsonUrl: `https://pointcast.xyz/pairings/${mood}.json`,
      };
      byMood.set(mood, row);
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
    (a, b) => b.total - a.total || b.blocks - a.blocks || b.products - a.products,
  );

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    name: 'PointCast Pairings',
    description:
      'Mood cross-index linking editorial blocks and commerce products. Each mood points to /pairings/{mood} (HTML) and /pairings/{mood}.json (agent payload).',
    generatedAt: new Date().toISOString(),
    home: 'https://pointcast.xyz/pairings',
    count: rows.length,
    pairingsMoodJsonTemplate: 'https://pointcast.xyz/pairings/{mood}.json',
    moods: rows,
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

