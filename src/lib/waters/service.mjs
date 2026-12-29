import { WATERS, getWaterBySlug } from './catalog.mjs';
import { decodeWmo } from '../front/stations.mjs';
import { handleWaves } from '../waves/service.mjs';

export const WATERS_SCHEMA_VERSION = 'pointcast-waters-v1';

const CACHE_TTL_FRESH = 600; // 10 minutes
const CACHE_TTL_LAST_GOOD = 86400; // 24 hours
const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
  'X-Content-Type-Options': 'nosniff',
};

const cacheKey = (name) => new Request(`https://pointcast.xyz/api/waters-cache/${WATERS_SCHEMA_VERSION}/${name}`);

async function readCache(cache, name) {
  if (!cache) return null;
  try {
    const hit = await cache.match(cacheKey(name));
    if (!hit) return null;
    const data = await hit.json();
    return data && data.schemaVersion === WATERS_SCHEMA_VERSION ? data : null;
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

function asArray(json) {
  return Array.isArray(json) ? json : json ? [json] : [];
}

function finiteOrNull(v) {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

async function fetchJson(fetcher, url, timeoutMs = 8000) {
  const res = await fetcher(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'PointCastWaters/1.0 (https://pointcast.xyz/waters/)' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`upstream_http_${res.status}`);
  return res.json();
}

export async function fetchLiveWatersSnapshot({ fetcher = fetch, cache = null, clock = () => new Date() } = {}) {
  const now = clock();
  const lats = WATERS.map((w) => w.lat.toFixed(3)).join(',');
  const lons = WATERS.map((w) => w.lon.toFixed(3)).join(',');

  const marineBodies = WATERS.filter((w) => w.marine);
  const riverBodies = WATERS.filter((w) => w.river);

  const wxUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,precipitation,rain,snowfall,cloud_cover,weather_code,wind_speed_10m,wind_direction_10m,is_day&timezone=auto`;
  const marineUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${marineBodies.map((w) => w.lat.toFixed(3)).join(',')}&longitude=${marineBodies.map((w) => w.lon.toFixed(3)).join(',')}&current=wave_height,wave_period,wave_direction,sea_surface_temperature,ocean_current_velocity,ocean_current_direction`;
  const floodUrl = `https://flood-api.open-meteo.com/v1/flood?latitude=${riverBodies.map((w) => (w.riverCoord ? w.riverCoord[0] : w.lat).toFixed(3)).join(',')}&longitude=${riverBodies.map((w) => (w.riverCoord ? w.riverCoord[1] : w.lon).toFixed(3)).join(',')}&daily=river_discharge,river_discharge_mean&forecast_days=1`;

  const [wxRes, marineRes, floodRes, buoyRes] = await Promise.allSettled([
    fetchJson(fetcher, wxUrl),
    fetchJson(fetcher, marineUrl),
    fetchJson(fetcher, floodUrl),
    handleWaves(new Request('https://pointcast.xyz/api/waves'), { fetcher, cache, clock })
      .then((r) => (r.ok ? r.json() : null)),
  ]);

  const wxList = wxRes.status === 'fulfilled' ? asArray(wxRes.value) : [];
  const marineList = marineRes.status === 'fulfilled' ? asArray(marineRes.value) : [];
  const floodList = floodRes.status === 'fulfilled' ? asArray(floodRes.value) : [];
  const buoyPacket = buoyRes.status === 'fulfilled' ? buoyRes.value : null;
  const buoyObs = buoyPacket?.observation || null;

  const marineBySlug = new Map();
  marineBodies.forEach((w, i) => {
    const cur = marineList[i]?.current;
    if (cur) {
      marineBySlug.set(w.slug, {
        waveHeightM: finiteOrNull(cur.wave_height),
        wavePeriodS: finiteOrNull(cur.wave_period),
        waveDirectionDeg: finiteOrNull(cur.wave_direction),
        seaTempC: finiteOrNull(cur.sea_surface_temperature),
        currentVelocityMs: finiteOrNull(cur.ocean_current_velocity),
        currentDirectionDeg: finiteOrNull(cur.ocean_current_direction),
      });
    }
  });

  const riverBySlug = new Map();
  riverBodies.forEach((w, i) => {
    const daily = floodList[i]?.daily;
    const discharge = finiteOrNull(daily?.river_discharge?.[0]);
    const mean = finiteOrNull(daily?.river_discharge_mean?.[0]);
    if (discharge !== null || mean !== null) {
      riverBySlug.set(w.slug, {
        dischargeM3s: discharge,
        dischargeMeanM3s: mean,
        ratioToMean: discharge !== null && mean && mean > 0 ? Number((discharge / mean).toFixed(2)) : null,
      });
    }
  });

  const liveBySlug = {};
  let rainingCount = 0;
  let snowingCount = 0;
  let warmestSea = null;
  let coldestSea = null;
  let highestWave = null;
  let largestFlow = null;

  WATERS.forEach((w, i) => {
    const wxRow = wxList[i];
    const cur = wxRow?.current;
    const wmo = cur ? decodeWmo(cur.weather_code, cur.rain, cur.snowfall, cur.cloud_cover) : null;
    const weather = cur
      ? {
          tempC: finiteOrNull(cur.temperature_2m),
          precipMm: finiteOrNull(cur.precipitation),
          rainMm: finiteOrNull(cur.rain),
          snowfallCm: finiteOrNull(cur.snowfall),
          cloudCoverPct: finiteOrNull(cur.cloud_cover),
          windKmh: finiteOrNull(cur.wind_speed_10m),
          windDirDeg: finiteOrNull(cur.wind_direction_10m),
          isDay: cur.is_day === 1,
          weatherCode: finiteOrNull(cur.weather_code),
          regime: wmo?.regime || 'clear',
          condition: wmo?.label || 'Clear',
          timezone: wxRow?.timezone_abbreviation || 'UTC',
          observedAt: cur.time || now.toISOString(),
        }
      : null;

    let marine = marineBySlug.get(w.slug) || null;
    let buoy = null;
    if (w.buoyId === '46221' && buoyObs) {
      buoy = {
        stationId: '46221',
        observedAt: buoyObs.observedAt,
        heightM: finiteOrNull(buoyObs.heightM),
        dominantPeriodS: finiteOrNull(buoyObs.dominantPeriodS),
        meanDirectionDeg: finiteOrNull(buoyObs.meanDirectionDeg),
        waterTempC: finiteOrNull(buoyObs.waterTempC),
      };
      marine = {
        waveHeightM: buoy.heightM ?? marine?.waveHeightM ?? null,
        wavePeriodS: buoy.dominantPeriodS ?? marine?.wavePeriodS ?? null,
        waveDirectionDeg: buoy.meanDirectionDeg ?? marine?.waveDirectionDeg ?? null,
        seaTempC: buoy.waterTempC ?? marine?.seaTempC ?? null,
        currentVelocityMs: marine?.currentVelocityMs ?? null,
        currentDirectionDeg: marine?.currentDirectionDeg ?? null,
        observedByBuoy: true,
      };
    }

    const river = riverBySlug.get(w.slug) || null;

    if (weather?.regime === 'rain' || weather?.regime === 'storm') rainingCount++;
    if (weather?.regime === 'snow') snowingCount++;
    if (marine?.seaTempC !== null && marine?.seaTempC !== undefined) {
      if (!warmestSea || marine.seaTempC > warmestSea.seaTempC) warmestSea = { slug: w.slug, name: w.name, seaTempC: marine.seaTempC };
      if (!coldestSea || marine.seaTempC < coldestSea.seaTempC) coldestSea = { slug: w.slug, name: w.name, seaTempC: marine.seaTempC };
    }
    if (marine?.waveHeightM !== null && marine?.waveHeightM !== undefined) {
      if (!highestWave || marine.waveHeightM > highestWave.waveHeightM) highestWave = { slug: w.slug, name: w.name, waveHeightM: marine.waveHeightM, wavePeriodS: marine.wavePeriodS };
    }
    if (river?.dischargeM3s !== null && river?.dischargeM3s !== undefined) {
      if (!largestFlow || river.dischargeM3s > largestFlow.dischargeM3s) largestFlow = { slug: w.slug, name: w.name, dischargeM3s: river.dischargeM3s };
    }

    liveBySlug[w.slug] = { weather, marine, river, buoy };
  });

  const anyLive = wxList.length > 0 || marineList.length > 0 || floodList.length > 0 || !!buoyObs;
  if (!anyLive) throw new Error('all_upstreams_unavailable');

  return {
    schemaVersion: WATERS_SCHEMA_VERSION,
    fetchedAt: now.toISOString(),
    count: WATERS.length,
    sources: {
      weather: { name: 'Open-Meteo Weather', status: wxRes.status === 'fulfilled' ? 'ok' : 'unavailable' },
      marine: { name: 'Open-Meteo Marine', status: marineRes.status === 'fulfilled' ? 'ok' : 'unavailable' },
      rivers: { name: 'Open-Meteo GloFAS Flood', status: floodRes.status === 'fulfilled' ? 'ok' : 'unavailable' },
      santaMonicaBuoy: { name: 'NOAA NDBC 46221 (/api/waves)', status: buoyObs ? 'ok' : 'unavailable' },
    },
    summary: {
      rainingCount,
      snowingCount,
      warmestSea,
      coldestSea,
      highestWave,
      largestFlow,
      santaMonicaBuoy: buoyObs
        ? {
            observedAt: buoyObs.observedAt,
            heightM: finiteOrNull(buoyObs.heightM),
            dominantPeriodS: finiteOrNull(buoyObs.dominantPeriodS),
            waterTempC: finiteOrNull(buoyObs.waterTempC),
          }
        : null,
    },
    live: liveBySlug,
  };
}

export async function handleWaters(request, { fetcher = fetch, cache = null, clock = () => new Date() } = {}) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEADERS });
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(JSON.stringify({ error: 'method_not_allowed' }), {
      status: 405,
      headers: { ...HEADERS, Allow: 'GET, HEAD, OPTIONS', 'Cache-Control': 'no-store' },
    });
  }

  const url = new URL(request.url);
  const slugParam = url.searchParams.get('slug');

  if (slugParam) {
    const body = getWaterBySlug(slugParam);
    if (!body) {
      return new Response(JSON.stringify({ error: 'unknown_water', slug: slugParam }), {
        status: 404,
        headers: { ...HEADERS, 'Cache-Control': 'no-store' },
      });
    }
    const snapshot = await getCachedOrLiveSnapshot({ fetcher, cache, clock });
    const payload = {
      schemaVersion: WATERS_SCHEMA_VERSION,
      fetchedAt: snapshot.data.fetchedAt,
      cache: snapshot.origin,
      water: body,
      live: snapshot.data.live[body.slug] || { weather: null, marine: null, river: null, buoy: null },
    };
    return new Response(request.method === 'HEAD' ? null : JSON.stringify(payload), {
      status: 200,
      headers: { ...HEADERS, 'Cache-Control': 'public, max-age=120', 'X-Waters-Cache': snapshot.origin },
    });
  }

  const snapshot = await getCachedOrLiveSnapshot({ fetcher, cache, clock });
  return new Response(request.method === 'HEAD' ? null : JSON.stringify(snapshot.data), {
    status: 200,
    headers: {
      ...HEADERS,
      'Cache-Control': snapshot.origin === 'degraded' ? 'no-store' : 'public, max-age=120',
      'X-Waters-Cache': snapshot.origin,
    },
  });
}

