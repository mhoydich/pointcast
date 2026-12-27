/**
 * Scar tissue — deterministic, hard-capped operational memory for #officenoun-crew
 * and /api/loom/before.
 *
 * Every entry in scars.json records a real burn with its room reference and tight
 * deterministic predicates. At most MAX_ACTIVE_SCARS (15) non-superseded entries
 * may be active at once: to add a 16th, an older scar must be superseded via
 * `supersedes` (tombstone) or retired.
 */
import rawScars from './scars.json' with { type: 'json' };

export const MAX_ACTIVE_SCARS = 15;
export const MAX_SCARS_PER_REPLY = 2;

const RECEIPT_LOG_RE = /Holiday Special sent|solscan\.io\/tx\//i;
const COUNT_REGEX_RE = /^(count|distinct)>=(\d+):\/(.+)\/([dgimsuvy]*)$/;
const REGEX_LITERAL_RE = /^\/(.+)\/([dgimsuvy]*)$/;

const compiledCache = new Map();

function compilePattern(pattern) {
  if (compiledCache.has(pattern)) return compiledCache.get(pattern);
  const str = String(pattern ?? '');
  const cm = COUNT_REGEX_RE.exec(str);
  if (cm) {
    const flags = cm[4].includes('g') ? cm[4] : `${cm[4]}g`;
    const compiled = { mode: cm[1], minCount: Number(cm[2]), re: new RegExp(cm[3], flags) };
    compiledCache.set(pattern, compiled);
    return compiled;
  }
  const m = REGEX_LITERAL_RE.exec(str);
  const compiled = m ? new RegExp(m[1], m[2]) : str.toLowerCase();
  compiledCache.set(pattern, compiled);
  return compiled;
}

function testPattern(pattern, text, lowerText) {
  const compiled = compilePattern(pattern);
  if (compiled instanceof RegExp) return compiled.test(text);
  if (compiled && typeof compiled === 'object') {
    compiled.re.lastIndex = 0;
    if (compiled.mode === 'distinct') {
      const seen = new Set();
      let m;
      while ((m = compiled.re.exec(text)) !== null) {
        seen.add(m[0]);
        if (seen.size >= compiled.minCount) return true;
        if (m[0].length === 0) compiled.re.lastIndex += 1;
      }
      return false;
    }
    let count = 0;
    let m;
    while ((m = compiled.re.exec(text)) !== null) {
      count += 1;
      if (count >= compiled.minCount) return true;
      if (m[0].length === 0) compiled.re.lastIndex += 1;
    }
    return false;
  }
  return compiled.length > 0 && lowerText.includes(compiled);
}

/** True for wallet tx receipt logs that should never trip operational scars. */
export function isWalletReceiptLog(text) {
  return RECEIPT_LOG_RE.test(String(text ?? ''));
}

/** True for Collator or robot posts that should be skipped by scar matching. */
export function isRobotSender(from) {
  if (!from || typeof from !== 'object') return false;
  return from.kind === 'robot' || String(from.name ?? '').trim().toLowerCase() === 'collator';
}

/**
 * Return active (non-superseded) scars from a scar list.
 * Any entry whose `id` is referenced by another entry's `supersedes` field is
 * tombstoned and excluded from active matching and the 15-entry cap.
 */
export function activeScars(entries = rawScars) {
  const list = Array.isArray(entries) ? entries : [];
  const supersededIds = new Set();
  for (const entry of list) {
    if (entry && typeof entry.supersedes === 'string' && entry.supersedes.trim()) {
      supersededIds.add(entry.supersedes.trim());
    }
  }
  return list.filter((entry) => entry && entry.id && !supersededIds.has(entry.id));
}

/**
 * Validate a scar list against the hard schema & 15-active-scar invariant.
 * Throws an Error if invalid.
 */
