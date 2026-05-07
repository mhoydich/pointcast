import type { APIRoute } from 'astro';
import { ABSTRACT, PAPER_META, PAPER_NOTES, REFERENCES, SECTIONS, TWELVE_PRINCIPLES } from '../lib/synthesisPaper';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/lab-and-radius.json',
    name: PAPER_META.title, publication: PAPER_META.publication, paperNumber: PAPER_META.paperNumber,
    series: PAPER_META.series, doi: PAPER_META.doi, authors: PAPER_META.authors,
    affiliation: PAPER_META.affiliation, date: PAPER_META.date,
    abstract: ABSTRACT, sections: SECTIONS, twelvePrinciples: TWELVE_PRINCIPLES,
    references: REFERENCES, notes: PAPER_NOTES,
    counts: { sections: SECTIONS.length, principles: TWELVE_PRINCIPLES.length, references: REFERENCES.length, byPhase: { 'Phase 0': TWELVE_PRINCIPLES.filter((p) => p.phase === 'Phase 0').length, 'Phase 1': TWELVE_PRINCIPLES.filter((p) => p.phase === 'Phase 1').length, 'Phase 2': TWELVE_PRINCIPLES.filter((p) => p.phase === 'Phase 2').length, 'Phase 3': TWELVE_PRINCIPLES.filter((p) => p.phase === 'Phase 3').length } },
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/lab-and-radius', parent: 'https://pointcast.xyz/labs',
    related: { seriesHub: 'https://pointcast.xyz/labs', menloPark: 'https://pointcast.xyz/menlo-park', bellLabs: 'https://pointcast.xyz/bell-labs', polaroidLab: 'https://pointcast.xyz/polaroid-lab', parc: 'https://pointcast.xyz/parc', forkableRadius: 'https://pointcast.xyz/forkable-radius', commons: 'https://pointcast.xyz/commons', marineLayer: 'https://pointcast.xyz/marine-layer' },
  };
  return new Response(JSON.stringify(payload, null, 2), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
};
