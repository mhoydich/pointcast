// Pure spherical astronomy, horizon azimuths, exact NOAA solar schedules,
// subsolar & terminator curves, lunar phase, seasonal turns, and RFC 5545 .ics export.
// Zero external dependencies.

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;
const SYNODIC_MONTH = 29.53058867;
// Known astronomical New Moon epoch: 2000-01-06 18:14 UTC
const NEW_MOON_EPOCH_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

export const ANCHOR_PLACES = [
  { id: 'el-segundo', name: 'El Segundo · Santa Monica Bay', lat: 33.919, lon: -118.416, waterName: 'Santa Monica Bay', waterSlug: 'santa-monica-bay', waterLat: 33.855, waterLon: -118.634 },
  { id: 'chaco', name: 'Chaco Basin · New Mexico', lat: 36.060, lon: -107.960, waterName: 'Colorado River', waterSlug: 'colorado-river', waterLat: 36.107, waterLon: -112.113 },
  { id: 'santa-fe', name: 'Santa Fe · High Desert', lat: 35.687, lon: -105.938, waterName: 'Colorado River', waterSlug: 'colorado-river', waterLat: 36.107, waterLon: -112.113 },
  { id: 'aswan', name: 'Aswan · Upper Nile', lat: 24.089, lon: 32.899, waterName: 'Nile River', waterSlug: 'nile-river', waterLat: 30.044, waterLon: 31.236 },
  { id: 'cairo', name: 'Cairo · Nile Delta', lat: 30.044, lon: 31.236, waterName: 'Nile River', waterSlug: 'nile-river', waterLat: 30.044, waterLon: 31.236 },
  { id: 'cusco', name: 'Cusco · High Andes', lat: -13.532, lon: -71.967, waterName: 'Amazon River', waterSlug: 'amazon-river', waterLat: -3.120, waterLon: -60.020 },
  { id: 'kyoto', name: 'Kyoto · Yamashiro Basin', lat: 35.012, lon: 135.768, waterName: 'Pacific Ocean', waterSlug: 'pacific-ocean', waterLat: 34.000, waterLon: 138.000 },
  { id: 'reykjavik', name: 'Reykjavík · North Atlantic', lat: 64.147, lon: -21.943, waterName: 'Atlantic Ocean', waterSlug: 'atlantic-ocean', waterLat: 63.500, waterLon: -24.000 },
  { id: 'nairobi', name: 'Nairobi · Rift Valley', lat: -1.292, lon: 36.822, waterName: 'Indian Ocean', waterSlug: 'indian-ocean', waterLat: -4.050, waterLon: 40.000 },
  { id: 'honolulu', name: 'Honolulu · Oʻahu', lat: 21.307, lon: -157.858, waterName: 'Pacific Ocean', waterSlug: 'pacific-ocean', waterLat: 20.800, waterLon: -158.400 },
  { id: 'sydney', name: 'Sydney · Tasman Coast', lat: -33.869, lon: 151.209, waterName: 'Coral Sea', waterSlug: 'coral-sea', waterLat: -16.800, waterLon: 146.500 },
  { id: 'new-york', name: 'New York · Hudson Estuary', lat: 40.713, lon: -74.006, waterName: 'Hudson River', waterSlug: 'hudson-river', waterLat: 41.400, waterLon: -73.950 },
  { id: 'london', name: 'London · Thames', lat: 51.507, lon: -0.128, waterName: 'Atlantic Ocean', waterSlug: 'atlantic-ocean', waterLat: 50.000, waterLon: -6.000 },
  { id: 'cape-town', name: 'Cape Town · Table Bay', lat: -33.925, lon: 18.424, waterName: 'Atlantic Ocean', waterSlug: 'atlantic-ocean', waterLat: -34.000, waterLon: 17.800 },
];

