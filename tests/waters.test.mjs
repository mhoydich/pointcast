import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  WATERS,
  WATERS_BY_SLUG,
  SCALES,
  WATER_CYCLE_BUDGET,
  LOCAL_WATERSHED_DROPS,
  getWaterBySlug,
  watersByScale,
  nearestWater,
} from '../src/lib/waters/catalog.mjs';
import { handleWaters } from '../src/lib/waters/service.mjs';

test('Waters catalog contains 40 valid, interconnected local-to-global bodies of water', () => {
  assert.equal(WATERS.length, 40);
  assert.equal(WATERS_BY_SLUG.size, 40);
  assert.equal(watersByScale('local').length, 8);
  assert.equal(watersByScale('regional').length, 8);
  assert.equal(watersByScale('continental').length, 8);
  assert.equal(watersByScale('global').length, 16);
  assert.equal(SCALES.length, 4);

  for (const w of WATERS) {
    assert.ok(w.slug && /^[a-z0-9-]+$/.test(w.slug), w.slug);
    assert.ok(w.lat >= -85 && w.lat <= 85 && w.lon >= -180 && w.lon <= 180, w.slug);
    assert.ok(w.maxDepthM > 0 && w.meanDepthM > 0 && w.meanDepthM <= w.maxDepthM, `${w.slug} depths`);
    assert.ok(w.story.length > 50, w.slug);
    for (const ref of [...(w.upstream || []), ...(w.downstream || [])]) {
      assert.ok(WATERS_BY_SLUG.has(ref), `${w.slug} references missing water ${ref}`);
    }
    if (w.scale === 'local') {
      assert.ok(w.distanceFromElSegundoKm <= 60, `local water too far: ${w.slug} (${w.distanceFromElSegundoKm} km)`);
    }
  }

  // Deepest point on Earth is Mariana Trench at 10,984 m
  const trench = getWaterBySlug('mariana-trench');
  assert.equal(trench.maxDepthM, 10984);

  // Nearest water to El Segundo is El Segundo Beach & Shelf
  assert.equal(nearestWater(33.919, -118.416).slug, 'el-segundo-shore');

  // Local watershed drops reference valid slugs
  for (const drop of LOCAL_WATERSHED_DROPS) {
    assert.ok(drop.stops.length >= 4);
    for (const slug of drop.waterSlugs) assert.ok(WATERS_BY_SLUG.has(slug), slug);
  }

  // Earth water budget sums close to 100%
  const sum = WATER_CYCLE_BUDGET.reduce((acc, b) => acc + b.percent, 0);
  assert.ok(sum > 99.5 && sum <= 100.1, `budget sum ${sum}`);
});

test('handleWaters merges weather, marine, GloFAS river discharge, and NOAA Buoy 46221', async () => {
  const marineCount = WATERS.filter((w) => w.marine).length;
  const riverCount = WATERS.filter((w) => w.river).length;

  const fetcher = async (url) => {
    const u = String(url);
    if (u.includes('ndbc.noaa.gov')) {
      const txt = [
        '#YY  MM DD hh mm WDIR WSPD GST  WVHT   DPD   APD MWD   PRES  ATMP  WTMP  DEWP  VIS PTDY  TIDE',
        '#yr  mo dy hr mn degT m/s  m/s     m   sec   sec degT   hPa  degC  degC  degC  nmi  hPa    ft',
        '2026 12 28 22 26  MM   MM   MM  1.40  14.0   8.2 268     MM    MM  19.5    MM   MM   MM    MM',
      ].join('\n');
      return new Response(txt, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
    if (u.includes('marine-api.open-meteo.com')) {
      return new Response(JSON.stringify(
        Array.from({ length: marineCount }, (_, i) => ({
          current: {
            wave_height: 1.1 + i * 0.1,
            wave_period: 10,
            wave_direction: 270,
            sea_surface_temperature: 15 + i * 0.5,
            ocean_current_velocity: 0.25,
            ocean_current_direction: 180,
          },
        })),
      ));
    }
    if (u.includes('flood-api.open-meteo.com')) {
      return new Response(JSON.stringify(
        Array.from({ length: riverCount }, (_, i) => ({
          daily: { time: ['2026-12-28'], river_discharge: [100 * (i + 1)], river_discharge_mean: [80 * (i + 1)] },
        })),
      ));
    }
    return new Response(JSON.stringify(
      WATERS.map((w, i) => ({
        timezone_abbreviation: 'UTC',
        current: {
          time: '2026-12-28T22:00',
          temperature_2m: 18,
          precipitation: i === 0 ? 1.2 : 0,
          rain: i === 0 ? 1.2 : 0,
          snowfall: 0,
          cloud_cover: 60,
          weather_code: i === 0 ? 61 : 2,
          wind_speed_10m: 14,
          wind_direction_10m: 250,
          is_day: 1,
        },
      })),
    ));
  };

  const res = await handleWaters(new Request('https://pointcast.xyz/api/waters'), {
    fetcher,
    clock: () => new Date('2026-12-28T22:40:00Z'),
  });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.count, 40);
  assert.equal(data.summary.rainingCount, 1);
  // Santa Monica Bay uses real NOAA Buoy 46221 reading (1.4 m @ 14 s, 19.5 C)
  assert.equal(data.live['santa-monica-bay'].marine.observedByBuoy, true);
  assert.equal(data.live['santa-monica-bay'].marine.waveHeightM, 1.4);
  assert.equal(data.live['santa-monica-bay'].marine.wavePeriodS, 14);
  assert.equal(data.live['santa-monica-bay'].marine.seaTempC, 19.5);
  // Rivers carry GloFAS discharge
  assert.ok(data.live['amazon-river'].river.dischargeM3s > 0);

  // Single-body query
  const one = await handleWaters(new Request('https://pointcast.xyz/api/waters?slug=lake-baikal'), {
    fetcher,
    clock: () => new Date('2026-12-28T22:40:00Z'),
  });
  assert.equal(one.status, 200);
  const oneData = await one.json();
  assert.equal(oneData.water.slug, 'lake-baikal');

  // Unknown slug -> 404, POST -> 405
  assert.equal((await handleWaters(new Request('https://pointcast.xyz/api/waters?slug=atlantis'), { fetcher })).status, 404);
  assert.equal((await handleWaters(new Request('https://pointcast.xyz/api/waters', { method: 'POST' }), { fetcher })).status, 405);
});
