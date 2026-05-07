import type { APIRoute } from 'astro';
import { DIFFERENTIATORS, PARTICIPANT_ECONOMICS, POINTCAST_SURFACES, REFERENCES, REQUIREMENTS_FROM_MIKE, SEASON_META, SEASON_NOTES, SEASON_SHAPE, SPONSOR_PACKAGES, TIMING_OPTIONS, TREASURY_TARGET, TWELVE_WEEK_CALENDAR } from '../lib/adventureNetworks2';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/adventure-networks-2.json',
    name: SEASON_META.title, subtitle: SEASON_META.subtitle, thesis: SEASON_META.thesis,
    publication: SEASON_META.publication, paperNumber: SEASON_META.paperNumber,
    authors: SEASON_META.authors, affiliation: SEASON_META.affiliation, date: SEASON_META.date,
    predecessor: SEASON_META.predecessor,
    seasonShape: SEASON_SHAPE, calendar: TWELVE_WEEK_CALENDAR,
    pointcastSurfaces: POINTCAST_SURFACES, sponsorPackages: SPONSOR_PACKAGES,
    treasuryTarget: TREASURY_TARGET, participantEconomics: PARTICIPANT_ECONOMICS,
    differentiators: DIFFERENTIATORS, timingOptions: TIMING_OPTIONS,
    requirementsFromMike: REQUIREMENTS_FROM_MIKE, references: REFERENCES, notes: SEASON_NOTES,
    counts: { weeks: TWELVE_WEEK_CALENDAR.length, surfaces: POINTCAST_SURFACES.length, sponsorTiers: SPONSOR_PACKAGES.length, differentiators: DIFFERENTIATORS.length, timingOptions: TIMING_OPTIONS.length },
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/adventure-networks-2',
    parent: 'https://pointcast.xyz/university-of-el-segundo',
    related: { ues: 'https://pointcast.xyz/university-of-el-segundo', forkableRadius: 'https://pointcast.xyz/forkable-radius', labs: 'https://pointcast.xyz/labs', commons: 'https://pointcast.xyz/commons', marineLayer: 'https://pointcast.xyz/marine-layer', parc: 'https://pointcast.xyz/parc' },
  };
  return new Response(JSON.stringify(payload, null, 2), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
};
