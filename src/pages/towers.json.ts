import type { APIRoute } from 'astro';
import { harbor } from '../lib/tower-data.mjs';

export const GET: APIRoute = () => Response.json(harbor, {
  headers: { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=300' },
});
