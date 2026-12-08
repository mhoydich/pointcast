import type { APIRoute } from 'astro';
import {
  ALGORITHM,
  EL_SEGUNDO,
  PLACES,
  PRECISION_NOTE,
  ZENITH,
  clockText,
  durationText,
  snapshot,
} from '../lib/winter-light.mjs';

/**
 * /winter-light.json — the El Segundo almanac behind /winter-light.
 * Prerendered at build time: `builtAt` says when, and "today" is that day.
 */
export const GET: APIRoute = () => {
  const builtAt = new Date();
  const snap = snapshot(EL_SEGUNDO, builtAt.getTime());
  const s = snap.season;
  const iso = (ms: number | null) => (ms == null ? null : new Date(Math.round(ms / 1000) * 1000).toISOString());
  const event = (e: any, kind: 'time' | 'length') =>
    e && {
      key: e.key,
      label: e.label,
      date: e.date,
      ...(kind === 'time'
        ? { localTime: clockText(e.clock), utc: iso(e.ms) }
        : { daylightSeconds: Math.round(e.daylightSeconds), daylight: durationText(e.daylightSeconds, true) }),
    };
  const today = snap.today;

  const payload = {
    $schema: 'https://pointcast.xyz/schemas/winter-light-v1.json',
    name: 'Winter Light',
    description:
      "Winter's three dates don't line up: the earliest sunset comes weeks before the shortest day, and the latest sunrise weeks after. Computed for El Segundo, and in the browser for anywhere.",
    canonical: 'https://pointcast.xyz/winter-light',
    block: 'https://pointcast.xyz/b/0787',
    channel: 'CH.FD',
    status: 'live',
    access: 'public',
    builtAt: builtAt.toISOString(),
    buildNote: 'Prerendered at build time. "today" is the build date in El Segundo; the page itself recomputes in your browser every visit.',
    place: { name: EL_SEGUNDO.name, lat: EL_SEGUNDO.lat, lon: EL_SEGUNDO.lon, timeZone: EL_SEGUNDO.tz },
    season: {
      kind: s.kind,
      solstice: s.solstice,
      year: s.year,
      window: s.window,
      threeDates: {
        first: event(s.first, 'time'),
        middle: event(s.middle, 'length'),
        last: event(s.last, 'time'),
      },
    },
    today: {
      date: snap.todayIso,
      sunrise: today.sunriseClock == null ? null : clockText(today.sunriseClock),
      sunset: today.sunsetClock == null ? null : clockText(today.sunsetClock),
      solarNoon: clockText(today.noonClock),
      daylightSeconds: Math.round(today.daylightSeconds),
      daylight: durationText(today.daylightSeconds),
      equationOfTimeMinutes: Number(today.eot.toFixed(2)),
      sentence: snap.sentence,
    },
    why:
      "Solar noon is not fixed to the clock. Earth's elliptical orbit (closest to the sun in early January) and its tilted axis together make December's solar days about half a minute longer than 24 hours, so noon slides later each day. Near the solstice that slide outpaces the shrinking or growing of the day, so the afternoon end turns around first and the morning end last. The gap between sun time and clock time is the equation of time.",
    algorithm: ALGORITHM,
    zenithDegrees: ZENITH,
    precision: PRECISION_NOTE,
    presets: PLACES.map((p) => ({ id: p.id, name: p.name, lat: p.lat, lon: p.lon, timeZone: p.tz })),
    shareParams: {
      lat: 'latitude, clamped to ±89.99 and rounded to 2 decimals',
      lon: 'longitude east, wrapped to ±180 and rounded to 2 decimals',
      tz: 'IANA time zone, for example America/New_York; unknown zones fall back to the browser zone',
      place: 'a short label, plain text, up to 40 characters',
      example: 'https://pointcast.xyz/winter-light?lat=40.71&lon=-74.01&tz=America%2FNew_York&place=New%20York',
    },
    privacy: {
      accountRequired: false,
      telemetryAddedForThisInstrument: false,
      serverStorage: false,
      geolocation: 'Optional. Your coordinates are rounded to 2 decimals and used only on your device; they are never sent anywhere. The page works without permission.',
      sound: 'Optional chime, synthesized in the browser on a tap. No autoplay.',
    },
    columns: ['date', 'sunrise', 'sunset', 'solarNoon', 'daylightSeconds', 'equationOfTimeMinutes', 'state'],
    table: s.rows.map((r: any) => ({
      date: r.date,
      sunrise: r.sunriseClock == null ? null : clockText(r.sunriseClock),
      sunset: r.sunsetClock == null ? null : clockText(r.sunsetClock),
      solarNoon: clockText(r.noonClock),
      daylightSeconds: Math.round(r.daylightSeconds),
      equationOfTimeMinutes: Number(r.eot.toFixed(2)),
      state: r.state,
    })),
    discovery: {
      apps: 'https://pointcast.xyz/apps.json',
      blocks: 'https://pointcast.xyz/blocks.json',
      llms: 'https://pointcast.xyz/llms.txt',
      sitemap: 'https://pointcast.xyz/sitemap-discovery.xml',
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
    },
  });
};
