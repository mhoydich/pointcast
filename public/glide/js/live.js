/**
 * Live El Segundo / Santa Monica Bay coastal conditions fetcher.
 * Sources:
 *  - NOAA CO-OPS Station 9410840 (Santa Monica Pier) for tide height (MLLW, meters)
 *  - NWS weather.gov KLAX (LAX / El Segundo) for wind, clouds, visibility/fog, temp
 *
 * Graceful 4.5s timeout and completely silent fallback to a calm clear evening.
 */

const NOAA_WATER_LEVEL_URL =
  'https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=latest&station=9410840&product=water_level&datum=MLLW&time_zone=gmt&units=metric&format=json';

const NOAA_PREDICTIONS_URL =
  'https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?date=today&station=9410840&product=predictions&datum=MLLW&time_zone=gmt&units=metric&format=json';

const NWS_KLAX_URL =
  'https://api.weather.gov/stations/KLAX/observations/latest';

export const DEFAULT_CONDITIONS = Object.freeze({
  tideM: 0.85,
  windSpeedMs: 4.6,      // ~9 kt gentle onshore breeze
  windFromDeg: 255,      // WSW onshore off Santa Monica Bay
  cloudCover: 0.16,      // calm clear evening
  fogDensity: 0.14,      // soft coastal marine mist
  tempC: 18.5,
  description: 'Calm clear evening',
  liveTideOk: false,
  liveWeatherOk: false,
});

const CLOUD_AMOUNT_MAP = {
  CLR: 0.05,
  SKC: 0.05,
  FEW: 0.18,
  SCT: 0.42,
  BKN: 0.72,
  OVC: 0.92,
  VV: 0.92,
};

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function getDefaultConditions() {
  return { ...DEFAULT_CONDITIONS };
}

