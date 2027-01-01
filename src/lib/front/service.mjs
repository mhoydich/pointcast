import { FRONT_STATIONS, decodeWmo } from './stations.mjs';
import { nearestWater } from '../waters/catalog.mjs';
import { haversineKm, wrapLon } from '../../../public/shared/world-land.mjs';

export const FRONT_SCHEMA_VERSION = 'pointcast-front-v1';

const CACHE_TTL_FRESH = 300; // 5 minutes
const CACHE_TTL_LAST_GOOD = 86400; // 24 hours
const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'X-Content-Type-Options': 'nosniff',
};

const cacheKey = (name) => new Request(`https://pointcast.xyz/api/front-cache/${FRONT_SCHEMA_VERSION}/${name}`);

async function readCache(cache, name) {
  if (!cache) return null;
  try {
    const hit = await cache.match(cacheKey(name));
    if (!hit) return null;
    const data = await hit.json();
    return data && data.schemaVersion === FRONT_SCHEMA_VERSION ? data : null;
  } catch {
    return null;
  }
}

async function writeCache(cache, name, payload, ttl) {
  if (!cache) return;
  try {
    await cache.put(
      cacheKey(name),
      new Response(JSON.stringify(payload), {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': `public, max-age=${ttl}` },
      }),
    );
  } catch { /* Edge cache is best-effort. */ }
}

function num(v, fallback = 0) {
  return typeof v === 'number' && Number.isFinite(v) ? v : fallback;
}

function asArray(json) {
  return Array.isArray(json) ? json : json ? [json] : [];
}

function normalizeObservation(row, meta = null) {
  const cur = row?.current || {};
  const rainMm = num(cur.rain, 0) + num(cur.showers, 0);
  const precipMm = Math.max(num(cur.precipitation, 0), rainMm);
  const snowfallCm = num(cur.snowfall, 0);
  const cloudCoverPct = Math.max(0, Math.min(100, Math.round(num(cur.cloud_cover, 0))));
  const weatherCode = Math.round(num(cur.weather_code, 0));
  const wmo = decodeWmo(weatherCode, rainMm, snowfallCm, cloudCoverPct);

  const wind10Kmh = Number(num(cur.wind_speed_10m, 0).toFixed(1));
  const wind10DirDeg = Math.round(num(cur.wind_direction_10m, 0)) % 360;
  const wind80Kmh = Number(num(cur.wind_speed_80m, wind10Kmh * 1.25).toFixed(1));
  const wind80DirDeg = Math.round(num(cur.wind_direction_80m, wind10DirDeg)) % 360;

  return {
    ...(meta || {}),
    lat: meta ? meta.lat : Number(num(row?.latitude, 0).toFixed(3)),
    lon: meta ? meta.lon : Number(num(row?.longitude, 0).toFixed(3)),
    elevationM: Math.round(num(row?.elevation, 0)),
    timezone: row?.timezone_abbreviation || 'UTC',
    observedAt: cur.time || new Date().toISOString(),
    tempC: Number(num(cur.temperature_2m, 0).toFixed(1)),
    feelsLikeC: Number(num(cur.apparent_temperature, num(cur.temperature_2m, 0)).toFixed(1)),
    precipMm: Number(precipMm.toFixed(2)),
    rainMm: Number(rainMm.toFixed(2)),
    snowfallCm: Number(snowfallCm.toFixed(2)),
    snowDepthM: Number(num(cur.snow_depth, 0).toFixed(2)),
    cloudCoverPct,
    pressureHpa: Math.round(num(cur.surface_pressure, 1013)),
    wind10Kmh,
    wind10DirDeg,
    wind80Kmh,
    wind80DirDeg,
    isDay: cur.is_day === 1,
    weatherCode,
    regime: wmo.regime,
    condition: wmo.label,
    verb: wmo.verb,
  };
}

export function classifyStations(stations) {
  const raining = stations
    .filter((s) => s.regime === 'rain' || s.regime === 'storm' || s.rainMm > 0.05)
    .sort((a, b) => (b.rainMm + (b.regime === 'storm' ? 5 : 0)) - (a.rainMm + (a.regime === 'storm' ? 5 : 0)));
  const snowing = stations
    .filter((s) => s.regime === 'snow' || s.snowfallCm > 0.01)
    .sort((a, b) => (b.snowfallCm + b.snowDepthM * 0.2) - (a.snowfallCm + a.snowDepthM * 0.2));
  const cloudy = stations
    .filter((s) => s.regime === 'cloud' || s.regime === 'fog' || s.cloudCoverPct >= 65)
    .sort((a, b) => b.cloudCoverPct - a.cloudCoverPct);
  const windiest = [...stations].sort((a, b) => b.wind80Kmh - a.wind80Kmh);

  return {
    raining: raining.map((s) => s.id),
    snowing: snowing.map((s) => s.id),
    cloudy: cloudy.map((s) => s.id),
    windiest: windiest.slice(0, 10).map((s) => s.id),
    counts: {
      total: stations.length,
      raining: raining.length,
      snowing: snowing.length,
      cloudy: cloudy.length,
      stormy: stations.filter((s) => s.regime === 'storm').length,
    },
  };
}

