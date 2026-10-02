import type { APIRoute } from 'astro';
import {jsonEdition} from '../lib/advertising-atlas';
export const GET: APIRoute = () => new Response(JSON.stringify(jsonEdition(),null,2),{headers:{'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':'*','Cache-Control':'public, max-age=300'}});
