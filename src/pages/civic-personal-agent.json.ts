import type { APIRoute } from 'astro';
import { ADAPTER_REGISTRY, FOUR_LAYERS, PRACTICES, PRINCIPLES, PRIVACY_ETHICS, REFERENCES, SURFACE_META, SURFACE_NOTES, TWELVE_CATEGORIES } from '../lib/civicPersonalAgent';
export const GET: APIRoute = async () => {
  const totalHours = TWELVE_CATEGORIES.reduce((s, c) => { const m = c.hoursPerYear.match(/(\d+)/); return s + (m ? parseInt(m[1], 10) : 0); }, 0);
  const payload = {
    $schema: 'https://pointcast.xyz/civic-personal-agent.json',
    name: SURFACE_META.title, subtitle: SURFACE_META.subtitle, thesis: SURFACE_META.thesis,
    paperNumber: SURFACE_META.paperNumber, parentPaper: SURFACE_META.parentPaper,
    authors: SURFACE_META.authors, date: SURFACE_META.date,
    principles: PRINCIPLES, twelveCategories: TWELVE_CATEGORIES, fourLayers: FOUR_LAYERS,
    privacyEthics: PRIVACY_ETHICS, adapterRegistry: ADAPTER_REGISTRY,
    practices: PRACTICES, references: REFERENCES, notes: SURFACE_NOTES,
    counts: { categories: TWELVE_CATEGORIES.length, principles: PRINCIPLES.length, layers: FOUR_LAYERS.length, ethics: PRIVACY_ETHICS.length, adapters: ADAPTER_REGISTRY.length, practices: PRACTICES.length, totalHoursReclaimable: totalHours },
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/civic-personal-agent', parent: 'https://pointcast.xyz/forkable-radius',
    related: { forkableRadius: 'https://pointcast.xyz/forkable-radius', coordinate: 'https://pointcast.xyz/coordinate', civicTranslation: 'https://pointcast.xyz/civic-translation', mutualAidMesh: 'https://pointcast.xyz/mutual-aid-mesh', commons: 'https://pointcast.xyz/commons', civicLayer: 'https://pointcast.xyz/civic-layer', goal: 'https://pointcast.xyz/goal', ues: 'https://pointcast.xyz/university-of-el-segundo' },
  };
  return new Response(JSON.stringify(payload, null, 2), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
};