function nearestStation(lat, lon) {
  let best = FRONT_STATIONS[0];
  let bestDist = Infinity;
  for (const s of FRONT_STATIONS) {
    const d = haversineKm(lat, lon, s.lat, s.lon);
    if (d < bestDist) {
      bestDist = d;
      best = s;
    }
  }
  return { id: best.id, name: best.name, region: best.region, distanceKm: Math.round(bestDist) };
}

async function fetchJson(fetcher, url, timeoutMs = 8000) {
  const res = await fetcher(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'PointCastFront/1.0 (https://pointcast.xyz/front/)' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`upstream_http_${res.status}`);
  return res.json();
}

export async function fetchGlobalFront({ fetcher = fetch, clock = () => new Date() } = {}) {
  const now = clock();
  const lats = FRONT_STATIONS.map((s) => s.lat.toFixed(3)).join(',');
  const lons = FRONT_STATIONS.map((s) => s.lon.toFixed(3)).join(',');
  const fields = 'temperature_2m,apparent_temperature,precipitation,rain,showers,snowfall,snow_depth,cloud_cover,weather_code,wind_speed_10m,wind_direction_10m,wind_speed_80m,wind_direction_80m,surface_pressure,is_day';
  const wxUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=${fields}&timezone=auto`;
  const radarUrl = 'https://api.rainviewer.com/public/weather-maps.json';

  const [wxRes, radarRes] = await Promise.allSettled([
    fetchJson(fetcher, wxUrl),
    fetchJson(fetcher, radarUrl, 6000),
  ]);

  if (wxRes.status !== 'fulfilled') throw new Error('open_meteo_unavailable');
  const rows = asArray(wxRes.value);
  if (rows.length !== FRONT_STATIONS.length) throw new Error('open_meteo_incomplete');

  const stations = FRONT_STATIONS.map((meta, i) => ({
    ...normalizeObservation(rows[i], meta),
    nearestWater: nearestWater(meta.lat, meta.lon),
  }));

  let radar = null;
  if (radarRes.status === 'fulfilled' && radarRes.value?.host) {
    const past = Array.isArray(radarRes.value?.radar?.past) ? radarRes.value.radar.past.slice(-10) : [];
    const nowcast = Array.isArray(radarRes.value?.radar?.nowcast) ? radarRes.value.radar.nowcast.slice(0, 3) : [];
    const infrared = Array.isArray(radarRes.value?.satellite?.infrared) ? radarRes.value.satellite.infrared.slice(-6) : [];
    radar = {
      host: String(radarRes.value.host),
      generatedAt: radarRes.value.generated ? new Date(radarRes.value.generated * 1000).toISOString() : now.toISOString(),
      frames: [...past, ...nowcast].map((f) => ({ time: f.time, path: f.path })),
      infrared: infrared.map((f) => ({ time: f.time, path: f.path })),
    };
  }

  return {
    schemaVersion: FRONT_SCHEMA_VERSION,
    fetchedAt: now.toISOString(),
    stations,
    queues: classifyStations(stations),
    radar,
    sources: {
      weather: 'Open-Meteo (CC BY 4.0)',
      radar: radar ? 'RainViewer Global Radar' : 'unavailable',
    },
  };
}

export async function fetchPointFront(lat, lon, { fetcher = fetch, clock = () => new Date() } = {}) {
  const cleanLat = Math.max(-83, Math.min(83, Number(lat)));
  const cleanLon = wrapLon(Number(lon));
  const fields = 'temperature_2m,apparent_temperature,precipitation,rain,showers,snowfall,snow_depth,cloud_cover,weather_code,wind_speed_10m,wind_direction_10m,wind_speed_80m,wind_direction_80m,surface_pressure,is_day';
  const hourly = 'temperature_2m,precipitation,snowfall,cloud_cover,wind_speed_10m,wind_direction_10m,weather_code';
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${cleanLat.toFixed(3)}&longitude=${cleanLon.toFixed(3)}&current=${fields}&hourly=${hourly}&forecast_hours=12&timezone=auto`;
  const row = await fetchJson(fetcher, url, 7000);
  const obs = normalizeObservation(row);
  obs.lat = Number(cleanLat.toFixed(3));
  obs.lon = Number(cleanLon.toFixed(3));

  const nextHours = [];
  const times = row?.hourly?.time || [];
  for (let i = 0; i < Math.min(12, times.length); i++) {
    const rMm = num(row.hourly.precipitation?.[i], 0);
    const sCm = num(row.hourly.snowfall?.[i], 0);
    const cPct = Math.round(num(row.hourly.cloud_cover?.[i], 0));
    const code = Math.round(num(row.hourly.weather_code?.[i], 0));
    const w = decodeWmo(code, rMm, sCm, cPct);
    nextHours.push({
      time: times[i],
      tempC: Number(num(row.hourly.temperature_2m?.[i], 0).toFixed(1)),
      precipMm: Number(rMm.toFixed(2)),
      snowfallCm: Number(sCm.toFixed(2)),
      cloudCoverPct: cPct,
      windKmh: Number(num(row.hourly.wind_speed_10m?.[i], 0).toFixed(1)),
      windDirDeg: Math.round(num(row.hourly.wind_direction_10m?.[i], 0)) % 360,
      regime: w.regime,
      condition: w.label,
    });
  }

  return {
    schemaVersion: FRONT_SCHEMA_VERSION,
    fetchedAt: clock().toISOString(),
    point: obs,
    nextHours,
    nearestStation: nearestStation(cleanLat, cleanLon),
    nearestWater: nearestWater(cleanLat, cleanLon),
  };
}