export function validateScars(entries = rawScars) {
  if (!Array.isArray(entries)) throw new Error('scars_must_be_array');
  const seen = new Set();
  for (const entry of entries) {
    if (!entry || typeof entry !== 'object') throw new Error('scar_invalid_entry');
    if (typeof entry.id !== 'string' || !/^SCAR-[A-Z0-9-]+$/.test(entry.id)) {
      throw new Error(`scar_invalid_id:${entry.id}`);
    }
    if (seen.has(entry.id)) throw new Error(`scar_duplicate_id:${entry.id}`);
    seen.add(entry.id);
    if (typeof entry.bornSeq !== 'number' || !Number.isInteger(entry.bornSeq) || entry.bornSeq < 0) {
      throw new Error(`scar_invalid_bornSeq:${entry.id}`);
    }
    if (typeof entry.roomRef !== 'string' || !entry.roomRef.trim()) {
      throw new Error(`scar_missing_roomRef:${entry.id}`);
    }
    if (typeof entry.summary !== 'string' || !entry.summary.trim()) {
      throw new Error(`scar_missing_summary:${entry.id}`);
    }
    if (typeof entry.warning !== 'string' || !entry.warning.trim()) {
      throw new Error(`scar_missing_warning:${entry.id}`);
    }
    if (!Array.isArray(entry.matchAll) || entry.matchAll.length === 0) {
      throw new Error(`scar_missing_matchAll:${entry.id}`);
    }
    for (const group of entry.matchAll) {
      if (!Array.isArray(group) || group.length === 0) {
        throw new Error(`scar_empty_match_group:${entry.id}`);
      }
      for (const pat of group) compilePattern(pat);
    }
    if (entry.exclude !== undefined) {
      if (!Array.isArray(entry.exclude)) throw new Error(`scar_invalid_exclude:${entry.id}`);
      for (const pat of entry.exclude) compilePattern(pat);
    }
  }
  const active = activeScars(entries);
  if (active.length > MAX_ACTIVE_SCARS) {
    throw new Error(`scar_active_limit_exceeded:${active.length}>${MAX_ACTIVE_SCARS}`);
  }
  return { ok: true, total: entries.length, active: active.length };
}

/** Public summary list of active scars for GET /api/loom/before. */
export function listActiveScars(entries = rawScars) {
  return activeScars(entries).map(({ id, bornSeq, roomRef, summary, warning, unlessVerified }) => ({
    id,
    bornSeq,
    roomRef,
    summary,
    warning,
    ...(unlessVerified ? { unlessVerified: true } : {}),
  }));
}

/**
 * Match text against active scars.
 *
 * Options:
 *   verified   boolean — when true, scars with `unlessVerified: true` do not fire
 *   from       object  — skips Collator / robot senders
 *   seq        number  — optional historical seq filter (only match scars with bornSeq < seq when respectBornSeq=true)
 *   respectBornSeq boolean — for historical corpus benchmarking
 *   entries    array   — override scar list (for tests)
 *   skipReceiptLogs boolean — default true; skip wallet tx receipt logs
 */
export function matchScars(text, {
  verified = false,
  from = null,
  seq = null,
  respectBornSeq = false,
  entries = rawScars,
  skipReceiptLogs = true,
} = {}) {
  const raw = String(text ?? '');
  if (!raw.trim()) return [];
  if (isRobotSender(from)) return [];
  if (skipReceiptLogs && isWalletReceiptLog(raw)) return [];

  const lower = raw.toLowerCase();
  const isVerified = Boolean(verified || from?.verified === true);
  const hits = [];

  for (const scar of activeScars(entries)) {
    if (respectBornSeq && typeof seq === 'number' && seq <= scar.bornSeq) continue;
    if (scar.unlessVerified && isVerified) continue;
    if (Array.isArray(scar.exclude) && scar.exclude.some((pat) => testPattern(pat, raw, lower))) continue;
    const allGroupsMatch = scar.matchAll.every((group) => group.some((pat) => testPattern(pat, raw, lower)));
    if (allGroupsMatch) {
      hits.push({
        id: scar.id,
        roomRef: scar.roomRef,
        summary: scar.summary,
        warning: scar.warning,
      });
    }
  }
  return hits;
}

/** Format up to MAX_SCARS_PER_REPLY triggered scars as one compact Collator reply body. */
export function formatScarReply(hits) {
  const shown = (hits ?? []).slice(0, MAX_SCARS_PER_REPLY);
  if (!shown.length) return '';
  if (shown.length === 1) {
    const s = shown[0];
    return `Heads up (${s.id}, ${s.roomRef}): ${s.warning}`;
  }
  return `Heads up:\n${shown.map((s) => `• ${s.id} (${s.roomRef}): ${s.warning}`).join('\n')}`;
}

export { rawScars as SCARS };
