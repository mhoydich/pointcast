/**
 * pointcast.xyz/agent-economy.json — Machine-readable JSON twin for
 * "Paying the Machines: The 2027 Agent Commerce & Payment Rails Report".
 * Served from a Pages Function so it adds zero files to the static build.
 */
import { AGENT_ECONOMY_DATA } from './_lib/agent-economy-data.mjs';

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Cache-Control': 'public, max-age=300',
};

export const onRequestGet: PagesFunction = () =>
  new Response(JSON.stringify(AGENT_ECONOMY_DATA, null, 2) + '\n', { headers: HEADERS });

export const onRequestOptions: PagesFunction = () =>
  new Response(null, { status: 204, headers: HEADERS });
