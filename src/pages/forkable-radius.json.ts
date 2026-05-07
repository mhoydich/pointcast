import type { APIRoute } from 'astro';
import { ABSTRACT, DESIGN_PRINCIPLES, FEDERATION_PROTOCOL, FORCING_FUNCTIONS, PAPER_META, PAPER_NOTES, REFERENCES, SIX_SHAPES } from '../lib/forkableRadius';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/forkable-radius.json',
    name: PAPER_META.title, shortTitle: PAPER_META.shortTitle,
    publication: PAPER_META.publication, paperNumber: PAPER_META.paperNumber,
    authors: PAPER_META.authors, affiliation: PAPER_META.affiliation,
    date: PAPER_META.date, thesis: PAPER_META.thesis, abstract: ABSTRACT,
    sixShapes: SIX_SHAPES, designPrinciples: DESIGN_PRINCIPLES,
    forcingFunctions: FORCING_FUNCTIONS, federation: FEDERATION_PROTOCOL,
    references: REFERENCES, notes: PAPER_NOTES,
    counts: { shapes: SIX_SHAPES.length, principles: DESIGN_PRINCIPLES.length, forcingFunctions: FORCING_FUNCTIONS.length, federationLayers: FEDERATION_PROTOCOL.layers.length, references: REFERENCES.length },
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/forkable-radius',
    parent: 'https://pointcast.xyz/university-of-el-segundo',
    related: { ues: 'https://pointcast.xyz/university-of-el-segundo', commons: 'https://pointcast.xyz/commons', marineLayer: 'https://pointcast.xyz/marine-layer', civicLayer: 'https://pointcast.xyz/civic-layer', commonForms: 'https://pointcast.xyz/common-forms', labs: 'https://pointcast.xyz/labs', adventureNetworks2: 'https://pointcast.xyz/adventure-networks-2' },
  };
  return new Response(JSON.stringify(payload, null, 2), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
};
