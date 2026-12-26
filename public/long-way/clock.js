// New Year's Eve local clock synchronization & localized midnight greeting.
// On Dec 31: auto-starts at 23:58:32.000 local time so the gong lands at 00:00:00.000 midnight.
// If opened late (e.g. 23:59:30), joins partway through at the exact millisecond.
// Any other day (including Jan 3): starts on touching the marble.

export const RUN_DURATION = 88.0; // seconds until gong strike
export const TOTAL_DURATION = 96.0; // seconds including gong shimmer tail

const GREETINGS = {
  en: 'happy new year',
  es: 'feliz año nuevo',
  fr: 'bonne année',
  de: 'frohes neues jahr',
  it: 'buon anno',
  pt: 'feliz ano novo',
  nl: 'gelukkig nieuwjaar',
  sv: 'gott nytt år',
  no: 'godt nytt år',
  nb: 'godt nytt år',
  nn: 'godt nytt år',
  da: 'godt nytår',
  fi: 'hyvää uutta vuotta',
  pl: 'szczęśliwego nowego roku',
  cs: 'šťastný nový rok',
  sk: 'šťastný nový rok',
  hu: 'boldog új évet',
  ro: 'la mulți ani',
  el: 'καλή χρονιά',
  tr: 'mutlu yıllar',
  ru: 'с новым годом',
  uk: 'з новим роком',
  ja: 'あけましておめでとう',
  ko: '새해 복 많이 받으세요',
  zh: '新年快乐',
  'zh-tw': '新年快樂',
  'zh-hk': '新年快樂',
  vi: 'chúc mừng năm mới',
  th: 'สวัสดีปีใหม่',
  id: 'selamat tahun baru',
  ms: 'selamat tahun baru',
  tl: 'manigong bagong taon',
  hi: 'नव वर्ष की शुभकामनाएँ',
  ar: 'سنة جديدة سعيدة',
  he: 'שנה טובה',
  ga: 'athbhliain faoi mhaise',
  cy: 'blwyddyn newydd dda',
  sw: 'heri ya mwaka mpya',
};

export function getLocalizedGreeting(langs = null) {
  const list = langs || (typeof navigator !== 'undefined'
    ? (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language])
    : ['en']);
  for (const raw of list) {
    if (!raw) continue;
    const lower = String(raw).toLowerCase();
    if (GREETINGS[lower]) return GREETINGS[lower];
    const base = lower.split('-')[0];
    if (GREETINGS[base]) return GREETINGS[base];
  }
  return GREETINGS.en;
}

/**
 * Clock manager supporting both real local wall-clock time and optional
 * synthetic clock overrides (?now=2026-12-31T23:58:20 or setVirtualNow()).
 * Synthetic clocks advance smoothly at 1x real time via performance.now()
 * so tests can observe real-time countdowns and gong landing precision!
 */
