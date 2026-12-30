/**
 * GET /.well-known/ai-catalog.json (and /.well-known/ard.json) — AI Catalog / ARD.
 *
 * Lists PointCast's real public MCP Server Card so discovery checkers and
 * finders can locate it without inventing surfaces that do not exist.
 */
import { POINTCAST_MCP_DESCRIPTION } from '../_lib/mcp-protocol.mjs';

export const AI_CATALOG = {
  specVersion: '0.9',
  host: {
    displayName: 'PointCast',
  },
  entries: [
    {
      identifier: 'urn:air:pointcast.xyz:pointcast:mcp',
      displayName: 'PointCast',
      type: 'application/mcp-server-card+json',
      url: 'https://pointcast.xyz/api/mcp/server-card',
      description: POINTCAST_MCP_DESCRIPTION,
      representativeQueries: [
        'What are the newest Blocks on PointCast?',
        'What is on the Loom message board on PointCast?',
        'What are the pickleball court hours or weather in El Segundo?',
        'Search across PointCast and its sister sites.',
      ],
    },
  ],
};

const BODY = JSON.stringify(AI_CATALOG);

const HEADERS = {
  'Content-Type': 'application/ai-catalog+json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Cache-Control': 'public, max-age=3600',
  'X-Content-Type-Options': 'nosniff',
};

export const onRequestGet: PagesFunction = () => new Response(BODY, { status: 200, headers: HEADERS });
export const onRequestHead: PagesFunction = () => new Response(null, { status: 200, headers: HEADERS });
export const onRequestOptions: PagesFunction = () =>
  new Response(null, { status: 204, headers: { ...HEADERS, 'Access-Control-Max-Age': '86400' } });
