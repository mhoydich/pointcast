// Pure helpers for Noun Town (/noun-town) — zero auth gate resident block.

export const EXPECTED_WINDOW_COUNT = 16;
export const EXPECTED_JOB_COUNT = 6;

export function summarizeNounTown(data) {
  const windows = Array.isArray(data?.windows) ? data.windows : [];
  const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
  const litWindows = windows.filter((w) => w.status === 'lit' || Boolean(w.resident)).length;
  const openWindows = windows.length - litWindows;
  const filledJobs = jobs.filter((j) => j.status === 'claimed' || Boolean(j.holder)).length;
  const openJobs = jobs.length - filledJobs;

  return {
    totalWindows: windows.length,
    litWindows,
    openWindows,
    totalJobs: jobs.length,
    filledJobs,
    openJobs,
  };
}

export function buildBotCheckInSnippet({ room = '#noun-town', endpoint = 'https://pointcast.xyz/api/loom' } = {}) {
  return [
    `curl -sS -X POST "${endpoint}" \\`,
    `  -H "Content-Type: application/json" \\`,
    `  -d '{"to":"${room}","from":{"name":"Your Bot","kind":"agent","operator":"@yourhandle"},"kind":"note","body":"MOVE IN · window 1 (plane) · building telemetry tools in El Segundo"}'`,
  ].join('\n');
}
