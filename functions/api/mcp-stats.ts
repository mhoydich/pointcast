import { getMcpStats, type McpStatsEnv } from '../_lib/mcp-stats';

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Accept, Content-Type',
  'Cache-Control': 'no-store',
};

export const onRequestGet: PagesFunction<McpStatsEnv> = async ({ env }) =>
  new Response(JSON.stringify(await getMcpStats(env), null, 2), { headers: JSON_HEADERS });

export const onRequestOptions: PagesFunction<McpStatsEnv> = () =>
  new Response(null, { status: 204, headers: JSON_HEADERS });