export const PRACTICES = [
  {
    id: 'earth',
    element: 'Earth',
    name: 'Four-Square Balance',
    cadence: [4, 4, 4, 4],
    labels: ['Inhale', 'Hold steady', 'Exhale', 'Rest empty'],
    note: 'Even 4-4-4-4 box cadence for steadiness, proportion, and grounded calm.',
  },
  {
    id: 'water',
    element: 'Water',
    name: 'Horizon Release',
    cadence: [4, 2, 6, 2],
    labels: ['Draw in', 'Pause', 'Long release', 'Settle'],
    note: 'Extended exhale slows heart rate and invites parasympathetic release.',
  },
  {
    id: 'fire',
    element: 'Fire',
    name: 'Dawn Coherence',
    cadence: [5, 0, 5, 0],
    labels: ['Kindle in', 'Hold', 'Radiate out', 'Rest'],
    note: 'Smooth 5-second in / 5-second out resonance (~6 breaths per minute).',
  },
  {
    id: 'air',
    element: 'Air',
    name: 'Open Sky · Silent Bell',
    cadence: [0, 0, 0, 0],
    labels: ['Be still', 'Be still', 'Be still', 'Be still'],
    note: 'Unpaced silence bounded by a gentle opening and closing bell.',
  },
];

export const SIX_DIRECTIONS = [
  { id: 'east', name: 'East', bearing: 90, title: 'Returning Light', prompt: 'Turn toward where the day begins. Honor the clarity and renewal that returns without being asked.' },
  { id: 'south', name: 'South', bearing: 180, title: 'Warmth & Growth', prompt: 'Honor the solar arc at midday — warmth, ripening, vitality, and every living thing growing in the sun.' },
  { id: 'west', name: 'West', bearing: 270, title: 'Water & Release', prompt: 'Honor the evening horizon, the moving ocean and watersheds, and what is ready to be put down.' },
  { id: 'north', name: 'North', bearing: 0, title: 'Stillness & Endurance', prompt: 'Honor winter, night, patience, and the quiet axis that holds steady while seasons turn.' },
  { id: 'below', name: 'Below', bearing: null, title: 'Earth & Watershed', prompt: 'Notice the weight of your feet. Honor the soil, bedrock, roots, and hidden water holding you up.' },
  { id: 'above', name: 'Above', bearing: null, title: 'Sky, Wind & Rain', prompt: 'Honor the thin moving ocean of air overhead — clouds, rain, snow, stars, and the breath you share.' },
  { id: 'center', name: 'Center', bearing: null, title: 'Here, in Balance', prompt: 'Return to the seventh point where all six directions meet: one honest breath, right where you stand.' },
];

export function normDeg(deg) {
  return ((deg % 360) + 360) % 360;
}

export function wrapLon(lon) {
  let l = ((lon + 180) % 360 + 360) % 360 - 180;
  if (l === -180 && lon > 0) l = 180;
  return l;
}

export function angleDiff(a, b) {
  let d = normDeg(a - b);
  if (d > 180) d -= 360;
  return d;
}

export function compass16(deg) {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(normDeg(deg) / 22.5) % 16];
}

export function bearingBetween(lat1, lon1, lat2, lon2) {
  const phi1 = lat1 * DEG;
  const phi2 = lat2 * DEG;
  const dLam = (lon2 - lon1) * DEG;
  const y = Math.sin(dLam) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLam);
  return normDeg(Math.atan2(y, x) * RAD);
}

// Spencer (1971) equation of time (minutes) and solar declination (radians) for any instant.
function spencerSolar(date) {
  const d = date instanceof Date ? date : new Date(date);
  const startOfYear = Date.UTC(d.getUTCFullYear(), 0, 1);
  const dayOfYear = Math.floor((d.getTime() - startOfYear) / 86400000) + 1;
  const utcHours = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
  const gamma = (2 * Math.PI / 365) * (dayOfYear - 1 + (utcHours - 12) / 24);

  const eqTime = 229.18 * (
    0.000075
    + 0.001868 * Math.cos(gamma)
    - 0.032077 * Math.sin(gamma)
    - 0.014615 * Math.cos(2 * gamma)
    - 0.040849 * Math.sin(2 * gamma)
  );
  const decl =
    0.006918
    - 0.399912 * Math.cos(gamma)
    + 0.070257 * Math.sin(gamma)
    - 0.006758 * Math.cos(2 * gamma)
    + 0.000907 * Math.sin(2 * gamma)
    - 0.002697 * Math.cos(3 * gamma)
    + 0.00148 * Math.sin(3 * gamma);

  return { eqTime, decl, utcHours };
}

