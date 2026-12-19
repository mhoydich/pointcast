/**
 * Winter Light: pure solar math for /winter-light, /winter-light.json and
 * tests/winter-light.test.mjs. No dependencies; time zones go through Intl.
 *
 * The solar model is the NOAA Solar Calculator algorithm (after Jean Meeus,
 * "Astronomical Algorithms"): sun's apparent longitude, declination and the
 * equation of time from Julian centuries since J2000. Sunrise and sunset are
 * "apparent": the moment the top edge of the sun meets a flat horizon with
 * standard refraction, which is a solar zenith of 90.833 degrees. Each event
 * is refined twice by recomputing the sun's position at the event itself.
 *
 * Longitudes are degrees east (El Segundo is -118.4165). Times are absolute
 * instants (milliseconds since the epoch); the zone is only used to decide
 * which calendar day an event belongs to and how to print it.
 */

export const ZENITH = 90.833;
const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const DAY_MS = 86400000;

export const EL_SEGUNDO = Object.freeze({
  id: 'el-segundo',
  name: 'El Segundo',
  region: 'California',
  lat: 33.9192,
  lon: -118.4165,
  tz: 'America/Los_Angeles',
});

/** Preset places. Coordinates are city centres rounded to 4 decimals. */
export const PLACES = Object.freeze([
  EL_SEGUNDO,
  Object.freeze({ id: 'honolulu', name: 'Honolulu', region: 'Hawaii', lat: 21.3069, lon: -157.8583, tz: 'Pacific/Honolulu' }),
  Object.freeze({ id: 'austin', name: 'Austin', region: 'Texas', lat: 30.2672, lon: -97.7431, tz: 'America/Chicago' }),
  Object.freeze({ id: 'new-york', name: 'New York', region: 'New York', lat: 40.7128, lon: -74.006, tz: 'America/New_York' }),
  Object.freeze({ id: 'london', name: 'London', region: 'Greenwich', lat: 51.4769, lon: -0.0005, tz: 'Europe/London' }),
  Object.freeze({ id: 'reykjavik', name: 'Reykjavík', region: 'Iceland', lat: 64.1466, lon: -21.9426, tz: 'Atlantic/Reykjavik' }),
  Object.freeze({ id: 'sydney', name: 'Sydney', region: 'New South Wales', lat: -33.8688, lon: 151.2093, tz: 'Australia/Sydney' }),
]);

export const PRECISION_NOTE =
  'Times are computed, not observed. They are typically within about a minute of what you will see, because refraction, terrain and the height you stand at all move the real horizon. Day-to-day differences in seconds are reliable, because the same model is used every day.';

export const ALGORITHM =
  'NOAA Solar Calculator (Meeus): apparent sunrise and sunset at a solar zenith of 90.833 degrees, flat horizon, standard refraction, each event refined at its own instant. Time zones via the browser Intl API.';

// ---------------------------------------------------------------- astronomy

/** Julian day for an absolute instant. */
export function julianDay(ms) {
  return ms / DAY_MS + 2440587.5;
}

function julianCentury(ms) {
  return (julianDay(ms) - 2451545) / 36525;
}

const mod360 = (x) => ((x % 360) + 360) % 360;

/** Sun position for an instant: declination (deg) and equation of time (minutes). */
export function sunPosition(ms) {
  const T = julianCentury(ms);
  const L0 = mod360(280.46646 + T * (36000.76983 + T * 0.0003032));
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C =
    Math.sin(M * RAD) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * T) +
    Math.sin(3 * M * RAD) * 0.000289;
  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const appLong = trueLong - 0.00569 - 0.00478 * Math.sin(omega * RAD);
  const meanObliq = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const obliq = meanObliq + 0.00256 * Math.cos(omega * RAD);
  const declination = Math.asin(Math.sin(obliq * RAD) * Math.sin(appLong * RAD)) * DEG;
  const y = Math.tan((obliq / 2) * RAD) ** 2;
  const eot =
    4 *
    DEG *
    (y * Math.sin(2 * L0 * RAD) -
      2 * e * Math.sin(M * RAD) +
      4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD) -
      0.5 * y * y * Math.sin(4 * L0 * RAD) -
      1.25 * e * e * Math.sin(2 * M * RAD));
  return { declination, eot };
}

/** Solar declination in degrees at an instant. */
export function declination(ms) {
  return sunPosition(ms).declination;
}

/** Equation of time in minutes at an instant (positive: a sundial runs fast). */
export function equationOfTime(ms) {
  return sunPosition(ms).eot;
}

/**
 * Hour angle (deg) of the sun at the given zenith, or a polar state.
 * Returns { ha } or { polar: 'day' | 'night' }.
 */
export function hourAngle(lat, decl, zenith = ZENITH) {
  const cosHa =
    Math.cos(zenith * RAD) / (Math.cos(lat * RAD) * Math.cos(decl * RAD)) - Math.tan(lat * RAD) * Math.tan(decl * RAD);
  if (cosHa > 1) return { polar: 'night' };
  if (cosHa < -1) return { polar: 'day' };
  return { ha: Math.acos(cosHa) * DEG };
}

// ---------------------------------------------------------------- time zones

const partsCache = new Map();
function partsFormatter(tz) {
  let f = partsCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    partsCache.set(tz, f);
  }
  return f;
}

