import type { APIRoute } from 'astro';
import townData from '../data/noun-town.json';
import { summarizeNounTown } from '../lib/noun-town.mjs';

export const GET: APIRoute = () => {
  const payload = {
    ...townData,
    summary: summarizeNounTown(townData),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
};
