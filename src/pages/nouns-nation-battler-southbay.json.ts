/**
 * /nouns-nation-battler-southbay.json - machine-readable manifest for the
 * South Bay Battler regional Nouns Nation league surface.
 */
import type { APIRoute } from 'astro';
import {
  SOUTH_BAY_BRACKET_LANES,
  SOUTH_BAY_CENTER,
  SOUTH_BAY_FEATURE_WIRE,
  SOUTH_BAY_LOCATION_TEAMS,
  SOUTH_BAY_MAP_BOUNDS,
  SOUTH_BAY_RADIUS_MILES,
  SOUTH_BAY_SPONSOR_TEAMS,
  SOUTH_BAY_TEAMS,
  buildSouthBaySlate,
  getSouthBayTeam,
  nounPicsUrl,
  pacificDateKey,
  teamMapPoint,
} from '../lib/battler-southbay';

const now = new Date();
const slateDate = pacificDateKey(now);

const teamPayload = SOUTH_BAY_TEAMS.map((team) => ({
  slug: team.slug,
  name: team.name,
  shortCode: team.shortCode,
  kind: team.kind,
  entrySeed: team.entrySeed,
  tagline: team.tagline,
  coords: team.coords,
  mapPoint: teamMapPoint(team),
  colors: team.colors,
  nouns: team.nouns,
  nounPics: team.nouns.map(nounPicsUrl),
  turfCue: team.turfCue,
  turfBg: team.turfBg,
  lore: team.lore,
  sponsorLine: team.sponsorLine,
  activation: team.activation,
}));

const payload = {
  $schema: 'https://pointcast.xyz/for-agents',
  generatedAt: now.toISOString(),
  name: 'South Bay Battler',
  status: 'regional sibling surface for Nouns Nation Battler',
  human: 'https://pointcast.xyz/nouns-nation-battler-southbay/',
  manifest: 'https://pointcast.xyz/nouns-nation-battler-southbay.json',
  parentBattler: {
    human: 'https://pointcast.xyz/nouns-nation-battler/',
    manifest: 'https://pointcast.xyz/nouns-nation-battler.json',
    playable: 'https://pointcast.xyz/games/nouns-nation-battler/',
    sponsors: 'https://pointcast.xyz/nouns-nation-battler-sponsors/',
  },
  intent:
    'A loud South Bay/Westside-localized Nouns Nation Battler league inside a 25-mile broadcast circle around El Segundo, with 16 location teams, 8 sponsor wildcard mini-teams, deterministic real noun.pics rosters, pixel-art turf cards, bracket lanes, a nightly mock slate, and a rough desk map.',
  geography: {
    radiusMiles: SOUTH_BAY_RADIUS_MILES,
    center: SOUTH_BAY_CENTER,
    mapBounds: SOUTH_BAY_MAP_BOUNDS,
  },
  roster: {
    totalTeams: SOUTH_BAY_TEAMS.length,
    locationTeams: SOUTH_BAY_LOCATION_TEAMS.length,
    sponsorWildcards: SOUTH_BAY_SPONSOR_TEAMS.length,
    startersPerTeam: 5,
    nounPicsTemplate: 'https://noun.pics/{seed}.svg',
    assetRule: 'Use real noun.pics SVGs only; no procedural Noun lookalikes.',
    teams: teamPayload,
  },
  bracket: {
    format: '8 lanes, each with two location teams and one sponsor wildcard trespasser',
    lanes: SOUTH_BAY_BRACKET_LANES.map((lane) => ({
      ...lane,
      teams: {
        top: getSouthBayTeam(lane.topSlug).name,
        bottom: getSouthBayTeam(lane.bottomSlug).name,
        wildcard: getSouthBayTeam(lane.wildcardSlug).name,
      },
    })),
  },
  tonightSlate: {
    date: slateDate,
    seed: `southbay-slate:${slateDate}`,
    games: buildSouthBaySlate(now).map((game) => ({
      ...game,
      home: getSouthBayTeam(game.homeSlug).name,
      away: getSouthBayTeam(game.awaySlug).name,
    })),
  },
  surface: {
    channel: 'BTL.SOUTHBAY',
    aesthetic: [
      'GeoCities sports desk',
      'SimCity-local map logic',
      'chunky pixel-art isometric turf',
      'late-90s web chrome',
      'saturated clashing team colors',
    ],
    sections: [
      'channel header strip',
      'marquee ticker',
      'bracket board',
      'tonight slate',
      'team grid',
      'sponsor desk row',
      '25-mile radius map',
      'feature wire',
      'parent Battler footer',
    ],
  },
  featureWire: SOUTH_BAY_FEATURE_WIRE,
};

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
