import type { APIRoute } from 'astro';
import { CATEGORY_LABELS, STONE_CATALOG, STONE_CATALOG_STATS } from '../lib/stoneCatalog';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/stones.json',
    name: 'PointCast Stone Catalog',
    description: 'A breadth catalog of minerals, rocks, and geological materials with chemical formulas, localities, and Noun pairings. Companion to /geology editorial.',
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/stones',
    parent: 'https://pointcast.xyz/geology',
    stats: STONE_CATALOG_STATS,
    categoryLabels: CATEGORY_LABELS,
    stones: STONE_CATALOG.map((s) => ({ ...s, nounArt: `https://noun.pics/${s.nounSeed}.svg` })),
    notes: {
      metaphysical: 'Folk attributions reported, not endorsed. Marked "(literal)" where the folk claim has a physical correlate.',
      nounSeeds: 'Seeds 0-1199 map to the original Nouns FA2 supply at noun.pics. CC0. Collisions allowed.',
    },
    related: {
      geology: 'https://pointcast.xyz/geology',
      marineLayer: 'https://pointcast.xyz/marine-layer',
      ues: 'https://pointcast.xyz/university-of-el-segundo',
    },
  };
  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' },
  });
};
