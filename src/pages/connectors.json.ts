import type { APIRoute } from 'astro';
import { POINTCAST_CONNECTORS } from '../lib/pointcast-connectors';
import { POINTCAST_AGENT_KIT } from '../lib/pointcast-agent-kit';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/connectors.schema.json',
    name: 'PointCast Connector Links',
    description:
      'Addable MCP connector links for AI clients. Paste the endpoint URL into a custom connector flow, or use the client-specific setup notes. Reads stay free. A valid PointCast x402 receipt in X-PointCast-Receipt unlocks write tools and higher limits for 24 hours after the $0.01 USDC day pass.',
    generatedAt: new Date().toISOString(),
    canonical: 'https://pointcast.xyz/connectors',
    agentKit: POINTCAST_AGENT_KIT,
    connectors: POINTCAST_CONNECTORS.map((connector) => ({
      ...connector,
      installUrl: connector.endpoint,
      mcp: {
        endpoint: connector.endpoint,
        transport: 'http',
        protocol: 'json-rpc-2.0',
      },
    })),
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=300',
    },
  });
};
