import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  ANCHOR_PLACES,
  PRACTICES,
  SIX_DIRECTIONS,
  angleDiff,
  bearingBetween,
  compass16,
  lunarPhase,
  normDeg,
  seasonalTurn,
  solarPosition,
} from '../public/align/astro.mjs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
import { needsTrailingSlash } from '../src/lib/relative-page.mjs';

const root = join(import.meta.dirname, '..');

test('solarPosition computes accurate equinox/solstice horizon azimuths and sky phases', () => {
  // March equinox at equator, solar noon (~12:07 UTC) and midnight
  const eqNoon = solarPosition(0, 0, new Date('2026-03-20T12:07:00Z'));
  assert.ok(eqNoon.elevationDeg > 80, `expected high noon sun, got ${eqNoon.elevationDeg}`);
  assert.equal(eqNoon.skyPhase, 'day');
  assert.ok(Math.abs(eqNoon.sunriseAzimuthDeg - 90) < 1.5, `equinox sunrise near 90°E, got ${eqNoon.sunriseAzimuthDeg}`);
  assert.ok(Math.abs(eqNoon.sunsetAzimuthDeg - 270) < 1.5, `equinox sunset near 270°W, got ${eqNoon.sunsetAzimuthDeg}`);

  const eqMid = solarPosition(0, 180, new Date('2026-03-20T12:07:00Z'));
  assert.ok(eqMid.elevationDeg < -80);
  assert.equal(eqMid.skyPhase, 'night');

  // June solstice at Chaco Basin (36°N): sunrise well north of East (< 70°), long daylight (> 14h)
  const june = solarPosition(36.06, -107.96, new Date('2026-06-21T18:00:00Z'));
  assert.ok(june.sunriseAzimuthDeg < 66 && june.sunriseAzimuthDeg > 55, `June sunrise az ${june.sunriseAzimuthDeg}`);
  assert.ok(june.sunsetAzimuthDeg > 294 && june.sunsetAzimuthDeg < 305, `June sunset az ${june.sunsetAzimuthDeg}`);
  assert.ok(june.daylightHours > 14, `June daylight ${june.daylightHours}`);

  // December solstice at Chaco Basin: sunrise well south of East (> 115°), shorter daylight (< 10h)
  const dec = solarPosition(36.06, -107.96, new Date('2026-12-21T18:00:00Z'));
  assert.ok(dec.sunriseAzimuthDeg > 115 && dec.sunriseAzimuthDeg < 125, `Dec sunrise az ${dec.sunriseAzimuthDeg}`);
  assert.ok(dec.sunsetAzimuthDeg > 235 && dec.sunsetAzimuthDeg < 245, `Dec sunset az ${dec.sunsetAzimuthDeg}`);
  assert.ok(dec.daylightHours < 10, `Dec daylight ${dec.daylightHours}`);
});

test('lunarPhase, seasonalTurn, bearingBetween, and angular helpers are exact', () => {
  // Reference New Moon epoch
  const nm = lunarPhase(new Date('2000-01-06T18:14:00Z'));
  assert.equal(nm.name, 'New Moon');
  assert.equal(nm.illuminationPct, 0);
  assert.equal(nm.dayNumber, 1);

  // Half synodic month later -> Full Moon
  const fm = lunarPhase(new Date(Date.UTC(2000, 0, 6, 18, 14, 0) + 14.765 * 86400000));
  assert.equal(fm.name, 'Full Moon');
  assert.equal(fm.illuminationPct, 100);

  // Seasonal turn always yields a valid upcoming solstice or equinox
  const turn = seasonalTurn(new Date('2026-12-28T23:00:00Z'));
  assert.equal(turn.nextName, 'Vernal Equinox');
  assert.ok(turn.daysUntil >= 75 && turn.daysUntil <= 90, `got ${turn.daysUntil}`);

  // Bearing sanity
  assert.ok(Math.abs(bearingBetween(0, 0, 0, 10) - 90) < 0.01);
  assert.ok(Math.abs(bearingBetween(0, 0, 10, 0) - 0) < 0.01);
  const esToBay = bearingBetween(33.919, -118.416, 33.855, -118.634);
  assert.ok(esToBay > 240 && esToBay < 260, `El Segundo -> Santa Monica Bay WSW, got ${esToBay}`);

  // Angle wraparound
  assert.equal(normDeg(-30), 330);
  assert.equal(angleDiff(358, 2), -4);
  assert.equal(angleDiff(2, 358), 4);
  assert.equal(compass16(0), 'N');
  assert.equal(compass16(90), 'E');
  assert.equal(compass16(251), 'WSW');
});

test('Align catalog, PWA manifest, standalone room invariants, and block 0810 hold', () => {
  assert.equal(ANCHOR_PLACES.length, 14);
  assert.equal(new Set(ANCHOR_PLACES.map((p) => p.id)).size, 14);
  for (const p of ANCHOR_PLACES) {
    assert.ok(p.lat >= -90 && p.lat <= 90 && p.lon >= -180 && p.lon <= 180, p.id);
    assert.ok(p.waterName && p.waterSlug, p.id);
  }

  assert.equal(PRACTICES.length, 4);
  assert.equal(SIX_DIRECTIONS.length, 7);
  assert.deepEqual(SIX_DIRECTIONS.map((d) => d.id), ['east', 'south', 'west', 'north', 'below', 'above', 'center']);

  assert.equal(isStandaloneStaticRoom('/align'), true);
  assert.equal(isStandaloneStaticRoom('/align/'), true);
  assert.equal(isStandaloneStaticRoom('/align/align.mjs'), true);
  assert.equal(isStandaloneStaticRoom('/aligned'), false);

  const html = readFileSync(join(root, 'public/align/index.html'), 'utf8');
  assert.equal(needsTrailingSlash(html), false, '/align/index.html must use root-relative assets');
  assert.ok(html.includes('/align/manifest.webmanifest'), 'links web manifest');
  assert.ok(html.includes('First Principles'), 'includes First Principles drawer');

  const manifest = JSON.parse(readFileSync(join(root, 'public/align/manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.start_url, '/align/');
  assert.equal(manifest.display, 'standalone');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons[0].src === '/align/icon.svg');

  const block = JSON.parse(readFileSync(join(root, 'src/content/blocks/0810.json'), 'utf8'));
  assert.equal(block.id, '0810');
  assert.equal(block.external.url, 'https://pointcast.xyz/align/');
  assert.ok(block.author && block.source);
});
