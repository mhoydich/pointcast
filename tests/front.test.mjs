import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  LAND_RINGS,
  advanceByWind,
  compassLabel,
  formatCoords,
  haversineKm,
  latToMercY,
  lonToMercX,
  mercXToLon,
  mercYToLat,
  solarElevation,
} from '../public/shared/world-land.mjs';
import { FRONT_STATIONS, decodeWmo } from '../src/lib/front/stations.mjs';
import { classifyStations, handleFront } from '../src/lib/front/service.mjs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
import { needsTrailingSlash } from '../src/lib/relative-page.mjs';

const root = join(import.meta.dirname, '..');

test('world-land.mjs ships valid Natural Earth rings and accurate geodesy & meteorology', () => {
  assert.ok(LAND_RINGS.length >= 100, 'at least 100 land polygons');
  for (const ring of LAND_RINGS) {
    assert.ok(ring.length >= 8 && ring.length % 2 === 0);
  }
  // Mercator round-trip
  for (const [lon, lat] of [[-118.42, 33.92], [139.65, 35.68], [-70.92, -53.16], [0, 0]]) {
    assert.ok(Math.abs(mercXToLon(lonToMercX(lon)) - lon) < 1e-6);
    assert.ok(Math.abs(mercYToLat(latToMercY(lat)) - lat) < 1e-6);
  }
  // Meteorological wind direction: wind FROM North (0 deg) pushes parcel SOUTH (lat decreases)
  const south = advanceByWind(34, -118, 36, 0, 3600);
  assert.ok(south.lat < 33.8 && south.lat > 33.5, `expected south drift, got ${south.lat}`);
  assert.ok(Math.abs(south.distanceKm - 36) < 0.01);
  // Wind FROM West (270 deg) pushes parcel EAST (lon increases)
  const east = advanceByWind(0, 0, 111.2, 270, 3600);
  assert.ok(east.lon > 0.9 && east.lon < 1.1, `expected ~1 deg east, got ${east.lon}`);

  // Haversine sanity: El Segundo -> Santa Monica Bay ~21 km
  const km = haversineKm(33.919, -118.416, 33.855, -118.634);
  assert.ok(km > 18 && km < 25, `unexpected distance ${km}`);

  // Solar elevation: noon at equator on equinox is near 90 deg, midnight is near -90 deg
  const noon = solarElevation(0, 0, new Date('2026-03-20T12:00:00Z'));
  const midnight = solarElevation(0, 180, new Date('2026-03-20T12:00:00Z'));
  assert.ok(noon > 80 && midnight < -80);

  assert.equal(compassLabel(0), 'N');
  assert.equal(compassLabel(270), 'W');
  assert.equal(formatCoords(33.92, -118.42), '33.92°N, 118.42°W');
});

test('Front stations, WMO decoder, and standalone route invariants hold', () => {
  assert.equal(FRONT_STATIONS.length, 36);
  assert.equal(new Set(FRONT_STATIONS.map((s) => s.id)).size, 36);
  for (const s of FRONT_STATIONS) {
    assert.ok(s.lat >= -85 && s.lat <= 85 && s.lon >= -180 && s.lon <= 180, s.id);
  }
  assert.equal(decodeWmo(95).regime, 'storm');
  assert.equal(decodeWmo(73, 0, 0.5).regime, 'snow');
  assert.equal(decodeWmo(63, 2.2, 0).regime, 'rain');
  assert.equal(decodeWmo(45).regime, 'fog');
  assert.equal(decodeWmo(3, 0, 0, 90).regime, 'cloud');
  assert.equal(decodeWmo(0, 0, 0, 5).regime, 'clear');

  assert.equal(isStandaloneStaticRoom('/front'), true);
  assert.equal(isStandaloneStaticRoom('/front/'), true);
  assert.equal(isStandaloneStaticRoom('/front/front.mjs'), true);
  assert.equal(isStandaloneStaticRoom('/fronts'), false);

  const html = readFileSync(join(root, 'public/front/index.html'), 'utf8');
  assert.equal(needsTrailingSlash(html), false, '/front/index.html should use root-relative assets');
  assert.ok(html.includes('/waters/'), 'Front links to PointCast Waters');
});

test('handleFront classifies live rain, snow, clouds, validates points, and handles methods/cache', async () => {
  const mockRows = FRONT_STATIONS.map((s, i) => ({
    latitude: s.lat,
    longitude: s.lon,
    elevation: 50,
    timezone_abbreviation: 'UTC',
    current: {
      time: '2026-12-28T22:00',
      temperature_2m: i === 2 ? -4 : 14,
      apparent_temperature: i === 2 ? -9 : 13,
      precipitation: i === 1 ? 3.4 : i === 2 ? 1.2 : 0,
      rain: i === 1 ? 3.4 : 0,
      showers: 0,
      snowfall: i === 2 ? 1.5 : 0,
      snow_depth: i === 2 ? 0.8 : 0,
      cloud_cover: i < 5 ? 95 : 15,
      weather_code: i === 1 ? 63 : i === 2 ? 73 : i < 5 ? 3 : 0,
      wind_speed_10m: 12 + i,
      wind_direction_10m: 240,
      wind_speed_80m: 20 + i,
      wind_direction_80m: 260,
      surface_pressure: 1012,
      is_day: 1,
    },
  }));

  const fetcher = async (url) => {
    if (String(url).includes('rainviewer')) {
      return new Response(JSON.stringify({
        host: 'https://tilecache.rainviewer.com',
        generated: 1798497600,
        radar: { past: [{ time: 1798497000, path: '/v2/radar/a' }], nowcast: [] },
        satellite: { infrared: [] },
      }));
    }
    if (String(url).includes('forecast_hours=12')) {
      return new Response(JSON.stringify({
        ...mockRows[0],
        hourly: {
          time: ['2026-12-28T23:00'],
          temperature_2m: [15],
          precipitation: [0.2],
          snowfall: [0],
          cloud_cover: [80],
          wind_speed_10m: [16],
          wind_direction_10m: [250],
          weather_code: [61],
        },
      }));
    }
    return new Response(JSON.stringify(mockRows));
  };

  // Global request
  const res = await handleFront(new Request('https://pointcast.xyz/api/front'), { fetcher });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.stations.length, 36);
  assert.deepEqual(data.queues.raining, [FRONT_STATIONS[1].id]);
  assert.deepEqual(data.queues.snowing, [FRONT_STATIONS[2].id]);
  assert.equal(data.radar.frames.length, 1);

  // Point request
  const ptRes = await handleFront(new Request('https://pointcast.xyz/api/front?lat=33.92&lon=-118.42'), { fetcher });
  assert.equal(ptRes.status, 200);
  const ptData = await ptRes.json();
  assert.equal(ptData.nearestWater.slug, 'el-segundo-shore');
  assert.equal(ptData.nextHours.length, 1);

  // Invalid coords -> 400
  const bad = await handleFront(new Request('https://pointcast.xyz/api/front?lat=999&lon=0'), { fetcher });
  assert.equal(bad.status, 400);

  // Method guards
  assert.equal((await handleFront(new Request('https://pointcast.xyz/api/front', { method: 'POST' }), { fetcher })).status, 405);
  assert.equal((await handleFront(new Request('https://pointcast.xyz/api/front', { method: 'OPTIONS' }), { fetcher })).status, 204);
  assert.equal((await handleFront(new Request('https://pointcast.xyz/api/front', { method: 'HEAD' }), { fetcher })).status, 200);

  // Direct classify check
  const q = classifyStations(data.stations);
  assert.equal(q.counts.raining, 1);
  assert.equal(q.counts.snowing, 1);
});
