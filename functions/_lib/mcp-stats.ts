const MCP_CALLS_PREFIX = 'mcp:calls:';
const MCP_CALL_TTL_SECONDS = 45 * 24 * 60 * 60;
const DEFAULT_STATS_DAYS = 7;

export interface McpStatsEnv {
  VISITS?: KVNamespace;
}

export interface McpStatsDay {
  date: string;
  total: number;
  tools: Record<string, number>;
}

export interface McpStats {
  ok: true;
  kvBound: boolean;
  generatedAt: string;
  range: {
    startDate: string;
    endDate: string;
    days: number;
  };
  totals: Record<string, number>;
  days: McpStatsDay[];
}

function dateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function dateDaysAgo(date: Date, daysAgo: number): Date {
  const value = new Date(date);
  value.setUTCDate(value.getUTCDate() - daysAgo);
  return value;
}

function counterValue(raw: string | null): number {
  const parsed = Number.parseInt(raw ?? '', 10);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
}

function toolKey(name: string): string {
  const normalized = name.trim().replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 120);
  return normalized || '_unknown';
}

async function incrementCounter(namespace: KVNamespace, key: string): Promise<void> {
  const current = counterValue(await namespace.get(key));
  await namespace.put(key, String(current + 1), { expirationTtl: MCP_CALL_TTL_SECONDS });
}

/** Record one MCP tools/call without making the caller wait for KV. */
export async function recordMcpCall(env: McpStatsEnv, name: string, date = new Date()): Promise<void> {
  if (!env.VISITS) return;

  const day = dateKey(date);
  const base = `${MCP_CALLS_PREFIX}${day}`;
  await Promise.all([
    incrementCounter(env.VISITS, `${base}:${toolKey(name)}`),
    incrementCounter(env.VISITS, `${base}:_total`),
  ]);
}

async function readDay(namespace: KVNamespace, date: string): Promise<McpStatsDay> {
  const prefix = `${MCP_CALLS_PREFIX}${date}:`;
  const { keys } = await namespace.list({ prefix, limit: 1000 });
  const toolNames = keys
    .map((key) => key.name.slice(prefix.length))
    .filter((name) => name && name !== '_total');
  const values = await Promise.all(toolNames.map((name) => namespace.get(`${prefix}${name}`)));
  const tools: Record<string, number> = {};
  toolNames.forEach((name, index) => {
    const value = counterValue(values[index]);
    if (value > 0) tools[name] = value;
  });

  const storedTotal = counterValue(await namespace.get(`${prefix}_total`));
  return {
    date,
    total: storedTotal || Object.values(tools).reduce((sum, value) => sum + value, 0),
    tools,
  };
}

export async function getMcpStats(
  env: McpStatsEnv,
  days = DEFAULT_STATS_DAYS,
  now = new Date(),
): Promise<McpStats> {
  const count = Math.max(1, Math.floor(days));
  const dates = Array.from({ length: count }, (_, index) => dateKey(dateDaysAgo(now, count - index - 1)));
  const emptyDays = dates.map((date) => ({ date, total: 0, tools: {} }));

  if (!env.VISITS) {
    return {
      ok: true,
      kvBound: false,
      generatedAt: now.toISOString(),
      range: { startDate: dates[0], endDate: dates[dates.length - 1], days: count },
      totals: {},
      days: emptyDays,
    };
  }

  const dayStats = await Promise.all(dates.map((date) => readDay(env.VISITS!, date)));
  const totals: Record<string, number> = {};
  for (const day of dayStats) {
    for (const [name, value] of Object.entries(day.tools)) {
      totals[name] = (totals[name] ?? 0) + value;
    }
  }

  return {
    ok: true,
    kvBound: true,
    generatedAt: now.toISOString(),
    range: { startDate: dates[0], endDate: dates[dates.length - 1], days: count },
    totals,
    days: dayStats,
  };
}
