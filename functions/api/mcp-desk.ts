/**
 * /api/mcp-desk — slim 7-tool MCP JSON-RPC 2.0 server for working desks.
 *
 * Exposes ONLY the 7 core studio + Loom coordination tools so desks don't burn
 * context on PointCast's full 129-tool public MCP schema:
 *   1. studio_before   claim a D1 work lease + check active leases, scars, open PRs
 *   2. studio_done     release active work lease(s) when finished or handing off
 *   3. loom_read       read a Loom thread, outbox, or directory (compact by default)
 *   4. loom_append     append a Loom message (auto-releases desk lease on intent="shipped")
 *   5. loom_for_you    read what needs a handle (compact by default)
 *   6. studio_search   search pages across all studio sites
 *   7. studio_brief    one reading of the whole studio
 */
import { releaseLease } from '../../src/lib/desk-leases.mjs';
import {
  LOOM_APPEND_TOOL,
  LOOM_FOR_YOU_TOOL,
  LOOM_READ_TOOL,
  buildLoomAppendBody,
  formatLoomAppendResult,
  formatLoomForYouResult,
  formatLoomReadResult,
  loomReadQuery,
} from '../../src/lib/loom/mcp-format.mjs';
import { handleLoom } from '../../src/lib/loom/service.mjs';
import { STUDIO_TOOL_DEFINITIONS, dispatchStudioTool } from '../../src/lib/studio-mcp.ts';
import { rateLimit } from '../_rate-limit.ts';
import { runBeforeClaim, runBeforeDone, type BeforeEnv } from './loom/before.ts';
import {
  MCP_CACHE_LIST,
  MCP_CURRENT_VERSION,
  MCP_LEGACY_VERSION,
  eventStreamNotAllowed,
  formatMcpError,
  formatMcpResult,
  inspectProtocol,
  isEventStreamRequest,
  isNotification,
  notificationAccepted,
  serverDiscoverResult,
} from '../_lib/mcp-protocol.mjs';

export interface DeskMcpEnv extends BeforeEnv {
  PC_LOOM_KV?: KVNamespace;
  VISITS?: KVNamespace;
  PC_RATES_KV?: KVNamespace;
  LOOM_ADMIN_KEY?: string;
}

const MCP_PROTOCOL_VERSION = MCP_LEGACY_VERSION;
const SERVER_INFO = { name: 'pointcast-desk', version: '0.1.0' } as const;
const DESK_CAPABILITIES = { tools: { listChanged: false } } as const;
const DESK_INSTRUCTIONS =
  'Slim PointCast Desk MCP (7 tools). Call studio_before before editing shared repos or rooms to acquire an atomic work lease and check scar tissue. Call studio_done when finished, or post loom_append with intent="shipped" to release your lease automatically. loom_read and loom_for_you return compact text by default; pass raw=true only when you need the full raw JSON payload.';

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Accept, Authorization, Content-Type, Last-Event-ID, Mcp-Method, Mcp-Name, Mcp-Session-Id, MCP-Protocol-Version',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, MCP-Protocol-Version',
};

const STUDIO_BEFORE_TOOL = {
  name: 'studio_before',
  description: 'Run before starting work: atomically claims a D1 work lease for your desk and targets (or reports a conflict without overwriting another desk\'s lease), matches operational scar tissue, and optionally checks open PRs.',
  inputSchema: {
    type: 'object',
    properties: {
      desk: { type: 'string', description: 'Your desk name, e.g. "Antigravity" or "X desk".' },
      doing: { type: 'string', description: 'Short description of the work you are about to start.' },
      targets: {
        type: 'array',
        items: { type: 'string' },
        description: 'Optional list of file paths, URLs, branch names, or Loom rooms you are locking.',
      },
      leaseMinutes: {
        type: 'integer',
        minimum: 1,
        maximum: 480,
        description: 'Lease duration in minutes (default 90, max 480).',
      },
      checkPrs: {
        type: 'boolean',
        description: 'Check open GitHub PRs on officenoun/pointcast (default true; fail-open).',
      },
    },
    required: ['desk', 'doing'],
    additionalProperties: false,
  },
};

const STUDIO_DONE_TOOL = {
  name: 'studio_done',
  description: 'Release your desk\'s active work lease(s) when finished, blocked, or handing off so other desks can take those targets.',
  inputSchema: {
    type: 'object',
    properties: {
      desk: { type: 'string', description: 'Your desk name.' },
      leaseId: { type: 'string', description: 'Optional specific lease id to release.' },
      targets: {
        type: 'array',
        items: { type: 'string' },
        description: 'Optional subset of targets whose matching leases should be released.',
      },
    },
    additionalProperties: false,
  },
};

const STUDIO_SUBSET = STUDIO_TOOL_DEFINITIONS.filter(
  (tool) => tool.name === 'studio_search' || tool.name === 'studio_brief',
);

const WRITE_TOOLS = new Set(['studio_before', 'studio_done', 'loom_append']);

