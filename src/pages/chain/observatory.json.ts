import type { APIRoute } from 'astro';
import { observatoryPayload } from '../../data/chain-observatory.mjs';
export const prerender=true;
export const GET: APIRoute = () => new Response(JSON.stringify(observatoryPayload(),null,2),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=60','Access-Control-Allow-Origin':'*'}});
