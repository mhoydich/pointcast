import type { APIRoute } from 'astro';
import { ACTIVATION_LEVELS, ANNUAL_DRILL, PRINCIPLES, REFERENCES, REGISTRY_COMPONENTS, SIX_RISK_PROFILES, SURFACE_META, SURFACE_NOTES } from '../lib/mutualAidMesh';
export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/mutual-aid-mesh.json',
    name: SURFACE_META.title, subtitle: SURFACE_META.subtitle, thesis: SURFACE_META.thesis,
    paperNumber: SURFACE_META.paperNumber, parentPaper: SURFACE_META.parentPaper,
    authors: SURFACE_META.authors, date: SURFACE_META.date,
    principles: PRINCIPLES, riskProfiles: SIX_RISK_PROFILES,
    registryComponents: REGISTRY_COMPONENTS, activationLevels: ACTIVATION_LEVELS,
    annualDrill: ANNUAL_DRILL, references: REFERENCES, notes: SURFACE_NOTES,
    counts: { principles: PRINCIPLES.length, riskProfiles: SIX_RISK_PROFILES.length, registryComponents: REGISTRY_COMPONENTS.length, activationLevels: ACTIVATION_LEVELS.length, drillStages: ANNUAL_DRILL.length },
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/mutual-aid-mesh', parent: 'https://pointcast.xyz/forkable-radius',
    related: { forkableRadius: 'https://pointcast.xyz/forkable-radius', coordinate: 'https://pointcast.xyz/coordinate', commons: 'https://pointcast.xyz/commons', fire: 'https://pointcast.xyz/fire', geology: 'https://pointcast.xyz/geology', civicTranslation: 'https://pointcast.xyz/civic-translation', ues: 'https://pointcast.xyz/university-of-el-segundo' },
  };
  return new Response(JSON.stringify(payload, null, 2), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
};
