import type { APIRoute } from 'astro';
import { LOCAL_AREA_RADIUS } from '../lib/localAreas';
import {
  COMMONS_ACQUISITION_THESIS, COMMONS_PRINCIPLES, COMMONS_WISHLIST,
  CURRENT_COMMONS, FIRST_BENCH, GIVE_BACK_LEDGER_KINDS, LEDGER_SEED,
} from '../lib/commons';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/commons.json',
    name: 'PointCast Commons',
    description: 'A registry of common spaces inside the 25-mile PointCast radius, a wishlist of parcels and easements worth pursuing, and a give-back ledger that earns the right to acquire. Access first, ownership last.',
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/commons',
    nextSit: 'https://pointcast.xyz/first-sit',
    radius: LOCAL_AREA_RADIUS,
    principles: COMMONS_PRINCIPLES,
    currentCommons: CURRENT_COMMONS,
    wishlist: COMMONS_WISHLIST,
    giveBackLedger: GIVE_BACK_LEDGER_KINDS,
    firstBench: { ...FIRST_BENCH, ledgerSeedTotalWeight: LEDGER_SEED.reduce((s, e) => s + e.weight, 0) },
    receiptsSeed: LEDGER_SEED,
    acquisitionThesis: COMMONS_ACQUISITION_THESIS,
    related: {
      areas: 'https://pointcast.xyz/areas',
      universityOfElSegundo: 'https://pointcast.xyz/university-of-el-segundo',
      marineLayer: 'https://pointcast.xyz/marine-layer',
      honeyLeague: 'https://pointcast.xyz/honey-league',
      beacon: 'https://pointcast.xyz/beacon',
    },
  };
  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' },
  });
};
