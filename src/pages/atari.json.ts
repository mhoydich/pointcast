import type { APIRoute } from 'astro';
import { atariLine } from '../data/atari-line';

export const GET: APIRoute = () => new Response(JSON.stringify(atariLine, null, 2), {
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
});