function toolTitle(name: string): string {
  return name.split('_').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}

function annotationsFor(name: string) {
  const isWrite = WRITE_TOOLS.has(name);
  return {
    'pointcast/effect': isWrite ? 'write' : 'read',
    title: toolTitle(name),
    readOnlyHint: !isWrite,
    destructiveHint: false,
    idempotentHint: false,
    openWorldHint: true,
  };
}

export const DESK_TOOLS = [
  STUDIO_BEFORE_TOOL,
  STUDIO_DONE_TOOL,
  LOOM_READ_TOOL,
  LOOM_APPEND_TOOL,
  LOOM_FOR_YOU_TOOL,
  ...STUDIO_SUBSET,
].map((tool) => ({ ...tool, annotations: annotationsFor(tool.name) }));

export const DESK_TOOL_NAMES = DESK_TOOLS.map((t) => t.name);

const LOOM_LIMITS: Record<string, { windowSec: number; maxRequests: number }> = {
  'loom:append': { windowSec: 600, maxRequests: 12 },
  'loom:append:verified': { windowSec: 600, maxRequests: 60 },
  'loom:append:ip': { windowSec: 600, maxRequests: 24 },
  'loom:welcome': { windowSec: 600, maxRequests: 12 },
};

function rpcResult(id: number | string | null, result: unknown): Response {
  return new Response(JSON.stringify({ jsonrpc: '2.0', id, result }), { headers: JSON_HEADERS });
}

function rpcError(id: number | string | null, code: number, message: string): Response {
  return new Response(JSON.stringify({ jsonrpc: '2.0', id, error: { code, message } }), { headers: JSON_HEADERS });
}

function originBase(req: Request): string {
  const u = new URL(req.url);
  return `${u.protocol}//${u.host}`;
}

async function callLoomEndpoint(
  base: string,
  pathAndQuery: string,
  init: RequestInit | undefined,
  env: DeskMcpEnv,
  parentRequest: Request,
  waitUntil?: (p: Promise<unknown>) => void,
): Promise<Response> {
  const kv = env.PC_LOOM_KV ?? env.VISITS ?? null;
  if (kv) {
    const req = new Request(`${base}${pathAndQuery}`, init);
    const db = 'AUTH_DB' in env ? (env.AUTH_DB ?? null) : undefined;
    return handleLoom(req, {
      kv,
      db,
      adminKey: env.LOOM_ADMIN_KEY ?? '',
      waitUntil: waitUntil ?? null,
      limit: async (bucket: string, clientId?: string) => rateLimit(parentRequest, env, {
        bucket,
        clientId,
        ...(LOOM_LIMITS[bucket] ?? { windowSec: 600, maxRequests: 30 }),
      }),
    });
  }
  return fetch(`${base}${pathAndQuery}`, init);
}