/** True when the string is an IANA zone this runtime knows. */
export function isValidTimeZone(tz) {
  if (typeof tz !== 'string' || !tz || tz.length > 64) return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Wall-clock parts of an instant in a zone. */
export function zonedParts(ms, tz) {
  const out = {};
  for (const p of partsFormatter(tz).formatToParts(new Date(ms))) {
    if (p.type !== 'literal') out[p.type] = Number(p.value);
  }
  if (out.hour === 24) out.hour = 0;
  return {
    year: out.year,
    month: out.month,
    day: out.day,
    hour: out.hour,
    minute: out.minute,
    second: out.second,
    date: `${out.year}-${String(out.month).padStart(2, '0')}-${String(out.day).padStart(2, '0')}`,
    secondsOfDay: out.hour * 3600 + out.minute * 60 + out.second + (((ms % 1000) + 1000) % 1000) / 1000,
  };
}

/** Zone offset from UTC in minutes at an instant (Los Angeles in December: -480). */
export function zoneOffsetMinutes(ms, tz) {
  const p = zonedParts(Math.floor(ms / 1000) * 1000, tz);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return Math.round((asUtc - Math.floor(ms / 1000) * 1000) / 60000);
}

/** The zone's calendar date (YYYY-MM-DD) for an instant. */
export function localDate(ms, tz) {
  return zonedParts(ms, tz).date;
}

/** Add n days to an ISO date string. */
export function addDays(iso, n) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/** Whole days from ISO date a to ISO date b. */
export function daysBetween(a, b) {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / DAY_MS);
}

// ---------------------------------------------------------------- one day

/**
 * Sun events for one local calendar date at a place.
 * Event minutes are counted from 00:00 UTC of that calendar date, shifted by
 * whole days when the zone sits on the far side of the date line from its
 * longitude (Kiritimati is UTC+14 at 157° W), so every event lands inside the
 * zone's own calendar day.
 */
export function sunDay(place, isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const base = Date.UTC(y, m - 1, d);
  const { lat, lon } = place;
  // Local solar noon is ~720 - 4*lon + offset minutes after local midnight; wrap that into the day.
  const offset = place.tz ? zoneOffsetMinutes(base + 43200000, place.tz) : 0;
  const centre = 720 - 4 * lon - 1440 * Math.round((offset - 4 * lon) / 1440);

  const noonFor = (guessMin) => {
    const { eot } = sunPosition(base + guessMin * 60000);
    return centre - eot;
  };
  let noon = noonFor(centre);
  noon = noonFor(noon);
  const atNoon = sunPosition(base + noon * 60000);

  const event = (sign) => {
    let t = noon;
    for (let i = 0; i < 3; i++) {
      const pos = sunPosition(base + t * 60000);
      const h = hourAngle(lat, pos.declination);
      if (h.polar) return h;
      t = centre - pos.eot + sign * 4 * h.ha;
    }
    return { min: t };
  };

  const rise = event(-1);
  const set = event(1);
  const noonMs = base + noon * 60000;
  const day = {
    date: isoDate,
    state: 'normal',
    declination: atNoon.declination,
    eot: atNoon.eot,
    noonMs,
    sunriseMs: null,
    sunsetMs: null,
    daylightSeconds: 0,
  };
  if (rise.polar || set.polar) {
    // On a transition day one event can exist without the other; the noon state decides.
    const h = hourAngle(lat, atNoon.declination);
    day.state = h.polar === 'day' ? 'polar-day' : h.polar === 'night' ? 'polar-night' : rise.polar === 'day' || set.polar === 'day' ? 'polar-day' : 'polar-night';
    day.daylightSeconds = day.state === 'polar-day' ? 86400 : 0;
    return day;
  }
  day.sunriseMs = base + rise.min * 60000;
  day.sunsetMs = base + set.min * 60000;
  day.daylightSeconds = (set.min - rise.min) * 60;
  return day;
}

/**
 * The zone's standard offset in minutes for a year: the smaller of its
 * January and July offsets, because daylight saving always moves clocks ahead.
 */
export function standardOffsetMinutes(tz, year) {
  return Math.min(zoneOffsetMinutes(Date.UTC(year, 0, 1, 12), tz), zoneOffsetMinutes(Date.UTC(year, 6, 1, 12), tz));
}

/**
 * Add clock readings to a day. `*Clock` is the wall clock (seconds after local
 * midnight, daylight saving included) for display; `*Std` is the same instant
 * on standard time, which the finders compare so a daylight-saving jump never
 * masquerades as the earliest sunset or the latest sunrise.
 */
export function withClock(day, tz) {
  const year = Number(day.date.slice(0, 4));
  const std = standardOffsetMinutes(tz, year) * 60;
  const clock = (ms) => (ms == null ? null : zonedParts(ms, tz).secondsOfDay);
  const base = Date.UTC(year, Number(day.date.slice(5, 7)) - 1, Number(day.date.slice(8, 10))) / 1000;
  const stdClock = (ms) => (ms == null ? null : ms / 1000 + std - base);
  return {
    ...day,
    noonClock: clock(day.noonMs),
    sunriseClock: clock(day.sunriseMs),
    sunsetClock: clock(day.sunsetMs),
    noonStd: stdClock(day.noonMs),
    sunriseStd: stdClock(day.sunriseMs),
    sunsetStd: stdClock(day.sunsetMs),
  };
}

/** A table of days from start (inclusive) for n days, with local clock readings. */
export function dayTable(place, startIso, n) {
  const rows = [];
  for (let i = 0; i < n; i++) rows.push(withClock(sunDay(place, addDays(startIso, i)), place.tz));
  return rows;
}

/** Every day of a calendar year. */
export function yearTable(place, year) {
  const start = `${year}-01-01`;
  return dayTable(place, start, daysBetween(start, `${year + 1}-01-01`));
}

// ---------------------------------------------------------------- finders