async function getCachedOrLiveSnapshot({ fetcher, cache, clock }) {
  const cached = await readCache(cache, 'fresh');
  if (cached) return { data: cached, origin: 'fresh' };
  try {
    const fresh = await fetchLiveWatersSnapshot({ fetcher, cache, clock });
    await writeCache(cache, 'last-good', fresh, CACHE_TTL_LAST_GOOD);
    await writeCache(cache, 'fresh', fresh, CACHE_TTL_FRESH);
    return { data: fresh, origin: 'refreshed' };
  } catch {
    const lastGood = await readCache(cache, 'last-good');
    if (lastGood) return { data: lastGood, origin: 'last-good' };
    return {
      origin: 'degraded',
      data: {
        schemaVersion: WATERS_SCHEMA_VERSION,
        fetchedAt: clock().toISOString(),
        count: WATERS.length,
        sources: {
          weather: { name: 'Open-Meteo Weather', status: 'unavailable' },
          marine: { name: 'Open-Meteo Marine', status: 'unavailable' },
          rivers: { name: 'Open-Meteo GloFAS Flood', status: 'unavailable' },
          santaMonicaBuoy: { name: 'NOAA NDBC 46221 (/api/waves)', status: 'unavailable' },
        },
        summary: { rainingCount: 0, snowingCount: 0, warmestSea: null, coldestSea: null, highestWave: null, largestFlow: null, santaMonicaBuoy: null },
        live: Object.fromEntries(WATERS.map((w) => [w.slug, { weather: null, marine: null, river: null, buoy: null }])),
      },
    };
  }
}
