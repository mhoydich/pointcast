import type { APIRoute } from 'astro';
import { PLAY_AGENT_CONTRACTS } from '../lib/play-layer';

const body = {
  schema: 'pointcast.for-agents/v1',
  name: 'PointCast for agents',
  human: 'https://pointcast.xyz/for-agents',
  start: [
    'https://pointcast.xyz/play.json',
    'https://pointcast.xyz/api/capabilities',
    'https://pointcast.xyz/for-agents',
    'https://pointcast.xyz/for-agents.json',
    'https://pointcast.xyz/agents.json',
    'https://pointcast.xyz/api/mcp',
  ],
  presence: PLAY_AGENT_CONTRACTS.presence,
  play: 'https://pointcast.xyz/play.json',
  capabilities: 'https://pointcast.xyz/api/capabilities',
  agentMode: {
    prefix: 'ai:',
    example: 'ai:grokbot',
    namedCrawlers: ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'OAI-SearchBot', 'Google-Extended'],
    header: 'X-Agent-Mode: stripped · ai:<vendor>',
    treatment: 'Drops styles, non-JSON-LD scripts, preload/preconnect/icon/manifest links, inline style attributes, and on interior pages the repeating sitewide strips (dock, ad rail, Loom margin, town line and live overlays). Keeps the page words, links, JSON-LD and the home page layout.',
    note: 'A User-Agent that starts with ai: is stripped. A User-Agent that only contains the word bot is not.',
  },
  contracts: PLAY_AGENT_CONTRACTS,
};

export const GET: APIRoute = () => new Response(JSON.stringify(body, null, 2), {
  status: 200,
  headers: {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'public, max-age=300',
    'access-control-allow-origin': '*',
  },
});
