import type { APIRoute } from 'astro';
import { FUTURES_CASES } from '../../../data/futures-room.mjs';
import { publicFuturesCase } from '../../../lib/futures-room.mjs';

export function getStaticPaths() { return FUTURES_CASES.map(item => ({ params: { id: item.id } })); }
export const GET: APIRoute = ({ params }) => {
  const item = publicFuturesCase(params.id);
  return item ? Response.json(item, { headers: { 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } }) : new Response('Unknown case', { status: 404 });
};
