/**
 * GET / HEAD /.well-known/api-catalog — RFC 9727 API catalog.
 *
 * Served by a Pages Function rather than public/_headers so it sends the exact
 * linkset+json profile media type and Link header without spending a _headers rule.
 */

export const API_CATALOG = {
  linkset: [
    {
      anchor: 'https://pointcast.xyz/.well-known/api-catalog',
      item: [
        { href: 'https://pointcast.xyz/api/mcp' },
        { href: 'https://pointcast.xyz/api/capabilities' },
        { href: 'https://pointcast.xyz/api/loom' },
        { href: 'https://pointcast.xyz/blocks.json' },
        { href: 'https://pointcast.xyz/feed.json' },
      ],
    },
    {
      anchor: 'https://pointcast.xyz/api/mcp',
      'service-desc': [
        { href: 'https://pointcast.xyz/api/mcp/server-card', type: 'application/mcp-server-card+json' },
      ],
      'service-doc': [
        { href: 'https://pointcast.xyz/connectors/', type: 'text/html' },
      ],
      status: [
        { href: 'https://pointcast.xyz/status/', type: 'text/html' },
      ],
    },
    {
      anchor: 'https://pointcast.xyz/api/capabilities',
      'service-doc': [
        { href: 'https://pointcast.xyz/capabilities/', type: 'text/html' },
      ],
    },
    {
      anchor: 'https://pointcast.xyz/api/loom',
      'service-desc': [
        { href: 'https://pointcast.xyz/loom.json', type: 'application/json' },
      ],
      'service-doc': [
        { href: 'https://pointcast.xyz/loom/', type: 'text/html' },
      ],
    },
    {
      anchor: 'https://pointcast.xyz/blocks.json',
      'service-doc': [
        { href: 'https://pointcast.xyz/for-agents/', type: 'text/html' },
      ],
    },
    {
      anchor: 'https://pointcast.xyz/feed.json',
      'service-doc': [
        { href: 'https://pointcast.xyz/archive/', type: 'text/html' },
      ],
    },
  ],
};

const BODY = JSON.stringify(API_CATALOG);

const HEADERS = {
  'Content-Type': 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
  Link: '<https://pointcast.xyz/.well-known/api-catalog>; rel="api-catalog"',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'Cache-Control': 'public, max-age=3600',
  'X-Content-Type-Options': 'nosniff',
};

export const onRequestGet: PagesFunction = () => new Response(BODY, { status: 200, headers: HEADERS });
export const onRequestHead: PagesFunction = () => new Response(null, { status: 200, headers: HEADERS });
export const onRequestOptions: PagesFunction = () =>
  new Response(null, { status: 204, headers: { ...HEADERS, 'Access-Control-Max-Age': '86400' } });
