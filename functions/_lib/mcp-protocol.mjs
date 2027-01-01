/**
 * Shared MCP Streamable HTTP protocol helpers for /api/mcp, /api/mcp-v2 and /api/mcp-desk.
 *
 * Serves MCP revision 2026-07-28 alongside the 2025-06-18 handshake on the same endpoint:
 *   - Legacy clients use initialize -> 2025-06-18 (never 2026-07-28).
 *   - 2026-07-28 clients set params._meta["io.modelcontextprotocol/protocolVersion"] or call
 *     server/discover, and send matching MCP-Protocol-Version, Mcp-Method and Mcp-Name headers.
 *   - Notifications receive 202 Accepted with no body.
 *   - GET requests asking for text/event-stream (without text/html) receive 405 Method Not Allowed.
 */

export const MCP_LEGACY_VERSION = '2025-06-18';
export const MCP_CURRENT_VERSION = '2026-07-28';
export const MCP_SUPPORTED_CURRENT_VERSIONS = [MCP_CURRENT_VERSION];
export const MCP_SUPPORTED_VERSIONS = [MCP_CURRENT_VERSION, MCP_LEGACY_VERSION];

export const POINTCAST_MCP_CARD_NAME = 'xyz.pointcast/pointcast';
export const POINTCAST_MCP_VERSION = '0.16.0';
export const POINTCAST_MCP_DESCRIPTION =
  'Read PointCast blocks, rooms, El Segundo local pages, the Loom board and sister sites.';

export const MCP_CACHE_DISCOVER = { ttlMs: 3_600_000, cacheScope: 'public' };
export const MCP_CACHE_LIST = { ttlMs: 300_000, cacheScope: 'public' };
export const MCP_CACHE_READ = { ttlMs: 300_000, cacheScope: 'public' };

/** True when an MCP client opens GET for a server-push SSE stream rather than a browser asking for HTML. */
export function isEventStreamRequest(request) {
  const accept = (request.headers.get('accept') || '').toLowerCase();
  return accept.includes('text/event-stream') && !accept.includes('text/html');
}

export function eventStreamNotAllowed(headers) {
  return new Response(null, {
    status: 405,
    headers: { ...headers, Allow: 'POST, OPTIONS' },
  });
}

/** True for JSON-RPC 2.0 notifications (no id) and legacy initialized notices. */
export function isNotification(msg, method) {
  return msg?.id === undefined || method.startsWith('notifications/') || method === 'initialized';
}

export function notificationAccepted(headers, version) {
  return new Response(null, {
    status: 202,
    headers: version ? { ...headers, 'MCP-Protocol-Version': version } : headers,
  });
}

function expectedMcpName(method, params) {
  if (method === 'tools/call') return typeof params?.name === 'string' ? params.name : '';
  if (method === 'resources/read') return typeof params?.uri === 'string' ? params.uri : '';
  if (method === 'prompts/get') return typeof params?.name === 'string' ? params.name : '';
  return null;
}

/**
 * Inspects whether a POST request uses MCP 2026-07-28 or the legacy 2025-06-18 protocol,
 * and enforces 2026-07-28 version and header-to-body match rules.
 */
