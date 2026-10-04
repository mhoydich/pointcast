import data from '../../data/neighborhood-signals.json';
export const prerender = true;
export function GET() {
  return new Response(JSON.stringify({ schemaVersion: data.schemaVersion, readOnly: true, edition: data.edition, freshnessSemantics: data.freshnessSemantics, sources: data.sources, refreshPolicy: data.refreshPolicy }), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'X-Content-Type-Options': 'nosniff' } });
}
