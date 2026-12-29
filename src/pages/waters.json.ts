import type { APIRoute } from 'astro';
import { WATERS, SCALES, WATER_KINDS, WATER_CYCLE_BUDGET, HOME_COORDS } from '../lib/waters/catalog.mjs';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: 'PointCast Waters',
        tagline: 'Forty bodies of water, from El Segundo’s shoreline to Challenger Deep.',
        human: 'https://pointcast.xyz/waters/',
        pages: {
          atlas: 'https://pointcast.xyz/waters/',
          local: 'https://pointcast.xyz/waters/local/',
          observatory: 'https://pointcast.xyz/waters/explore/',
          cycle: 'https://pointcast.xyz/waters/cycle/',
          weatherRide: 'https://pointcast.xyz/front/',
          float: 'https://pointcast.xyz/float/',
        },
        liveApis: {
          waters: 'https://pointcast.xyz/api/waters',
          waterBySlug: 'https://pointcast.xyz/api/waters?slug=santa-monica-bay',
          front: 'https://pointcast.xyz/api/front',
          frontPoint: 'https://pointcast.xyz/api/front?lat=33.919&lon=-118.416',
          santaMonicaBuoy: 'https://pointcast.xyz/api/waves',
        },
        home: HOME_COORDS,
        scales: SCALES,
        kinds: WATER_KINDS,
        waterCycleBudget: WATER_CYCLE_BUDGET,
        count: WATERS.length,
        waters: WATERS,
      },
      null,
      2,
    ),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
      },
    },
  );
