import type { APIRoute } from 'astro';
import { LOCAL_AREA_RADIUS } from '../lib/localAreas';
import {
  FIELD_WALKS, GEOLOGICAL_SCALES, GEOLOGY_PRACTICES,
  GEOLOGY_PRINCIPLES, STONES,
} from '../lib/geology';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/geology.json',
    name: 'Geology — UES Track 08',
    description: 'The ground beneath the marine layer. Three scales, eight stones paired to Nouns, four field walks, and a small set of practices that bridge mineralogy to attention.',
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/geology',
    parent: 'https://pointcast.xyz/university-of-el-segundo',
    radius: LOCAL_AREA_RADIUS,
    principles: GEOLOGY_PRINCIPLES,
    scales: GEOLOGICAL_SCALES,
    stones: STONES.map((s) => ({ ...s, nounArt: `https://noun.pics/${s.nounSeed}.svg` })),
    fieldWalks: FIELD_WALKS,
    practices: GEOLOGY_PRACTICES,
    related: {
      marineLayer: 'https://pointcast.xyz/marine-layer',
      commons: 'https://pointcast.xyz/commons',
      civicLayer: 'https://pointcast.xyz/civic-layer',
      ues: 'https://pointcast.xyz/university-of-el-segundo',
    },
    nounsAttribution: 'Nouns artwork at noun.pics is CC0. Seeds 0–1199 match the original Nouns FA2 supply.',
  };
  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' },
  });
};
