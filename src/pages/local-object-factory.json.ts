import type { APIRoute } from 'astro';
import factory from '../data/local-object-factory.json';
export const GET: APIRoute = () => new Response(JSON.stringify({ ...factory, schema: 'pointcast.local-object-factory.v1', images: { meaning: 'Generated concept illustrations; no evidence of manufacturing', base: 'https://pointcast.xyz/images/local-object-factory/' } }, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=300' } });