async function fetchJsonWithTimeout(url, options, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function parseNoaaTimeMs(tStr) {
  if (typeof tStr !== 'string') return NaN;
  // Format: "YYYY-MM-DD HH:MM" in GMT
  return Date.parse(tStr.replace(' ', 'T') + ':00Z');
}

async function fetchNoaaTide(timeoutMs) {
  const primary = await fetchJsonWithTimeout(
    NOAA_WATER_LEVEL_URL,
    { headers: { Accept: 'application/json' } },
    timeoutMs
  );

  if (primary && Array.isArray(primary.data) && primary.data.length > 0) {
    for (let i = primary.data.length - 1; i >= 0; i--) {
      const val = parseFloat(primary.data[i]?.v);
      if (Number.isFinite(val) && val >= -2.5 && val <= 4.5) {
        return { tideM: val, ok: true };
      }
    }
  }

  // Fallback to today's astronomical tide predictions
  const fallback = await fetchJsonWithTimeout(
    NOAA_PREDICTIONS_URL,
    { headers: { Accept: 'application/json' } },
    timeoutMs
  );

  const list = fallback?.predictions || fallback?.data;
  if (Array.isArray(list) && list.length > 0) {
    const now = Date.now();
    let bestVal = NaN;
    let bestDiff = Infinity;
    for (let i = 0; i < list.length; i++) {
      const entry = list[i];
      const val = parseFloat(entry?.v);
      if (!Number.isFinite(val)) continue;
      const ts = parseNoaaTimeMs(entry.t);
      const diff = Number.isFinite(ts) ? Math.abs(ts - now) : i;
      if (diff < bestDiff) {
        bestDiff = diff;
        bestVal = val;
      }
    }
    if (Number.isFinite(bestVal) && bestVal >= -2.5 && bestVal <= 4.5) {
      return { tideM: bestVal, ok: true };
    }
  }

  return { tideM: DEFAULT_CONDITIONS.tideM, ok: false };
}

function parseWindSpeedMs(prop) {
  const val = prop?.value;
  if (typeof val !== 'number' || !Number.isFinite(val) || val < 0) {
    return null;
  }
  const unit = String(prop.unitCode || '').toLowerCase();
  let ms = val;
  if (unit.includes('km_h') || unit.includes('km/h')) {
    ms = val / 3.6;
  } else if (unit.includes('kt') || unit.includes('kn')) {
    ms = val * 0.514444;
  } else if (unit.includes('mi_h') || unit.includes('mph')) {
    ms = val * 0.44704;
  }
  return clamp(ms, 0, 35);
}

function parseTempC(prop) {
  const val = prop?.value;
  if (typeof val !== 'number' || !Number.isFinite(val)) return null;
  const unit = String(prop.unitCode || '').toLowerCase();
  if (unit.includes('degf') || unit.includes('fahrenheit')) {
    return (val - 32) * (5 / 9);
  }
  return val;
}

function parseCloudCover(cloudLayers) {
  if (!Array.isArray(cloudLayers) || cloudLayers.length === 0) {
    return null;
  }
  let maxCover = -1;
  for (let i = 0; i < cloudLayers.length; i++) {
    const code = String(cloudLayers[i]?.amount || '').trim().toUpperCase();
    if (code in CLOUD_AMOUNT_MAP) {
      if (CLOUD_AMOUNT_MAP[code] > maxCover) {
        maxCover = CLOUD_AMOUNT_MAP[code];
      }
    }
  }
  return maxCover >= 0 ? maxCover : null;
}

function parseFogDensity(visibilityProp, textDescription) {
  let fog = null;
  const visVal = visibilityProp?.value;
  if (typeof visVal === 'number' && Number.isFinite(visVal) && visVal >= 0) {
    const unit = String(visibilityProp.unitCode || '').toLowerCase();
    let visM = visVal;
    if (unit.includes('km')) {
      visM = visVal * 1000;
    } else if (unit.includes('mi')) {
      visM = visVal * 1609.344;
    }

    if (visM >= 15000) {
      fog = 0.11;
    } else if (visM >= 8000) {
      fog = 0.11 + ((15000 - visM) / 7000) * 0.17;
    } else if (visM >= 3000) {
      fog = 0.28 + ((8000 - visM) / 5000) * 0.30;
    } else {
      fog = 0.58 + clamp((3000 - visM) / 2600, 0, 1) * 0.36;
    }
  }

  const desc = String(textDescription || '').toLowerCase();
  if (desc.includes('dense fog')) {
    fog = Math.max(fog ?? 0, 0.86);
  } else if (desc.includes('fog')) {
    fog = Math.max(fog ?? 0, 0.62);
  } else if (desc.includes('mist')) {
    fog = Math.max(fog ?? 0, 0.38);
  } else if (desc.includes('haze') || desc.includes('smoke')) {
    fog = Math.max(fog ?? 0, 0.28);
  }

  return fog !== null ? clamp(fog, 0, 1) : null;
}

async function fetchKlaxWeather(timeoutMs) {
  // Never set forbidden User-Agent header in browser fetch
  const json = await fetchJsonWithTimeout(
    NWS_KLAX_URL,
    { headers: { Accept: 'application/geo+json' } },
    timeoutMs
  );

  const props = json?.properties;
  if (!props || typeof props !== 'object') {
    return { ok: false };
  }

  const windSpeedMs = parseWindSpeedMs(props.windSpeed);
  const rawDir = props.windDirection?.value;
  const windFromDeg =
    typeof rawDir === 'number' && Number.isFinite(rawDir)
      ? ((rawDir % 360) + 360) % 360
      : null;
  const cloudCover = parseCloudCover(props.cloudLayers);
  const description =
    typeof props.textDescription === 'string' && props.textDescription.trim()
      ? props.textDescription.trim()
      : null;
  const fogDensity = parseFogDensity(props.visibility, description);
  const tempC = parseTempC(props.temperature);

  return {
    ok: true,
    windSpeedMs,
    windFromDeg,
    cloudCover,
    fogDensity,
    tempC,
    description,
  };
}

/**
 * Fetches live coastal conditions for El Segundo / Santa Monica Bay.
 * Never throws; silently falls back to a calm clear evening on timeout or error.
 */
export async function fetchLiveConditions(timeoutMs = 4500) {
  const result = getDefaultConditions();

  if (typeof fetch !== 'function') {
    return result;
  }

  const [tideRes, weatherRes] = await Promise.all([
    fetchNoaaTide(timeoutMs).catch(() => ({ tideM: result.tideM, ok: false })),
    fetchKlaxWeather(timeoutMs).catch(() => ({ ok: false })),
  ]);

  if (tideRes.ok) {
    result.tideM = tideRes.tideM;
    result.liveTideOk = true;
  }

  if (weatherRes.ok) {
    if (weatherRes.windSpeedMs !== null) result.windSpeedMs = weatherRes.windSpeedMs;
    if (weatherRes.windFromDeg !== null) result.windFromDeg = weatherRes.windFromDeg;
    if (weatherRes.cloudCover !== null) result.cloudCover = weatherRes.cloudCover;
    if (weatherRes.fogDensity !== null) result.fogDensity = weatherRes.fogDensity;
    if (weatherRes.tempC !== null) result.tempC = weatherRes.tempC;
    if (weatherRes.description !== null) result.description = weatherRes.description;
    result.liveWeatherOk = true;
  }

  return result;
}