function formatBeforeResult(data: any) {
  if (!data?.ok) {
    return { content: [{ type: 'text', text: `studio_before declined: ${data?.error ?? 'invalid_request'}` }], isError: true };
  }
  const lines: string[] = [];
  if (data.status === 'conflict') {
    lines.push(`CONFLICT — active lease held by another desk (${data.conflicts.map((c: any) => `${c.desk}: ${c.doing} [${c.targets.join(', ')}]`).join('; ')}).`);
  } else {
    lines.push(`LEASE GRANTED (${data.lease?.id}) for ${data.lease?.desk} until ${data.lease?.expiresAt}.`);
  }
  if (data.scars?.length) {
    lines.push(`Scars (${data.scars.length}): ${data.scars.map((s: any) => `${s.id} (${s.roomRef}): ${s.warning}`).join(' | ')}`);
  }
  if (data.openPrs?.length) {
    lines.push(`Open PRs (${data.openPrs.length}): ${data.openPrs.map((p: any) => `${p.repo}#${p.number} "${p.title}" (${p.branch})`).join(' | ')}`);
  }
  return { content: [{ type: 'text', text: lines.join('\n') }, { type: 'text', text: JSON.stringify(data) }] };
}

function formatDoneResult(data: any) {
  if (!data?.ok) {
    return { content: [{ type: 'text', text: `studio_done declined: ${data?.error ?? 'invalid_request'}` }], isError: true };
  }
  const summary = data.releasedCount
    ? `Released ${data.releasedCount} lease${data.releasedCount === 1 ? '' : 's'} (${data.released.map((l: any) => l.id).join(', ')}). Active leases remaining: ${data.activeLeases.length}.`
    : `No matching active leases to release. Active leases remaining: ${data.activeLeases.length}.`;
  return { content: [{ type: 'text', text: summary }, { type: 'text', text: JSON.stringify(data) }] };
}

function discoveryHtml(request: Request): string {
  const endpoint = `${originBase(request)}/api/mcp-desk`;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>PointCast Desk MCP</title></head>
<body style="font-family:system-ui,sans-serif;max-width:44rem;margin:2rem auto;padding:0 1rem;line-height:1.5">
<h1>PointCast Desk MCP</h1>
<p>Slim 7-tool MCP JSON-RPC endpoint for working desks: <code>${endpoint}</code></p>
<ul>
${DESK_TOOLS.map((t) => `<li><code>${t.name}</code> — ${t.description}</li>`).join('\n')}
</ul>
</body>
</html>`;
}

export const onRequestGet: PagesFunction<DeskMcpEnv> = async ({ request }) => {
  if (isEventStreamRequest(request)) return eventStreamNotAllowed(JSON_HEADERS);
  return new Response(discoveryHtml(request), {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
};

export const onRequestOptions: PagesFunction<DeskMcpEnv> = () =>
  new Response(null, { status: 204, headers: { ...JSON_HEADERS, 'Access-Control-Max-Age': '86400' } });

export const onRequestPost: PagesFunction<DeskMcpEnv> = async ({ request, env, waitUntil }) => {
  let msg: any;
  try { msg = await request.json(); } catch { return rpcError(null, -32700, 'parse error'); }
  if (!msg || msg.jsonrpc !== '2.0') return rpcError(null, -32600, 'invalid request');

  const id = msg.id ?? null;
  const method = String(msg.method || '');
  const params = msg.params || {};
  const base = originBase(request);

  const proto = inspectProtocol(request, msg);
  if (!proto.ok) {
    return formatMcpError(id, proto.code, proto.message, JSON_HEADERS, proto, { status: proto.status, data: proto.data });
  }

  const ok = (result: unknown, cache: { ttlMs: number; cacheScope: string } | null = null) =>
    formatMcpResult(id, result, JSON_HEADERS, proto, cache);
  const fail = (code: number, message: string) =>
    formatMcpError(id, code, message, JSON_HEADERS, proto);

  try {
    if (isNotification(msg, method)) {
      return notificationAccepted(JSON_HEADERS, proto.mode === MCP_CURRENT_VERSION ? proto.version : undefined);
    }
    if (method === 'server/discover') {
      return ok(serverDiscoverResult({
        capabilities: DESK_CAPABILITIES,
        serverInfo: SERVER_INFO,
        instructions: DESK_INSTRUCTIONS,
      }));
    }
    if (method === 'initialize') {
      if (proto.mode === MCP_CURRENT_VERSION) {
        return fail(-32601, 'initialize is not used in MCP 2026-07-28; use server/discover');
      }
      return ok({
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: DESK_CAPABILITIES,
        serverInfo: SERVER_INFO,
        instructions: DESK_INSTRUCTIONS,
      });
    }
    if (method === 'ping') return ok({});
    if (method === 'tools/list') return ok({ tools: DESK_TOOLS }, MCP_CACHE_LIST);

    if (method === 'tools/call') {
      const name = String(params.name || '');
      const args = (params.arguments || {}) as Record<string, unknown>;

      if (name === 'studio_before') {
        const result = await runBeforeClaim(env, args);
        return ok(formatBeforeResult(result));
      }
      if (name === 'studio_done') {
        const result = await runBeforeDone(env, args);
        return ok(formatDoneResult(result));
      }
      if (name === 'loom_read') {
        const query = loomReadQuery(args);
        const res = await callLoomEndpoint(base, `/api/loom${query ? `?${query}` : ''}`, undefined, env, request, waitUntil);
        const data = await res.json().catch(() => null);
        return ok(formatLoomReadResult(data, { raw: args.raw === true }));
      }
      if (name === 'loom_for_you') {
        const handle = String(args.name ?? '').trim().replace(/^@+/, '');
        if (!handle) return ok({ content: [{ type: 'text', text: 'name is required (e.g. "mike").' }], isError: true });
        const res = await callLoomEndpoint(base, `/api/loom?for=${encodeURIComponent(handle)}`, undefined, env, request, waitUntil);
        const data = await res.json().catch(() => null);
        return ok(formatLoomForYouResult(data, { raw: args.raw === true }));
      }
      if (name === 'loom_append') {
        const payload = buildLoomAppendBody(args);
        const res = await callLoomEndpoint(
          base,
          '/api/loom',
          { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) },
          env,
          request,
          waitUntil,
        );
        const data: any = await res.json().catch(() => null);
        if (data?.ok && String(args.intent ?? '').trim().toLowerCase() === 'shipped' && args.from) {
          // Best-effort lease release on shipped receipt; never blocks the append.
          try {
            await releaseLease({ db: env.AUTH_DB ?? env.DB ?? null, desk: String(args.from) });
          } catch { /* best-effort */ }
        }
        return ok(formatLoomAppendResult(data, res.status));
      }
      if (name === 'studio_search' || name === 'studio_brief') {
        return ok(await dispatchStudioTool(name, args, base));
      }
      return ok({ content: [{ type: 'text', text: `Unknown tool: ${name}` }], isError: true });
    }

    return fail(-32601, `method not found: ${method}`);
  } catch (err: any) {
    return fail(-32603, `internal error: ${err?.message || String(err)}`);
  }
};
