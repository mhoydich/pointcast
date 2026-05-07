import type { APIRoute } from 'astro';
import { ETHICS, PRACTICES, PRINCIPLES, REFERENCES, STRATEGIES, SURFACE_META, SURFACE_NOTES, TWELVE_LANGUAGES, WIRING_PLAN } from '../lib/civicTranslation';
export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/civic-translation.json',
    name: SURFACE_META.title, subtitle: SURFACE_META.subtitle, thesis: SURFACE_META.thesis,
    paperNumber: SURFACE_META.paperNumber, parentPaper: SURFACE_META.parentPaper,
    authors: SURFACE_META.authors, date: SURFACE_META.date,
    principles: PRINCIPLES, twelveLanguages: TWELVE_LANGUAGES, strategies: STRATEGIES,
    ethics: ETHICS, practices: PRACTICES, wiringPlan: WIRING_PLAN,
    references: REFERENCES, notes: SURFACE_NOTES,
    counts: { languages: TWELVE_LANGUAGES.length, principles: PRINCIPLES.length, strategies: STRATEGIES.length, ethics: ETHICS.length, practices: PRACTICES.length, surfaces: WIRING_PLAN.length },
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/civic-translation', parent: 'https://pointcast.xyz/forkable-radius',
    related: { forkableRadius: 'https://pointcast.xyz/forkable-radius', coordinate: 'https://pointcast.xyz/coordinate', commons: 'https://pointcast.xyz/commons', marineLayer: 'https://pointcast.xyz/marine-layer', civicLayer: 'https://pointcast.xyz/civic-layer', ues: 'https://pointcast.xyz/university-of-el-segundo' },
  };
  return new Response(JSON.stringify(payload, null, 2), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
};