// NOAA/Spencer solar position + true sunrise/sunset horizon azimuths for today's latitude and declination.
export function solarPosition(lat, lon, date = new Date()) {
  const { eqTime, decl, utcHours } = spencerSolar(date);
  const trueSolarMin = (((utcHours * 60 + eqTime + 4 * lon) % 1440) + 1440) % 1440;
  const haDeg = trueSolarMin / 4 - 180;
  const ha = haDeg * DEG;
  const phi = lat * DEG;

  const sinEl = Math.max(-1, Math.min(1, Math.sin(phi) * Math.sin(decl) + Math.cos(phi) * Math.cos(decl) * Math.cos(ha)));
  const elRad = Math.asin(sinEl);
  const cosEl = Math.max(1e-6, Math.cos(elRad));

  // Solar azimuth clockwise from true North (0 = N, 90 = E, 180 = S, 270 = W)
  const cosAz = Math.max(-1, Math.min(1, (Math.sin(decl) - Math.sin(phi) * sinEl) / (Math.cos(phi) * cosEl)));
  let azDeg = Math.acos(cosAz) * RAD;
  if (haDeg > 0) azDeg = 360 - azDeg;

  const elevationDeg = elRad * RAD;
  const azimuthDeg = normDeg(azDeg);

  // Today's sunrise / sunset horizon azimuths (standard -0.833 deg refraction)
  const cosH0 = (Math.sin(-0.833 * DEG) - Math.sin(phi) * Math.sin(decl)) / (Math.max(1e-6, Math.cos(phi) * Math.cos(decl)));
  let sunriseAzimuthDeg = null;
  let sunsetAzimuthDeg = null;
  let daylightHours = null;
  if (cosH0 >= -1 && cosH0 <= 1) {
    const h0Deg = Math.acos(cosH0) * RAD;
    daylightHours = Number(((2 * h0Deg) / 15).toFixed(1));
    const cosRiseAz = Math.max(-1, Math.min(1, Math.sin(decl) / Math.max(1e-6, Math.cos(phi))));
    sunriseAzimuthDeg = Number(normDeg(Math.acos(cosRiseAz) * RAD).toFixed(1));
    sunsetAzimuthDeg = Number(normDeg(360 - sunriseAzimuthDeg).toFixed(1));
  } else {
    daylightHours = cosH0 < -1 ? 24 : 0;
  }

  let skyPhase = 'night';
  if (elevationDeg >= 10) skyPhase = 'day';
  else if (elevationDeg >= -6) skyPhase = haDeg < 0 ? 'dawn' : 'dusk';

  return {
    azimuthDeg: Number(azimuthDeg.toFixed(1)),
    elevationDeg: Number(elevationDeg.toFixed(1)),
    declinationDeg: Number((decl * RAD).toFixed(2)),
    sunriseAzimuthDeg,
    sunsetAzimuthDeg,
    daylightHours,
    skyPhase,
    isSetting: haDeg > 0,
  };
}

// Compute the 5 solar bell moments for a single local solar calendar day (offset 0 = today, 1 = tomorrow)
function solarDayMoments(lat, lon, baseUtcMidnight, offsetDays) {
  const phi = lat * DEG;
  const approxNoonMs = baseUtcMidnight + offsetDays * 86400000 + (12 - lon / 15) * 3600000;
  const { eqTime, decl } = spencerSolar(new Date(approxNoonMs));
  const solarNoonMs = Math.round(baseUtcMidnight + offsetDays * 86400000 + (720 - 4 * lon - eqTime) * 60000);

  function crossing(elDeg, rising) {
    const cosH = (Math.sin(elDeg * DEG) - Math.sin(phi) * Math.sin(decl)) / (Math.max(1e-6, Math.cos(phi) * Math.cos(decl)));
    if (cosH < -1 || cosH > 1) return null;
    const halfMin = Math.acos(cosH) * RAD * 4;
    const estMs = solarNoonMs + (rising ? -halfMin : halfMin) * 60000;
    // One-step refinement at the crossing instant
    const ref = spencerSolar(new Date(estMs));
    const cosH2 = (Math.sin(elDeg * DEG) - Math.sin(phi) * Math.sin(ref.decl)) / (Math.max(1e-6, Math.cos(phi) * Math.cos(ref.decl)));
    if (cosH2 < -1 || cosH2 > 1) return Math.round(estMs);
    const noon2 = baseUtcMidnight + offsetDays * 86400000 + (720 - 4 * lon - ref.eqTime) * 60000;
    const half2 = Math.acos(cosH2) * RAD * 4;
    return Math.round(noon2 + (rising ? -half2 : half2) * 60000);
  }

  const civilDawnMs = crossing(-6, true);
  const sunriseMs = crossing(-0.833, true);
  const sunsetMs = crossing(-0.833, false);
  const civilDuskMs = crossing(-6, false);

  const cosH0 = (Math.sin(-0.833 * DEG) - Math.sin(phi) * Math.sin(decl)) / (Math.max(1e-6, Math.cos(phi) * Math.cos(decl)));
  const polarMode = cosH0 < -1 ? 'midnight-sun' : cosH0 > 1 ? 'polar-night' : 'normal';

  return {
    polarMode,
    civilDawnMs,
    sunriseMs,
    solarNoonMs,
    sunsetMs,
    civilDuskMs,
    bells: [
      civilDawnMs ? { id: 'dawn', name: 'Civil Dawn', atMs: civilDawnMs } : null,
      sunriseMs ? { id: 'sunrise', name: 'Sunrise', atMs: sunriseMs } : null,
      { id: 'noon', name: 'Solar Noon', atMs: solarNoonMs },
      sunsetMs ? { id: 'sunset', name: 'Sunset', atMs: sunsetMs } : null,
      civilDuskMs ? { id: 'dusk', name: 'Civil Dusk', atMs: civilDuskMs } : null,
    ].filter(Boolean),
  };
}

