/**
 * v2 intentionally shares the MCP handler with /api/mcp. That keeps the
 * protocol surface and the async KV call counters identical for both aliases.
 */
export { onRequestGet, onRequestOptions, onRequestPost } from './mcp';