export function inspectProtocol(request, msg) {
  const method = String(msg?.method || '');
  const params = msg?.params && typeof msg.params === 'object' ? msg.params : {};
  const meta = params._meta && typeof params._meta === 'object' ? params._meta : null;
  const hasMetaVersion = Boolean(meta && Object.prototype.hasOwnProperty.call(meta, 'io.modelcontextprotocol/protocolVersion'));

  if (hasMetaVersion) {
    const requested = meta['io.modelcontextprotocol/protocolVersion'];
    if (typeof requested !== 'string' || !MCP_SUPPORTED_CURRENT_VERSIONS.includes(requested)) {
      return {
        ok: false,
        mode: MCP_CURRENT_VERSION,
        status: 400,
        code: -32022,
        message: 'Unsupported MCP protocol version',
        data: { supported: MCP_SUPPORTED_CURRENT_VERSIONS, requested },
      };
    }

    const headerVersion = request.headers.get('mcp-protocol-version');
    if (headerVersion !== requested) {
      return {
        ok: false,
        mode: MCP_CURRENT_VERSION,
        status: 400,
        code: -32020,
        message: 'MCP-Protocol-Version header must match params._meta["io.modelcontextprotocol/protocolVersion"]',
      };
    }

    const headerMethod = request.headers.get('mcp-method');
    if (headerMethod !== method) {
      return {
        ok: false,
        mode: MCP_CURRENT_VERSION,
        status: 400,
        code: -32020,
        message: 'Mcp-Method header must match JSON-RPC method',
      };
    }

    const needName = expectedMcpName(method, params);
    if (needName !== null) {
      const headerName = request.headers.get('mcp-name');
      if (!headerName || headerName !== needName) {
        return {
          ok: false,
          mode: MCP_CURRENT_VERSION,
          status: 400,
          code: -32020,
          message: 'Mcp-Name header must match target name or URI in params',
        };
      }
    }

    return { ok: true, mode: MCP_CURRENT_VERSION, version: MCP_CURRENT_VERSION };
  }

  if (method === 'server/discover') {
    const headerVersion = request.headers.get('mcp-protocol-version');
    if (headerVersion && !MCP_SUPPORTED_CURRENT_VERSIONS.includes(headerVersion)) {
      return {
        ok: false,
        mode: MCP_CURRENT_VERSION,
        status: 400,
        code: -32022,
        message: 'Unsupported MCP protocol version',
        data: { supported: MCP_SUPPORTED_CURRENT_VERSIONS, requested: headerVersion },
      };
    }
    const headerMethod = request.headers.get('mcp-method');
    if (headerMethod && headerMethod !== method) {
      return {
        ok: false,
        mode: MCP_CURRENT_VERSION,
        status: 400,
        code: -32020,
        message: 'Mcp-Method header must match JSON-RPC method',
      };
    }
    return { ok: true, mode: MCP_CURRENT_VERSION, version: MCP_CURRENT_VERSION };
  }

  return { ok: true, mode: 'legacy', version: MCP_LEGACY_VERSION };
}

export function serverDiscoverResult({ capabilities, serverInfo, instructions }) {
  return {
    resultType: 'complete',
    supportedVersions: MCP_SUPPORTED_CURRENT_VERSIONS,
    capabilities,
    _meta: { 'io.modelcontextprotocol/serverInfo': serverInfo },
    instructions,
    ...MCP_CACHE_DISCOVER,
  };
}

export function formatMcpResult(id, result, headers, proto, cache = null) {
  if (proto?.mode === MCP_CURRENT_VERSION) {
    const decorated = {
      resultType: 'complete',
      ...result,
      ...(cache ? { ttlMs: cache.ttlMs, cacheScope: cache.cacheScope } : {}),
    };
    return new Response(JSON.stringify({ jsonrpc: '2.0', id, result: decorated }), {
      headers: { ...headers, 'MCP-Protocol-Version': proto.version },
    });
  }
  return new Response(JSON.stringify({ jsonrpc: '2.0', id, result }), { headers });
}

export function formatMcpError(id, code, message, headers, proto, { status, data } = {}) {
  let httpStatus = status;
  if (httpStatus === undefined) {
    if (proto?.mode === MCP_CURRENT_VERSION) {
      if (code === -32601) httpStatus = 404;
      else if (code === -32603) httpStatus = 500;
      else httpStatus = 400;
    } else {
      httpStatus = 200;
    }
  }
  const error = data === undefined ? { code, message } : { code, message, data };
  const outHeaders = proto?.mode === MCP_CURRENT_VERSION
    ? { ...headers, 'MCP-Protocol-Version': proto.version }
    : headers;
  return new Response(JSON.stringify({ jsonrpc: '2.0', id, error }), {
    status: httpStatus,
    headers: outHeaders,
  });
}

export async function weakEtag(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const hex = [...new Uint8Array(digest).slice(0, 8)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return `"${hex}"`;
}