// Exact local solar schedule + next upcoming Solar Bell (handles UTC date-line wrapping cleanly).
export function solarSchedule(lat, lon, date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const nowMs = d.getTime();
  // Local solar clock determines which solar day we are currently inside
  const localSolar = new Date(nowMs + (lon / 15) * 3600000);
  const baseUtcMidnight = Date.UTC(localSolar.getUTCFullYear(), localSolar.getUTCMonth(), localSolar.getUTCDate());

  const today = solarDayMoments(lat, lon, baseUtcMidnight, 0);
  const tomorrow = solarDayMoments(lat, lon, baseUtcMidnight, 1);
  const upcoming = [...today.bells, ...tomorrow.bells]
    .filter((b) => b.atMs > nowMs)
    .sort((a, b) => a.atMs - b.atMs);
  const next = upcoming[0] || null;
  const nextBell = next
    ? { ...next, minutesUntil: Math.max(1, Math.round((next.atMs - nowMs) / 60000)) }
    : null;

  return { ...today, nextBell };
}

// Exact geographic point on Earth where the sun is directly overhead right now.
export function subsolarPoint(date = new Date()) {
  const { eqTime, decl, utcHours } = spencerSolar(date);
  const lat = Number((decl * RAD).toFixed(2));
  const lon = Number(wrapLon((720 - utcHours * 60 - eqTime) / 4).toFixed(2));
  return { lat, lon, declinationDeg: lat };
}

// Returns array of { lon, lat } points along the true 0-deg solar terminator curve.
export function terminatorCurve(date = new Date(), stepDeg = 3) {
  const sub = subsolarPoint(date);
  const declRad = sub.lat * DEG;
  const tanDecl = Math.tan(declRad);
  const points = [];
  for (let lon = -180; lon <= 180; lon += stepDeg) {
    const haRad = (lon - sub.lon) * DEG;
    let lat;
    if (Math.abs(tanDecl) < 1e-4) {
      lat = Math.cos(haRad) >= 0 ? 89.5 : -89.5;
    } else {
      lat = Math.atan(-Math.cos(haRad) / tanDecl) * RAD;
    }
    points.push({ lon, lat: Number(lat.toFixed(2)) });
  }
  return points;
}

