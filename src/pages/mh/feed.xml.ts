import { atom } from '../../lib/mh-edition.mjs';

export const GET = () => new Response(atom(), { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
