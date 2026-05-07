import type { APIRoute } from 'astro';
import { COORDINATE_NOTES, DEPLOYMENT_GRID, HOW_TO_FORK, HUB_META, NEIGHBORHOODS, SHAPES, STATUS_LEGEND } from '../lib/coordinate';

export const GET: APIRoute = async () => {
  const statusCounts: Record<string, number> = {};
  DEPLOYMENT_GRID.forEach((c) => { statusCounts[c.status] = (statusCounts[c.status] || 0) + 1; });
  const payload = {
    $schema: 'https://pointcast.xyz/coordinate.json',
    name: HUB_META.title, subtitle: HUB_META.subtitle, tagline: HUB_META.tagline,
    thesis: HUB_META.thesis, authors: HUB_META.authors,
    neighborhoods: NEIGHBORHOODS, shapes: SHAPES, deploymentGrid: DEPLOYMENT_GRID,
    statusLegend: STATUS_LEGEND, howToFork: HOW_TO_FORK, notes: COORDINATE_NOTES,
    counts: { neighborhoods: NEIGHBORHOODS.length, shapes: SHAPES.length, totalCells: DEPLOYMENT_GRID.length, byStatus: statusCounts },
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/coordinate', parent: 'https://pointcast.xyz/forkable-radius',
    related: { forkableRadius: 'https://pointcast.xyz/forkable-radius', commons: 'https://pointcast.xyz/commons', commonForms: 'https://pointcast.xyz/common-forms', marineLayer: 'https://pointcast.xyz/marine-layer', adventureNetworks2: 'https://pointcast.xyz/adventure-networks-2', labs: 'https://pointcast.xyz/labs', ues: 'https://pointcast.xyz/university-of-el-segundo' },
  };
  return new Response(JSON.stringify(payload, null, 2), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
};