export class MidnightClock {
  constructor() {
    this._virtualAnchorMs = null;
    this._perfAnchorMs = null;

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const nowParam = params.get('now');
      if (nowParam) {
        const parsed = this._parseLocalOrIso(nowParam);
        if (parsed !== null) this.setVirtualNow(parsed);
      }
    }
  }

  _parseLocalOrIso(str) {
    if (typeof str !== 'string') return null;
    const trimmed = str.trim();
    if (!trimmed) return null;
    // Support both naive local "YYYY-MM-DDTHH:MM:SS" and full ISO with offset
    const m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d+))?)?$/.exec(trimmed);
    if (m) {
      const yr = Number(m[1]), mo = Number(m[2]), dy = Number(m[3]);
      const hr = Number(m[4]), mn = Number(m[5]), sc = Number(m[6] || 0);
      const ms = m[7] ? Number(m[7].padEnd(3, '0').slice(0, 3)) : 0;
      if (mo < 1 || mo > 12 || dy < 1 || dy > 31 || hr > 23 || mn > 59 || sc > 59) return null;
      const d = new Date(yr, mo - 1, dy, hr, mn, sc, ms);
      if (d.getFullYear() !== yr || d.getMonth() !== mo - 1 || d.getDate() !== dy) return null;
      return d.getTime();
    }
    const d = new Date(trimmed);
    return Number.isNaN(d.getTime()) ? null : d.getTime();
  }

  setVirtualNow(dateOrMs) {
    let ms = null;
    if (dateOrMs instanceof Date) {
      ms = dateOrMs.getTime();
    } else if (typeof dateOrMs === 'string') {
      ms = this._parseLocalOrIso(dateOrMs);
    } else if (typeof dateOrMs === 'number') {
      ms = dateOrMs;
    }
    if (ms === null || !Number.isFinite(ms)) return false;
    this._virtualAnchorMs = ms;
    this._perfAnchorMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return true;
  }

  clearVirtualNow() {
    this._virtualAnchorMs = null;
    this._perfAnchorMs = null;
  }

  nowMs() {
    if (this._virtualAnchorMs !== null) {
      const perf = typeof performance !== 'undefined' ? performance.now() : Date.now();
      return this._virtualAnchorMs + (perf - this._perfAnchorMs);
    }
    return Date.now();
  }

  nowDate() {
    return new Date(this.nowMs());
  }

  /**
   * Inspects the visitor's local wall clock and returns the NYE live-sync state:
   * - mode: 'nye_countdown' | 'nye_live' | 'nye_afterglow' | 'manual'
   * - runTime: exact elapsed seconds into the 88s run (when mode is nye_live or nye_afterglow)
   * - secondsUntilStart: seconds until 23:58:32 on Dec 31 (when mode is nye_countdown)
   * - secondsUntilMidnight: seconds until 00:00:00 Jan 1
   * - clockLabel: formatted local HH:MM:SS
   */
  getState() {
    const nowMs = this.nowMs();
    const d = new Date(nowMs);
    const month = d.getMonth(); // 0 = Jan, 11 = Dec
    const day = d.getDate();

    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    const ss = String(d.getSeconds()).padStart(2, '0');
    const clockLabel = `${hh}:${mm}:${ss}`;

    // December 31: compute exact local midnight (Jan 1, 00:00:00.000)
    if (month === 11 && day === 31) {
      const midnightMs = new Date(d.getFullYear() + 1, 0, 1, 0, 0, 0, 0).getTime();
      const startMs = midnightMs - RUN_DURATION * 1000; // 23:58:32.000 exactly!
      const secondsUntilMidnight = (midnightMs - nowMs) / 1000;
      const secondsUntilStart = (startMs - nowMs) / 1000;

      if (nowMs >= startMs) {
        const runTime = (nowMs - startMs) / 1000;
        return {
          mode: 'nye_live',
          isNYE: true,
          runTime,
          secondsUntilStart: 0,
          secondsUntilMidnight,
          clockLabel,
          yearLabel: d.getFullYear(),
        };
      }
      return {
        mode: 'nye_countdown',
        isNYE: true,
        runTime: 0,
        secondsUntilStart,
        secondsUntilMidnight,
        clockLabel,
        yearLabel: d.getFullYear(),
      };
    }

    // January 1, first 12 seconds after midnight (00:00:00.000 - 00:00:12.000):
    // finish the gong shimmer & midnight greeting seamlessly!
    if (month === 0 && day === 1) {
      const midnightMs = new Date(d.getFullYear(), 0, 1, 0, 0, 0, 0).getTime();
      const afterMidnightSec = (nowMs - midnightMs) / 1000;
      if (afterMidnightSec >= 0 && afterMidnightSec <= 12.0) {
        return {
          mode: 'nye_afterglow',
          isNYE: true,
          runTime: RUN_DURATION + afterMidnightSec,
          secondsUntilStart: 0,
          secondsUntilMidnight: -afterMidnightSec,
          clockLabel,
          yearLabel: d.getFullYear(),
        };
      }
    }

    // Any other day (including Dec 26, Jan 1 afternoon, Jan 3, July 14...)
    return {
      mode: 'manual',
      isNYE: false,
      runTime: 0,
      secondsUntilStart: null,
      secondsUntilMidnight: null,
      clockLabel,
      yearLabel: d.getFullYear(),
    };
  }
}

export function formatCountdown(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m ${String(rem).padStart(2, '0')}s`;
  if (m > 0) return `${m}m ${String(rem).padStart(2, '0')}s`;
  return `${rem}s`;
}