function pick(rows, key, better) {
  let best = null;
  for (const r of rows) {
    if (r[key] == null || r.state !== 'normal') continue;
    if (!best || better(r[key], best[key])) best = r;
  }
  return best;
}

/** Day with the earliest sunset on standard time (null if none). */
export const findEarliestSunset = (rows) => pick(rows, 'sunsetStd', (a, b) => a < b);
/** Day with the latest sunrise (standard time). */
export const findLatestSunrise = (rows) => pick(rows, 'sunriseStd', (a, b) => a > b);
/** Day with the earliest sunrise (standard time). */
export const findEarliestSunrise = (rows) => pick(rows, 'sunriseStd', (a, b) => a < b);
/** Day with the latest sunset (standard time). */
export const findLatestSunset = (rows) => pick(rows, 'sunsetStd', (a, b) => a > b);
/** Day with the least daylight (normal days only). */
export const findShortestDay = (rows) => pick(rows, 'daylightSeconds', (a, b) => a < b);
/** Day with the most daylight (normal days only). */
export const findLongestDay = (rows) => pick(rows, 'daylightSeconds', (a, b) => a > b);

/**
 * The solstice season for a place: which three dates matter around a given
 * solstice. Around both solstices solar noon drifts later each day, so the
 * "first" date (an earliest) always comes before the solstice and the "last"
 * (a latest) after it.
 *
 *   dark season (winter):  earliest sunset -> shortest day -> latest sunrise
 *   light season (summer): earliest sunrise -> longest day -> latest sunset
 *
 * `solstice` is 'december' or 'june'; `year` is the year of that solstice.
 * The window is 60 days either side of the solstice (Dec 21 / Jun 21).
 */
export function season(place, year, solstice = 'december') {
  const centre = solstice === 'june' ? `${year}-06-21` : `${year}-12-21`;
  const start = addDays(centre, -60);
  const rows = dayTable(place, start, 121);
  const north = place.lat >= 0;
  const dark = solstice === 'december' ? north : !north;
  const first = dark ? findEarliestSunset(rows) : findEarliestSunrise(rows);
  let middle = dark ? findShortestDay(rows) : findLongestDay(rows);
  const last = dark ? findLatestSunrise(rows) : findLatestSunset(rows);
  // Within a few tenths of a degree of the equator the length of the day is set by refraction,
  // not the solstice, and its extreme wanders out of order. Mark the solstice itself instead.
  const flat = Boolean(first && middle && last) && !(first.date < middle.date && middle.date < last.date && middle !== rows[0] && middle !== rows[rows.length - 1]);
  if (flat) middle = rows[60];
  // With polar day or night in the window the extremes sit at its edges and mean nothing.
  const polar = rows.some((r) => r.state !== 'normal');
  if (polar) return { solstice, year, kind: dark ? 'winter' : 'summer', window: { start, end: rows[rows.length - 1].date }, polar, first: null, middle: null, last: null, rows };
  return {
    solstice,
    year,
    kind: dark ? 'winter' : 'summer',
    window: { start, end: rows[rows.length - 1].date },
    polar,
    first: first && { key: dark ? 'earliest-sunset' : 'earliest-sunrise', label: dark ? 'Earliest sunset' : 'Earliest sunrise', date: first.date, ms: dark ? first.sunsetMs : first.sunriseMs, clock: dark ? first.sunsetClock : first.sunriseClock, row: first },
    flat,
    middle: middle && { key: flat ? 'solstice' : dark ? 'shortest-day' : 'longest-day', label: flat ? 'Solstice' : dark ? 'Shortest day' : 'Longest day', date: middle.date, daylightSeconds: middle.daylightSeconds, row: middle },
    last: last && { key: dark ? 'latest-sunrise' : 'latest-sunset', label: dark ? 'Latest sunrise' : 'Latest sunset', date: last.date, ms: dark ? last.sunriseMs : last.sunsetMs, clock: dark ? last.sunriseClock : last.sunsetClock, row: last },
    rows,
  };
}

/** Which solstice season a local date belongs to: Sep 1 to Mar 15 is December's. */
export function seasonFor(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (m >= 9) return { solstice: 'december', year: y };
  if (m < 3 || (m === 3 && d <= 15)) return { solstice: 'december', year: y - 1 };
  return { solstice: 'june', year: y };
}

// ---------------------------------------------------------------- words

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** "Dec 4" */
export function shortDate(iso) {
  const [, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

/** "Thu Dec 4, 2026" */
export function longDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} ${MONTHS[m - 1]} ${d}, ${y}`;
}

/** Seconds after local midnight as "4:44:24 PM" (or "4:44 PM" without seconds). */
export function clockText(secs, withSeconds = true) {
  if (secs == null) return '—';
  const s = Math.round(secs) % 86400;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  const mer = h < 12 ? 'AM' : 'PM';
  return withSeconds
    ? `${h12}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')} ${mer}`
    : `${h12}:${String(m).padStart(2, '0')} ${mer}`;
}

/** 35640 -> "9 h 54 min" ; with tenths -> "9 h 53.7 min" */
export function durationText(seconds, tenths = false) {
  // Round the total first so 9 h 59.6 min reads "10 h 0 min", never "9 h 60 min".
  const steps = tenths ? 600 : 60;
  const t = Math.round((seconds / 3600) * steps);
  const h = Math.floor(t / steps);
  const m = (t % steps) / (tenths ? 10 : 1);
  return tenths ? `${h} h ${m.toFixed(1)} min` : `${h} h ${m} min`;
}

