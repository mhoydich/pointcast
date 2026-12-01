import type { APIRoute } from 'astro';
import { playJsonResponse } from '../../lib/play-json-twins';

export const GET: APIRoute = () => playJsonResponse('nouns/drum-club');
