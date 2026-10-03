import type { APIRoute } from 'astro';
import atlas from '../data/houston-rap.json';

export const GET: APIRoute = () => new Response(JSON.stringify(atlas), {
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'public, max-age=300',
  },
});
