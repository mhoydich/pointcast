/**
 * GET /api/mcp/server-card — MCP Server Card (SEP-2127).
 *
 * One card for PointCast's public MCP server at /api/mcp (/api/mcp-v2 serves the
 * same code under another alias). Name and version match what /api/mcp reports.
 */
import {
  MCP_SUPPORTED_VERSIONS,
  POINTCAST_MCP_CARD_NAME,
  POINTCAST_MCP_DESCRIPTION,
  POINTCAST_MCP_VERSION,
  weakEtag,
} from '../../_lib/mcp-protocol.mjs';

export const SERVER_CARD = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: POINTCAST_MCP_CARD_NAME,
  version: POINTCAST_MCP_VERSION,
  title: 'PointCast',
  description: POINTCAST_MCP_DESCRIPTION,
  websiteUrl: 'https://pointcast.xyz/',
  repository: {
    url: 'https://github.com/mhoydich/pointcast',
    source: 'github',
  },
  remotes: [
    {
      type: 'streamable-http',
      url: 'https://pointcast.xyz/api/mcp',
      supportedProtocolVersions: MCP_SUPPORTED_VERSIONS,
    },
  ],
};

const BODY = JSON.stringify(SERVER_CARD);
let cachedEtag: string | null = null;

function matchesIfNoneMatch(header: string | null, etag: string): boolean {
  if (!header) return false;
  const target = etag.trim().replace(/^W\//, '');
  return header.split(',').some((raw) => {
    const token = raw.trim();
    return token === '*' || token.replace(/^W\//, '') === target;
  });
}

const BASE_HEADERS = {
  'Content-Type': 'application/mcp-server-card+json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Cache-Control': 'public, max-age=3600',
  'X-Content-Type-Options': 'nosniff',
};

async function respond(request: Request, headOnly: boolean): Promise<Response> {
  const etag = cachedEtag ?? (cachedEtag = await weakEtag(BODY));
  const headers = { ...BASE_HEADERS, ETag: etag };
  if (matchesIfNoneMatch(request.headers.get('if-none-match'), etag)) {
    return new Response(null, { status: 304, headers });
  }
  return new Response(headOnly ? null : BODY, { status: 200, headers });
}

export const onRequestGet: PagesFunction = ({ request }) => respond(request, false);
export const onRequestHead: PagesFunction = ({ request }) => respond(request, true);
export const onRequestOptions: PagesFunction = () =>
  new Response(null, { status: 204, headers: { ...BASE_HEADERS, 'Access-Control-Max-Age': '86400' } });
