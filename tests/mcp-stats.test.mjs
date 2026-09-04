import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';

class MemoryKV {
  values = new Map();
  writes = [];

  async get(key) {
    return this.values.get(key) ?? null;
  }

  async put(key, value, options) {
    this.values.set(key, String(value));
    this.writes.push({ key, options });
  }

  async list({ prefix } = {}) {
    return {
      keys: [...this.values.keys()]
        .filter((key) => !prefix || key.startsWith(prefix))
        .map((name) => ({ name })),
      list_complete: true,
      cursor: '',
    };
  }
}

async function withStats(run) {
  const server = await createServer({
    root: new URL('../', import.meta.url).pathname,
    configFile: false,
    appType: 'custom',
    logLevel: 'error',
  });
  try {
    return await run(await server.ssrLoadModule('/functions/_lib/mcp-stats.ts'));
  } finally {
    await server.close();
  }
}

test('MCP counters use the requested keys, TTL, and seven-day rollup', async () => {
  await withStats(async ({ recordMcpCall, getMcpStats }) => {
    const kv = new MemoryKV();
    const now = new Date('2026-09-04T12:00:00.000Z');

    await recordMcpCall({ VISITS: kv }, 'blocks_recent', now);
    await recordMcpCall({ VISITS: kv }, 'blocks_recent', now);
    await recordMcpCall({ VISITS: kv }, 'agents_manifest', new Date('2026-09-03T12:00:00.000Z'));

    assert.equal(await kv.get('mcp:calls:2026-09-04:blocks_recent'), '2');
    assert.equal(await kv.get('mcp:calls:2026-09-04:_total'), '2');
    assert.equal(await kv.get('mcp:calls:2026-09-03:agents_manifest'), '1');
    assert.ok(kv.writes.every(({ options }) => options.expirationTtl === 45 * 24 * 60 * 60));

    const stats = await getMcpStats({ VISITS: kv }, 7, now);
    assert.equal(stats.kvBound, true);
    assert.deepEqual(stats.totals, { agents_manifest: 1, blocks_recent: 2 });
    assert.deepEqual(stats.days.find((day) => day.date === '2026-09-04'), {
      date: '2026-09-04',
      total: 2,
      tools: { blocks_recent: 2 },
    });
  });
});