/** 95 -> "1 min 35 s"; 8 -> "8 s" */
export function secondsText(seconds) {
  const s = Math.round(Math.abs(seconds));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  return `${m} min ${s % 60} s`;
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/**
 * Where today sits among the three dates, as one plain sentence.
 * `today` is a row from dayTable; `s` is a season().
 */
export function whereWeAre(s, today) {
  if (!s.first || !s.middle || !s.last || today.state !== 'normal') {
    if (today.state === 'polar-night') return 'The sun does not rise here today. It is polar night.';
    if (today.state === 'polar-day') return 'The sun does not set here today. It is the midnight sun.';
    const rows = s.rows || [];
    if (rows.some((r) => r.state === 'polar-night')) return 'Part of this winter has no sunrise at all here, so the three dates do not exist this season.';
    if (rows.some((r) => r.state === 'polar-day')) return 'Part of this summer the sun never sets here, so the three dates do not exist this season.';
    return 'The three dates do not exist here this season.';
  }
  const t = today.date;
  const f = s.first.row;
  const l = s.last.row;
  const winter = s.kind === 'winter';
  const firstName = winter ? 'earliest sunset' : 'earliest sunrise';
  const lastName = winter ? 'latest sunrise' : 'latest sunset';
  const midName = s.flat ? 'solstice' : winter ? 'shortest day' : 'longest day';
  if (t < f.date) {
    const n = daysBetween(t, f.date);
    return `The ${firstName} is ${plural(n, 'day')} away, on ${shortDate(f.date)}. The ${midName} comes after it, on ${shortDate(s.middle.date)}, and the ${lastName} later still, on ${shortDate(l.date)}.`;
  }
  if (t <= s.middle.date) {
    if (winter) {
      const pm = today.sunsetStd - f.sunsetStd;
      const am = today.sunriseStd - f.sunriseStd;
      if (t === f.date) return `Today is the earliest sunset of the winter. From tomorrow the afternoons get longer, even though the ${midName} is still ${shortDate(s.middle.date)}.`;
      return `The earliest sunset was ${shortDate(f.date)}. Since then the afternoon has gained ${secondsText(pm)}, while the morning has lost ${secondsText(am)}.`;
    }
    const am = f.sunriseStd - today.sunriseStd;
    const pm = today.sunsetStd - f.sunsetStd;
    if (t === f.date) return `Today is the earliest sunrise of the summer. From tomorrow the mornings start later, even though the ${midName} is still ${shortDate(s.middle.date)}.`;
    return `The earliest sunrise was ${shortDate(f.date)}. Since then the morning has given back ${secondsText(-am)}, while the evening has gained ${secondsText(pm)}.`;
  }
  if (t === l.date) {
    return winter
      ? 'Today is the latest sunrise of the winter. From tomorrow both ends of the day grow.'
      : 'Today is the latest sunset of the summer. From tomorrow both ends of the day shrink.';
  }
  if (t < l.date) {
    const n = daysBetween(t, l.date);
    if (s.flat) return `The solstice was ${shortDate(s.middle.date)}. The ${lastName} is still ${plural(n, 'day')} away, on ${shortDate(l.date)}.`;
    if (winter) return `The shortest day was ${shortDate(s.middle.date)}. The days are getting longer, but only at the evening end: sunrise keeps getting later for ${plural(n, 'more day')}, until ${shortDate(l.date)}.`;
    return `The longest day was ${shortDate(s.middle.date)}. The days are getting shorter, but only at the morning end: sunset keeps getting later for ${plural(n, 'more day')}, until ${shortDate(l.date)}.`;
  }
  return winter
    ? `All three have passed: the earliest sunset on ${shortDate(f.date)}, the ${midName} on ${shortDate(s.middle.date)}, the latest sunrise on ${shortDate(l.date)}. Both ends of the day are growing now.`
    : `All three have passed: the earliest sunrise on ${shortDate(f.date)}, the ${midName} on ${shortDate(s.middle.date)}, the latest sunset on ${shortDate(l.date)}. Both ends of the day are shrinking now.`;
}

/** One line for each card: why this date falls where it does. */
export function whyLine(key) {
  return {
    'earliest-sunset': 'Afternoons stop shrinking first: solar noon is drifting later each day, which props up the evening while the day still shortens.',
    'shortest-day': 'The solstice: the sun takes its lowest, shortest path across the sky, so this day has the least light from end to end.',
    'latest-sunrise': 'Mornings keep darkening past the solstice: the same noon drift pushes sunrise later until the lengthening day finally outpaces it.',
    'earliest-sunrise': 'Mornings stop growing first: solar noon is drifting later each day, which pulls sunrise later before the longest day arrives.',
    'longest-day': 'The solstice: the sun takes its highest, longest path across the sky, so this day has the most light from end to end.',
    'latest-sunset': 'Evenings keep stretching past the solstice: the same noon drift pushes sunset later until the shortening day finally wins.',
    solstice: 'Near the equator the length of the day barely changes all year, so the solstice itself is marked here instead of a shortest or longest day.',
  }[key];
}

// ---------------------------------------------------------------- params

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const round2 = (x) => Math.round(x * 100) / 100 + 0;

/** The preset a (rounded) place stands for, if any, so shared preset links keep their names. */
export function matchPreset(p) {
  if (!p) return null;
  return PLACES.find((x) => Math.abs(x.lat - p.lat) < 0.006 && Math.abs(x.lon - p.lon) < 0.006 && (!p.tz || x.tz === p.tz)) || null;
}

/**
 * Does a zone plausibly belong to a longitude? Compares the zone's standard
 * offset with lon/15 hours, modulo a day (so Kiritimati, UTC+14 at 157° W,
 * passes), allowing 3 hours for real-world zone drift (western China).
 */
export function zoneFitsLongitude(tz, lon, year = new Date().getUTCFullYear()) {
  const diff = standardOffsetMinutes(tz, year) / 60 - lon / 15;
  return Math.abs(diff - 24 * Math.round(diff / 24)) <= 3;
}

/** A fixed zone for a longitude, e.g. -118.42 -> "Etc/GMT+8" (Etc signs are inverted). */
export function zoneForLongitude(lon) {
  const n = Math.max(-12, Math.min(12, Math.round(lon / 15)));
  return n === 0 ? 'Etc/GMT' : `Etc/GMT${n > 0 ? '-' : '+'}${Math.abs(n)}`;
}

/**
 * Validate share-link params. Returns a place, or null to keep the default.
 * lat is clamped to [-89.99, 89.99], lon wrapped to [-180, 180], both rounded
 * to 2 decimals; tz must be a known IANA zone that fits the longitude (else a
 * longitude zone is used and `tzNote` says so); place is trimmed plain text.
 */
export function placeFromParams(params, fallbackTz = 'UTC') {
  const get = (k) => (typeof params?.get === 'function' ? params.get(k) : params?.[k]);
  const preset = PLACES.find((p) => p.id === String(get('at') || ''));
  if (preset) return preset;
  const lat = Number.parseFloat(get('lat'));
  const lon = Number.parseFloat(get('lon'));
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  const tzIn = get('tz');
  let tz = isValidTimeZone(tzIn) ? tzIn : isValidTimeZone(fallbackTz) ? fallbackTz : 'UTC';
  const name = String(get('place') || '')
    .replace(/[^\p{L}\p{N} .,'·()-]/gu, '')
    .trim()
    .slice(0, 40);
  let w = ((lon + 180) % 360 + 360) % 360 - 180;
  if (w === -180 && lon > 0) w = 180;
  let tzNote = '';
  if (!zoneFitsLongitude(tz, w)) {
    tzNote = `${tz} does not fit this longitude, so clock times use ${zoneForLongitude(w)}`;
    tz = zoneForLongitude(w);
  }
  return {
    id: 'custom',
    name: name || `${round2(clamp(lat, -89.99, 89.99)).toFixed(2)}, ${round2(w).toFixed(2)}`,
    region: '',
    lat: round2(clamp(lat, -89.99, 89.99)),
    lon: round2(w),
    tz,
    ...(tzNote ? { tzNote } : {}),
  };
}

/** Query string (?lat=&lon=&tz=&place=) that reproduces a view; El Segundo, the default, needs none. */
export function shareQuery(place) {
  if (place.id === EL_SEGUNDO.id) return '';
  const fixed = (v) => (round2(v) + 0).toFixed(2);
  const q = new URLSearchParams({ lat: fixed(place.lat), lon: fixed(place.lon), tz: place.tz });
  if (place.name) q.set('place', place.name);
  return `?${q.toString()}`;
}

// ---------------------------------------------------------------- summary

/**
 * Everything the page and the JSON need for a place on a given instant:
 * today, the season and its three dates, and this week's noon drift.
 */
export function snapshot(place, nowMs) {
  const todayIso = localDate(nowMs, place.tz);
  const which = seasonFor(todayIso);
  const s = season(place, which.year, which.solstice);
  const week = dayTable(place, addDays(todayIso, -3), 7);
  const today = week[3];
  return { place, todayIso, today, season: s, week, sentence: whereWeAre(s, today) };
}

/** A sentence someone can paste. */
export function shareSentence(snap) {
  const s = snap.season;
  if (!s.first || !s.middle || !s.last) return `Winter Light for ${snap.place.name}: the sun keeps unusual hours here this season.`;
  return `${snap.place.name}: ${s.first.label.toLowerCase()} ${shortDate(s.first.date)}, ${s.middle.label.toLowerCase()} ${shortDate(s.middle.date)}, ${s.last.label.toLowerCase()} ${shortDate(s.last.date)}. Three dates, not one.`;
}

// ---------------------------------------------------------------- drawing

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** "UTC−8" for an offset in minutes. */
export function offsetLabel(min) {
  const sign = min < 0 ? '−' : '+';
  const a = Math.abs(min);
  return `UTC${sign}${Math.floor(a / 60)}${a % 60 ? `:${String(a % 60).padStart(2, '0')}` : ''}`;
}

const COLORS = { first: '#ff5a1f', middle: '#7b2cff', last: '#00a6a6', today: '#12110e' };

/**
 * The year ribbon: daylight as a band between sunrise and sunset for twelve
 * months centered on the season's solstice, on standard time so daylight
 * saving does not break the curves. Returns SVG markup (a string).
 */
export function yearRibbonSvg(place, s, todayIso) {
  const start = s.solstice === 'june' ? `${s.year}-01-01` : `${s.year}-07-01`;
  const rows = dayTable(place, start, 365);
  const W = 720, H = 352, L = 46, R = 12, T = 74, B = 52;
  const pw = W - L - R, ph = H - T - B;
  const x = (i) => L + (i / 364) * pw;
  const y = (sec) => T + (Math.min(Math.max(sec, 0), 86400) / 86400) * ph;
  // Band as vertical slivers keeps polar days and nights honest without path gymnastics.
  let band = '';
  rows.forEach((r, i) => {
    const w = (pw / 364 + 0.6).toFixed(2);
    if (r.state === 'polar-day') band += `<rect x="${x(i).toFixed(1)}" y="${T}" width="${w}" height="${ph}" fill="url(#wl-day)"/>`;
    else if (r.state === 'normal') {
      const a = y(r.sunriseStd), b = y(r.sunsetStd);
      band += `<rect x="${x(i).toFixed(1)}" y="${a.toFixed(1)}" width="${w}" height="${Math.max(0, b - a).toFixed(1)}" fill="url(#wl-day)"/>`;
    }
  });
  const line = (key) => {
    let d = '', pen = false;
    rows.forEach((r, i) => {
      if (r.state !== 'normal') { pen = false; return; }
      d += `${pen ? 'L' : 'M'}${x(i).toFixed(1)} ${y(r[key]).toFixed(1)}`;
      pen = true;
    });
    return d;
  };
  let grid = '';
  for (const h of [0, 6, 12, 18, 24]) {
    const yy = y(h * 3600).toFixed(1);
    grid += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" class="wl-grid"/><text x="${L - 6}" y="${(+yy + 4).toFixed(1)}" text-anchor="end" class="wl-axis">${h === 24 ? '24h' : `${String(h).padStart(2, '0')}h`}</text>`;
  }
  rows.forEach((r, i) => {
    if (r.date.endsWith('-01')) {
      const xx = x(i).toFixed(1);
      grid += `<line x1="${xx}" x2="${xx}" y1="${T}" y2="${T + ph}" class="wl-grid"/><text x="${(+xx + 3).toFixed(1)}" y="${T + ph + 20}" class="wl-axis">${shortDate(r.date).slice(0, 3).toUpperCase()}</text>`;
    }
  });
  const mark = (iso, color, label, row) => {
    const i = daysBetween(start, iso);
    if (i < 0 || i > 364) return '';
    const xx = x(i).toFixed(1);
    if (label === 'TODAY') {
      return `<line x1="${xx}" x2="${xx}" y1="${T}" y2="${T + ph}" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 3"/><text x="${xx}" y="${T + ph - 8}" text-anchor="middle" class="wl-mark wl-today-label">TODAY</text>`;
    }
    const anchor = i < 30 ? 'start' : i > 334 ? 'end' : 'middle';
    return `<line x1="${xx}" x2="${xx}" y1="${T - 4 - row * 22}" y2="${T + ph}" stroke="${color}" stroke-width="2"/><text x="${xx}" y="${T - 8 - row * 22}" text-anchor="${anchor}" class="wl-mark" fill="${color}">${esc(label)}</text>`;
  };
  const marks = [
    s.first && mark(s.first.date, COLORS.first, shortDate(s.first.date).toUpperCase(), 0),
    s.middle && mark(s.middle.date, COLORS.middle, shortDate(s.middle.date).toUpperCase(), 1),
    s.last && mark(s.last.date, COLORS.last, shortDate(s.last.date).toUpperCase(), 2),
    mark(todayIso, COLORS.today, 'TODAY', 0),
  ].join('');
  const std = offsetLabel(standardOffsetMinutes(place.tz, Number(start.slice(0, 4))));
  const desc = `Daylight in ${place.name} for twelve months from ${shortDate(start)} ${start.slice(0, 4)}, as a band between sunrise and sunset on standard time (${std}). ${s.first ? `${s.first.label} ${shortDate(s.first.date)}, ${s.middle.label.toLowerCase()} ${shortDate(s.middle.date)}, ${s.last.label.toLowerCase()} ${shortDate(s.last.date)} are marked, and today.` : 'This place has polar day or night this season.'}`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="wl-yr-t wl-yr-d" class="wl-svg" preserveAspectRatio="xMidYMid meet"><title id="wl-yr-t">The year of daylight in ${esc(place.name)}</title><desc id="wl-yr-d">${esc(desc)}</desc><defs><linearGradient id="wl-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient></defs><rect x="${L}" y="${T}" width="${pw}" height="${ph}" class="wl-night"/>${band}${grid}<path d="${line('sunriseStd')}" class="wl-rise"/><path d="${line('sunsetStd')}" class="wl-set"/>${marks}<text x="${W - R}" y="${H - 6}" text-anchor="end" class="wl-axis">STANDARD TIME ${esc(std)} · MIDNIGHT TOP AND BOTTOM</text></svg>`;
}

/**
 * The close-up: three strips for the season window, each scaled to its own
 * range and drawn so that more light is higher. The lowest (winter) or
 * highest (summer) point of each strip falls on a different date.
 */
export function closeUpSvg(place, s, todayIso) {
  const rows = s.rows;
  const n = rows.length;
  const W = 720, H = 400, L = 12, R = 12, T = 24, gap = 40, sh = (H - T - 56 - gap * 2) / 3;
  const pw = W - L - R;
  const x = (i) => L + (i / (n - 1)) * pw;
  const winter = s.kind === 'winter';
  const strips = winter
    ? [
        { key: 'first', name: 'SUNSET', note: 'later is higher', val: (r) => r.sunsetStd, fmt: (r) => clockText(r.sunsetClock, false) },
        { key: 'middle', name: 'DAYLIGHT', note: 'longer is higher', val: (r) => r.daylightSeconds, fmt: (r) => durationText(r.daylightSeconds) },
        { key: 'last', name: 'SUNRISE', note: 'earlier is higher', val: (r) => -r.sunriseStd, fmt: (r) => clockText(r.sunriseClock, false) },
      ]
    : [
        { key: 'first', name: 'SUNRISE', note: 'earlier is higher', val: (r) => -r.sunriseStd, fmt: (r) => clockText(r.sunriseClock, false) },
        { key: 'middle', name: 'DAYLIGHT', note: 'longer is higher', val: (r) => r.daylightSeconds, fmt: (r) => durationText(r.daylightSeconds) },
        { key: 'last', name: 'SUNSET', note: 'later is higher', val: (r) => r.sunsetStd, fmt: (r) => clockText(r.sunsetClock, false) },
      ];
  let out = '';
  strips.forEach((st, k) => {
    const top = T + k * (sh + gap) + 8;
    const vals = rows.map((r) => (r.state === 'normal' ? st.val(r) : null));
    const ok = vals.filter((v) => v != null);
    out += `<text x="${L}" y="${top - 6}" class="wl-strip-name" fill="${COLORS[st.key]}">${st.name} <tspan class="wl-axis">· ${st.note}</tspan></text>`;
    out += `<rect x="${L}" y="${top}" width="${pw}" height="${sh.toFixed(1)}" class="wl-strip"/>`;
    if (!ok.length) return;
    const lo = Math.min(...ok), hi = Math.max(...ok), span = hi - lo || 1;
    const y = (v) => top + sh - 4 - ((v - lo) / span) * (sh - 8);
    let d = '', pen = false;
    vals.forEach((v, i) => {
      if (v == null) { pen = false; return; }
      d += `${pen ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`;
      pen = true;
    });
    out += `<path d="${d}" fill="none" stroke="${COLORS[st.key]}" stroke-width="3" stroke-linejoin="round"/>`;
    const ev = s[st.key];
    if (ev) {
      const i = rows.findIndex((r) => r.date === ev.date);
      if (i >= 0) {
        const xx = x(i).toFixed(1), yy = y(vals[i]).toFixed(1);
        const anchor = i < n * 0.15 ? 'start' : i > n * 0.85 ? 'end' : 'middle';
        out += `<rect x="${(+xx - 5).toFixed(1)}" y="${(+yy - 5).toFixed(1)}" width="10" height="10" fill="${COLORS[st.key]}" stroke="#12110e" stroke-width="1.5"/>`;
        out += `<text x="${xx}" y="${winter ? (+yy - 10).toFixed(1) : (+yy + 20).toFixed(1)}" text-anchor="${anchor}" class="wl-mark" fill="${COLORS[st.key]}">${esc(`${shortDate(ev.date).toUpperCase()} · ${st.fmt(ev.row)}`)}</text>`;
      }
    }
  });
  // Shared verticals: the three dates and today.
  const vline = (iso, color, dash) => {
    const i = rows.findIndex((r) => r.date === iso);
    if (i < 0) return '';
    const xx = x(i).toFixed(1);
    return `<line x1="${xx}" x2="${xx}" y1="${T + 8}" y2="${H - 44}" stroke="${color}" stroke-width="1.5" stroke-opacity=".55"${dash ? ' stroke-dasharray="4 3"' : ''}/>`;
  };
  const verts = ['first', 'middle', 'last'].map((k) => (s[k] ? vline(s[k].date, COLORS[k], false) : '')).join('') + vline(todayIso, COLORS.today, true);
  let ticks = '';
  rows.forEach((r, i) => {
    if (r.date.endsWith('-01')) ticks += `<text x="${x(i).toFixed(1)}" y="${H - 26}" text-anchor="middle" class="wl-axis">${shortDate(r.date).slice(0, 3).toUpperCase()} 1</text>`;
  });
  const ti = rows.findIndex((r) => r.date === todayIso);
  if (ti >= 0) ticks += `<text x="${x(ti).toFixed(1)}" y="${H - 4}" text-anchor="${ti < n * 0.1 ? 'start' : ti > n * 0.9 ? 'end' : 'middle'}" class="wl-mark" fill="${COLORS.today}">TODAY</text>`;
  const desc = s.first
    ? `Three lines for ${place.name} from ${shortDate(s.window.start)} to ${shortDate(s.window.end)}, each scaled to its own range so that more light is higher. ${s.first.label} reaches its extreme on ${shortDate(s.first.date)}, the ${s.middle.label.toLowerCase()} on ${shortDate(s.middle.date)}, the ${s.last.label.toLowerCase()} on ${shortDate(s.last.date)}.`
    : `Three lines for ${place.name}; part of this season has polar day or night.`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="wl-cu-t wl-cu-d" class="wl-svg" preserveAspectRatio="xMidYMid meet"><title id="wl-cu-t">Three dates, three different lows</title><desc id="wl-cu-d">${esc(desc)}</desc>${verts}${out}${ticks}</svg>`;
}

/**
 * The "Why" paragraphs, built for the place, season and week on screen so
 * they stay true for Sydney, for June and for the weeks between solstices.
 * The equation of time is sun time against mean solar time for the
 * longitude; the gap to the clock adds the zone offset (and summer time).
 */
export function whyCopy(snap, drift) {
  const { place, today, season: s } = snap;
  const month = s.solstice === 'june' ? 'June' : 'December';
  const intro =
    s.solstice === 'june'
      ? "Clocks pretend the sun crosses the sky at a steady pace. It doesn't. Earth's orbit is an ellipse, and we are farthest from the sun in early July, so in June Earth moves slowest along it, which on its own would shorten the solar day. The tilt of Earth's axis adds a bigger nudge near the solstices, so each June solar day still runs about 13 seconds longer than 24 hours."
      : "Clocks pretend the sun crosses the sky at a steady pace. It doesn't. Earth's orbit is an ellipse, and we are closest to the sun in early January, so in December Earth moves fastest along it. The tilt of Earth's axis adds a second nudge that is strongest near the solstices. Together they make each December solar day about half a minute longer than 24 hours.";
  const driftLead =
    drift >= 0
      ? `So solar noon, the moment the sun is highest, slides later on the clock each day around the ${month} solstice. This week it is moving`
      : 'Around both solstices solar noon, the moment the sun is highest, slides later on the clock each day. This week is between those stretches: noon is moving';
  const offset = s.flat
    ? 'Near the equator the day stays close to twelve hours all year, so sunrise and sunset mostly just follow solar noon as it slides back and forth.'
    : s.kind === 'summer'
      ? 'The day is centered on solar noon. Near the solstice the day gains or loses only a few seconds at each end, less than noon is sliding. So the earliest sunrise comes before the longest day, and the latest sunset after it.'
      : 'The day is centered on solar noon. Near the solstice the day loses or gains only a few seconds at each end, less than noon is sliding. So the earliest sunset comes before the shortest day, and the latest sunrise after it.';
  const eot = Math.abs(today.eot).toFixed(1);
  const gapMin = Math.round((43200 - today.noonClock) / 60);
  const dst = Math.abs(today.noonClock - today.noonStd) > 60;
  const clockGap = gapMin === 0 ? 'right at 12:00' : `${Math.abs(gapMin)} minute${Math.abs(gapMin) === 1 ? '' : 's'} ${gapMin > 0 ? 'before' : 'after'} 12:00`;
  const noon = `Today the sun runs ${eot} minutes ${today.eot >= 0 ? 'ahead of' : 'behind'} mean solar time for this longitude; that gap is the equation of time. Add where ${place.name} sits in its time zone${dst ? ', plus summer time,' : ','} and solar noon comes at ${clockText(today.noonClock)} on the clock, ${clockGap}.`;
  return { whyIntro: intro, whyDriftLead: driftLead, whyOffset: offset, whyNoon: noon };
}

/**
 * Everything the page shows, as strings: used by the server render (first
 * paint for El Segundo) and by the browser for any place.
 */
export function viewModel(snap) {
  const { place, today, season: s, week } = snap;
  const yesterday = week[2];
  const daylightDelta = today.state === 'normal' && yesterday.state === 'normal' ? today.daylightSeconds - yesterday.daylightSeconds : null;
  const noonDrift = week.slice(1).map((r, i) => (r.noonStd != null && week[i].noonStd != null ? r.noonStd - week[i].noonStd : null));
  const avgDrift = noonDrift.filter((v) => v != null);
  const drift = avgDrift.length ? avgDrift.reduce((a, b) => a + b, 0) / avgDrift.length : 0;
  const cards = ['first', 'middle', 'last'].map((k) => {
    const ev = s[k];
    if (!ev) return { key: k, label: '—', date: 'Not this season', time: '—', why: 'The sun circles without rising or setting for part of this season here, so this date does not exist.' };
    return {
      key: ev.key,
      label: ev.label,
      date: longDate(ev.date),
      iso: ev.date,
      time: k === 'middle' ? durationText(ev.daylightSeconds, true) : clockText(ev.clock),
      why: whyLine(ev.key),
    };
  });
  const sign = (v) => (v == null ? '—' : `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))} s`);
  return {
    placeName: place.name,
    placeLine: `${place.name}${place.region ? `, ${place.region}` : ''} · ${Math.abs(place.lat).toFixed(2)}° ${place.lat >= 0 ? 'N' : 'S'}, ${Math.abs(place.lon).toFixed(2)}° ${place.lon >= 0 ? 'E' : 'W'} · ${place.tz}${place.tzNote ? ` · ${place.tzNote}` : ''}`,
    todayLong: longDate(snap.todayIso),
    sunrise: today.state === 'normal' ? clockText(today.sunriseClock) : today.state === 'polar-day' ? 'Up all day' : 'No sunrise',
    sunset: today.state === 'normal' ? clockText(today.sunsetClock) : today.state === 'polar-day' ? 'No sunset' : 'Down all day',
    daylight: durationText(today.daylightSeconds),
    daylightDelta: daylightDelta == null ? '' : `${daylightDelta >= 0 ? '+' : '−'}${secondsText(daylightDelta)} vs yesterday`,
    sentence: snap.sentence,
    seasonLabel: `${s.kind === 'winter' ? 'Winter' : 'Summer'} ${s.solstice === 'december' ? `${s.year}–${String(s.year + 1).slice(2)}` : s.year} · ${s.solstice === 'december' ? 'December' : 'June'} solstice`,
    cards,
    week: week.map((r, i) => ({
      date: shortDate(r.date),
      weekday: longDate(r.date).slice(0, 3),
      isToday: r.date === snap.todayIso,
      sunrise: r.state === 'normal' ? clockText(r.sunriseClock, false) : '—',
      sunset: r.state === 'normal' ? clockText(r.sunsetClock, false) : '—',
      noon: clockText(r.noonClock),
      drift: i === 0 ? '' : sign(noonDrift[i - 1]),
      eot: `${r.eot >= 0 ? '+' : '−'}${Math.abs(r.eot).toFixed(1)} min`,
    })),
    drift: `${drift >= 0 ? 'later' : 'earlier'} by about ${Math.abs(Math.round(drift))} seconds a day`,
    driftSeconds: drift,
    eotToday: `${today.eot >= 0 ? '+' : '−'}${Math.abs(today.eot).toFixed(1)} minutes`,
    ...whyCopy(snap, drift),
    ribbon: yearRibbonSvg(place, s, snap.todayIso),
    closeUp: closeUpSvg(place, s, snap.todayIso),
    share: shareSentence(snap),
    /** Chime pitch: 8 hours of light rings at A3 (220 Hz), each extra hour a whole tone up. */
    chimeHz: 220 * 2 ** ((today.daylightSeconds / 3600 - 8) / 6),
  };
}