export function lunarPhase(date = new Date()) {
  const ms = date instanceof Date ? date.getTime() : Number(date);
  const daysSince = (ms - NEW_MOON_EPOCH_MS) / 86400000;
  const ageDays = ((daysSince % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const fraction = ageDays / SYNODIC_MONTH;
  const illuminationPct = Math.round(((1 - Math.cos(2 * Math.PI * fraction)) / 2) * 100);
  const dayNumber = Math.min(29, Math.floor(ageDays) + 1);

  let name = 'New Moon';
  if (fraction < 0.03 || fraction >= 0.97) name = 'New Moon';
  else if (fraction < 0.22) name = 'Waxing Crescent';
  else if (fraction < 0.28) name = 'First Quarter';
  else if (fraction < 0.47) name = 'Waxing Gibbous';
  else if (fraction < 0.53) name = 'Full Moon';
  else if (fraction < 0.72) name = 'Waning Gibbous';
  else if (fraction < 0.78) name = 'Last Quarter';
  else name = 'Waning Crescent';

  return {
    ageDays: Number(ageDays.toFixed(1)),
    dayNumber,
    fraction: Number(fraction.toFixed(3)),
    illuminationPct,
    name,
  };
}

export function seasonalGatherings(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  const y = d.getUTCFullYear();
  const now = d.getTime();
  const candidates = [];
  for (const yr of [y, y + 1]) {
    candidates.push(
      { id: `vernal-${yr}`, name: 'Vernal Equinox', note: 'Equal light and dark across both hemispheres.', ms: Date.UTC(yr, 2, 20, 14, 0) },
      { id: `summer-${yr}`, name: 'June Solstice', note: 'Sun reaches its northernmost standstill over the Tropic of Cancer.', ms: Date.UTC(yr, 5, 21, 10, 0) },
      { id: `autumnal-${yr}`, name: 'Autumnal Equinox', note: 'The terminator stands due North–South from pole to pole.', ms: Date.UTC(yr, 8, 22, 18, 0) },
      { id: `winter-${yr}`, name: 'December Solstice', note: 'Sun reaches its southernmost standstill over the Tropic of Capricorn.', ms: Date.UTC(yr, 11, 21, 16, 0) },
    );
  }
  return candidates
    .filter((c) => c.ms > now)
    .slice(0, 4)
    .map((c) => ({
      ...c,
      daysUntil: Math.max(1, Math.ceil((c.ms - now) / 86400000)),
    }));
}

export function seasonalTurn(date = new Date()) {
  const next = seasonalGatherings(date)[0];
  return { nextName: next.name, daysUntil: next.daysUntil };
}

function icsStamp(ms) {
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

function icsEscape(str) {
  return String(str || '').replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\r?\n/g, '\\n');
}

// Local-only RFC 5545 calendar export for true local Sunrise & Sunset bells (next N days).
export function buildSolarIcs(lat, lon, placeName = 'Your Horizon', days = 7, startDate = new Date()) {
  const nowMs = (startDate instanceof Date ? startDate : new Date(startDate)).getTime();
  const localSolar = new Date(nowMs + (lon / 15) * 3600000);
  const baseUtc = Date.UTC(localSolar.getUTCFullYear(), localSolar.getUTCMonth(), localSolar.getUTCDate());
  const stamp = icsStamp(nowMs);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PointCast//Align Solar Bells//EN',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:Align · Solar Bells',
  ];

  for (let i = 0; i < days; i++) {
    const day = solarDayMoments(lat, lon, baseUtc, i);
    for (const [key, title, ms] of [
      ['sunrise', 'Sunrise · Align', day.sunriseMs],
      ['sunset', 'Sunset · Align', day.sunsetMs],
    ]) {
      if (!ms || ms < nowMs - 60000) continue;
      lines.push(
        'BEGIN:VEVENT',
        `UID:align-${key}-${Math.round(ms / 60000)}@pointcast.xyz`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${icsStamp(ms)}`,
        `DTEND:${icsStamp(ms + 10 * 60000)}`,
        `SUMMARY:${icsEscape(`${title} (${placeName})`)}`,
        `DESCRIPTION:${icsEscape(`True astronomical ${key} for ${placeName}. Open https://pointcast.xyz/align/#at=${lat.toFixed(2)},${lon.toFixed(2)}&dir=${key === 'sunrise' ? 'east' : 'west'}`)}`,
        'END:VEVENT',
      );
    }
  }
  lines.push('END:VCALENDAR', '');
  return lines.join('\r\n');
}

// Local-only RFC 5545 calendar export for the next four Solstice & Equinox global silent gatherings.
export function buildSolsticeIcs(startDate = new Date()) {
  const nowMs = (startDate instanceof Date ? startDate : new Date(startDate)).getTime();
  const stamp = icsStamp(nowMs);
  const gatherings = seasonalGatherings(startDate);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PointCast//Align Seasonal Gatherings//EN',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:Align · Solstice & Equinox Gatherings',
  ];
  for (const g of gatherings) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:align-${g.id}@pointcast.xyz`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${icsStamp(g.ms)}`,
      `DTEND:${icsStamp(g.ms + 10 * 60000)}`,
      `SUMMARY:${icsEscape(`Align · ${g.name} Silent Horizon`)}`,
      `DESCRIPTION:${icsEscape(`${g.note} Ten quiet minutes along Earth's dawn/dusk terminator: https://pointcast.xyz/align/#view=horizon`)}`,
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR', '');
  return lines.join('\r\n');
}