export async function handleFront(request, { fetcher = fetch, cache = null, clock = () => new Date() } = {}) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEADERS });
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(JSON.stringify({ error: 'method_not_allowed' }), {
      status: 405,
      headers: { ...HEADERS, Allow: 'GET, HEAD, OPTIONS', 'Cache-Control': 'no-store' },
    });
  }

  const url = new URL(request.url);
  const latStr = url.searchParams.get('lat');
  const lonStr = url.searchParams.get('lon');

  if (latStr !== null || lonStr !== null) {
    const lat = Number(latStr);
    const lon = Number(lonStr);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -85 || lat > 85 || lon < -180 || lon > 180) {
      return new Response(JSON.stringify({ error: 'invalid_coordinates' }), {
        status: 400,
        headers: { ...HEADERS, 'Cache-Control': 'no-store' },
      });
    }
    const bucket = `pt-${lat.toFixed(1)}-${lon.toFixed(1)}`;
    const hit = await readCache(cache, bucket);
    if (hit) {
      return new Response(request.method === 'HEAD' ? null : JSON.stringify(hit), {
        status: 200,
        headers: { ...HEADERS, 'Cache-Control': 'public, max-age=120', 'X-Front-Cache': 'fresh' },
      });
    }
    try {
      const data = await fetchPointFront(lat, lon, { fetcher, clock });
      await writeCache(cache, bucket, data, CACHE_TTL_FRESH);
      return new Response(request.method === 'HEAD' ? null : JSON.stringify(data), {
        status: 200,
        headers: { ...HEADERS, 'Cache-Control': 'public, max-age=120', 'X-Front-Cache': 'refreshed' },
      });
    } catch {
      return new Response(JSON.stringify({ error: 'point_weather_unavailable' }), {
        status: 503,
        headers: { ...HEADERS, 'Cache-Control': 'no-store' },
      });
    }
  }

  const cached = await readCache(cache, 'global-fresh');
  if (cached) {
    return new Response(request.method === 'HEAD' ? null : JSON.stringify(cached), {
      status: 200,
      headers: { ...HEADERS, 'Cache-Control': 'public, max-age=120', 'X-Front-Cache': 'fresh' },
    });
  }

  try {
    const fresh = await fetchGlobalFront({ fetcher, clock });
    await writeCache(cache, 'global-last-good', fresh, CACHE_TTL_LAST_GOOD);
    await writeCache(cache, 'global-fresh', fresh, CACHE_TTL_FRESH);
    return new Response(request.method === 'HEAD' ? null : JSON.stringify(fresh), {
      status: 200,
      headers: { ...HEADERS, 'Cache-Control': 'public, max-age=120', 'X-Front-Cache': 'refreshed' },
    });
  } catch {
    const lastGood = await readCache(cache, 'global-last-good');
    if (lastGood) {
      return new Response(request.method === 'HEAD' ? null : JSON.stringify(lastGood), {
        status: 200,
        headers: { ...HEADERS, 'Cache-Control': 'public, max-age=30', 'X-Front-Cache': 'last-good' },
      });
    }
    return new Response(JSON.stringify({ error: 'front_unavailable' }), {
      status: 503,
      headers: { ...HEADERS, 'Cache-Control': 'no-store' },
    });
  }
}
