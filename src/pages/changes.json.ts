import type { APIRoute } from 'astro';
import rows from '../data/new-today.json';
import { verifiedReleaseCatalog } from '../lib/verified-releases.mjs';

export const prerender = true;

export const GET: APIRoute = () => new Response(
  JSON.stringify(verifiedReleaseCatalog(rows), null, 2) + '\n',
  { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
);
