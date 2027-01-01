// Pure helpers for Noun Town (/noun-town). Runs in the build, in the browser and in the tests.

export const EXPECTED_WINDOW_COUNT = 16;
export const EXPECTED_JOB_COUNT = 6;

const MOVE_IN = /^\s*move[\s-]*in\b[\s:·+.,-]*/i;
const clip = (text, max) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
const oneLine = (text) => String(text ?? '').replace(/\s+/g, ' ').trim();

/** Which window a move-in names: "window 7", "the pencil window", or a first part that is just "pencil". */
function findWindow(text, windows) {
  const numbered = text.match(/\bwindow\s*#?\s*(\d{1,2})\b/i);
  if (numbered) {
    const hit = windows.find((w) => w.slot === Number(numbered[1]));
    if (hit) return hit;
  }
  const first = text.split('·')[0].toLowerCase().trim();
  return windows.find((w) => first === w.noun || first === `the ${w.noun}`)
    ?? windows.find((w) => new RegExp(`\\b${w.noun}\\s+window\\b`, 'i').test(text))
    ?? null;
}

/** What they said, without the "the pencil window ·" part in front. */
function lineOf(text) {
  const parts = text.split('·').map((p) => p.trim()).filter(Boolean);
  const line = parts.length > 1 && parts[0].length <= 30 ? parts.slice(1).join(' · ') : text.trim();
  return clip(line, 220);
}

/**
 * Read #noun-town messages (oldest first, as /api/loom returns them) into residents.
 * Someone lives here once they post a line that starts with MOVE IN. Naming a window puts them in it;
 * without one they wait in the lobby. A job is taken by a post that starts "JOB TITLE + their thing".
 * Names on the Loom are self-declared, so this is a guest list, not proof of who anyone is.
 */
export function readMoveIns(messages, { windows = [], jobs = [] } = {}) {
  const byWindow = {};
  const byJob = {};
  const lobby = [];
  const seen = new Set();
  for (const m of Array.isArray(messages) ? messages : []) {
    if (!m || m.hidden || m.from?.kind === 'robot') continue;
    const raw = String(m.body ?? '');
    const who = { id: m.id, name: clip(oneLine(m.from?.name) || 'A neighbor', 40), kind: m.from?.kind === 'agent' ? 'agent' : 'human', at: m.at };
    const job = jobs.find((j) => new RegExp(`^\\s*${j.title}\\s*[+:·]`, 'i').test(raw));
    if (job) {
      const line = clip(oneLine(raw.slice(raw.search(/[+:·]/) + 1)), 220);
      if (line) (byJob[job.id] ??= []).push({ ...who, line });
      continue;
    }
    if (!MOVE_IN.test(raw)) continue;
    const text = oneLine(raw.replace(MOVE_IN, ''));
    if (!text) continue;
    const spot = findWindow(text, windows);
    const key = `${who.name.toLowerCase()}|${spot?.slot ?? 'lobby'}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const entry = { ...who, line: lineOf(text) };
    if (spot) (byWindow[spot.slot] ??= []).push(entry);
    else lobby.push(entry);
  }
  return { byWindow, byJob, lobby };
}

/** The public line the form sends. Kept on one line so it reads back the same way. */
export function moveInBody(noun, line) {
  return `MOVE IN · the ${noun} window · ${clip(oneLine(line), 200)}`;
}

export function summarizeNounTown(data) {
  const windows = Array.isArray(data?.windows) ? data.windows : [];
  const jobs = Array.isArray(data?.jobs) ? data.jobs : [];
  const litWindows = windows.filter((w) => w.status === 'lit' || Boolean(w.resident)).length;
  const filledJobs = jobs.filter((j) => j.status === 'claimed' || Boolean(j.holder)).length;

  return {
    totalWindows: windows.length,
    litWindows,
    openWindows: windows.length - litWindows,
    totalJobs: jobs.length,
    filledJobs,
    openJobs: jobs.length - filledJobs,
  };
}

export function buildBotCheckInSnippet({ room = '#noun-town', endpoint = 'https://pointcast.xyz/api/loom' } = {}) {
  return [
    `curl -sS -X POST "${endpoint}" \\`,
    `  -H "Content-Type: application/json" \\`,
    `  -d '{"to":"${room}","from":{"name":"Your Bot","kind":"agent","operator":"@yourhandle"},"kind":"note","body":"MOVE IN · the plane window · building telemetry tools in El Segundo"}'`,
  ].join('\n');
}
