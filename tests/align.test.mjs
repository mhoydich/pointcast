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
  buildSolarIcs,
  buildSolsticeIcs,
  compass16,
  lunarPhase,
  normDeg,
  seasonalGatherings,
  seasonalTurn,
  solarPosition,
  solarSchedule,
  subsolarPoint,
  terminatorCurve,
} from '../public/align/astro.mjs';
import { watershedEcology } from '../public/align/ecology.mjs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
import { needsTrailingSlash } from '../src/lib/relative-page.mjs';

const root = join(import.meta.dirname, '..');

test('solarPosition computes accurate equinox/solstice horizon azimuths and sky phases', () => {
  const eqNoon = solarPosition(0, 0, new Date('2026-03-20T12:07:00Z'));
  assert.ok(eqNoon.elevationDeg > 80, `expected high noon sun, got ${eqNoon.elevationDeg}`);
  assert.equal(eqNoon.skyPhase, 'day');
  assert.ok(Math.abs(eqNoon.sunriseAzimuthDeg - 90) < 1.5, `equinox sunrise near 90°E, got ${eqNoon.sunriseAzimuthDeg}`);
  assert.ok(Math.abs(eqNoon.sunsetAzimuthDeg - 270) < 1.5, `equinox sunset near 270°W, got ${eqNoon.sunsetAzimuthDeg}`);

  const eqMid = solarPosition(0, 180, new Date('2026-03-20T12:07:00Z'));
  assert.ok(eqMid.elevationDeg < -80);
  assert.equal(eqMid.skyPhase, 'night');

  const june = solarPosition(36.06, -107.96, new Date('2026-06-21T18:00:00Z'));
  assert.ok(june.sunriseAzimuthDeg < 66 && june.sunriseAzimuthDeg > 55, `June sunrise az ${june.sunriseAzimuthDeg}`);
  assert.ok(june.sunsetAzimuthDeg > 294 && june.sunsetAzimuthDeg < 305, `June sunset az ${june.sunsetAzimuthDeg}`);
  assert.ok(june.daylightHours > 14, `June daylight ${june.daylightHours}`);

  const dec = solarPosition(36.06, -107.96, new Date('2026-12-21T18:00:00Z'));
  assert.ok(dec.sunriseAzimuthDeg > 115 && dec.sunriseAzimuthDeg < 125, `Dec sunrise az ${dec.sunriseAzimuthDeg}`);
  assert.ok(dec.sunsetAzimuthDeg > 235 && dec.sunsetAzimuthDeg < 245, `Dec sunset az ${dec.sunsetAzimuthDeg}`);
  assert.ok(dec.daylightHours < 10, `Dec daylight ${dec.daylightHours}`);
});

test('solarSchedule, subsolarPoint, terminatorCurve, and .ics exports are accurate', () => {
  // El Segundo on Dec 29 2026 at 18:00 UTC (10:00 AM PST): bells strictly ordered
  const dMorning = new Date('2026-12-29T18:00:00Z');
  const sched = solarSchedule(33.919, -118.416, dMorning);
  assert.equal(sched.polarMode, 'normal');
  assert.ok(sched.civilDawnMs < sched.sunriseMs);
  assert.ok(sched.sunriseMs < sched.solarNoonMs);
  assert.ok(sched.solarNoonMs < sched.sunsetMs);
  assert.ok(sched.sunsetMs < sched.civilDuskMs);
  assert.equal(sched.nextBell.id, 'noon');
  assert.ok(sched.nextBell.atMs > dMorning.getTime());

  // After civil dusk in El Segundo (03:00 UTC Dec 30 = 7:00 PM PST Dec 29): rolls to next day's Civil Dawn
  const dNight = new Date('2026-12-30T03:00:00Z');
  const nightSched = solarSchedule(33.919, -118.416, dNight);
  assert.equal(nightSched.nextBell.id, 'dawn');
  assert.ok(nightSched.nextBell.atMs > dNight.getTime());

  // Subsolar point at 18:00 UTC on June solstice: ~+23.4N, ~-90W
  const subJune = subsolarPoint(new Date('2026-06-21T18:00:00Z'));
  assert.ok(subJune.lat > 22.5 && subJune.lat < 24, `June subsolar lat ${subJune.lat}`);
  assert.ok(subJune.lon < -85 && subJune.lon > -95, `June subsolar lon ${subJune.lon}`);

  // Terminator curve covers -180..+180 cleanly
  const curve = terminatorCurve(new Date('2026-12-29T18:00:00Z'), 5);
  assert.equal(curve[0].lon, -180);
  assert.equal(curve[curve.length - 1].lon, 180);
  for (const pt of curve) {
    assert.ok(Number.isFinite(pt.lat) && pt.lat >= -90 && pt.lat <= 90);
  }

  // Seasonal gatherings return 4 strictly increasing astronomical turns
  const gatherings = seasonalGatherings(new Date('2026-12-29T18:00:00Z'));
  assert.equal(gatherings.length, 4);
  assert.equal(gatherings[0].name, 'Vernal Equinox');
  for (let i = 1; i < gatherings.length; i++) {
    assert.ok(gatherings[i].ms > gatherings[i - 1].ms);
  }

  // RFC 5545 .ics exports
  const solarIcs = buildSolarIcs(33.919, -118.416, 'El Segundo', 7, dMorning);
  assert.ok(solarIcs.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(solarIcs.includes('END:VCALENDAR'));
  assert.ok((solarIcs.match(/BEGIN:VEVENT/g) || []).length >= 12);

  const solIcs = buildSolsticeIcs(dMorning);
  assert.equal((solIcs.match(/BEGIN:VEVENT/g) || []).length, 4);
  assert.ok(solIcs.includes('https://pointcast.xyz/align/#view=horizon'));
});

test('lunarPhase, seasonalTurn, bearingBetween, angular helpers, and watershedEcology are exact', () => {
  const nm = lunarPhase(new Date('2000-01-06T18:14:00Z'));
  assert.equal(nm.name, 'New Moon');
  assert.equal(nm.illuminationPct, 0);
  assert.equal(nm.dayNumber, 1);

  const fm = lunarPhase(new Date(Date.UTC(2000, 0, 6, 18, 14, 0) + 14.765 * 86400000));
  assert.equal(fm.name, 'Full Moon');
  assert.equal(fm.illuminationPct, 100);

  const turn = seasonalTurn(new Date('2026-12-28T23:00:00Z'));
  assert.equal(turn.nextName, 'Vernal Equinox');
  assert.ok(turn.daysUntil >= 75 && turn.daysUntil <= 90, `got ${turn.daysUntil}`);

  assert.ok(Math.abs(bearingBetween(0, 0, 0, 10) - 90) < 0.01);
  assert.ok(Math.abs(bearingBetween(0, 0, 10, 0) - 0) < 0.01);
  const esToBay = bearingBetween(33.919, -118.416, 33.855, -118.634);
  assert.ok(esToBay > 240 && esToBay < 260, `El Segundo -> Santa Monica Bay WSW, got ${esToBay}`);

  assert.equal(normDeg(-30), 330);
  assert.equal(angleDiff(358, 2), -4);
  assert.equal(angleDiff(2, 358), 4);
  assert.equal(compass16(0), 'N');
  assert.equal(compass16(90), 'E');
  assert.equal(compass16(251), 'WSW');

  // Hemisphere-aware watershed ecology for every anchor place + custom fallback
  const decDate = new Date('2026-12-29T18:00:00Z');
  const esEco = watershedEcology('el-segundo', 33.919, 'Santa Monica Bay', decDate);
  const sydEco = watershedEcology('sydney', -33.869, 'Coral Sea', decDate);
  assert.equal(esEco.seasonLabel, 'Winter');
  assert.equal(sydEco.seasonLabel, 'Summer');
  for (const p of ANCHOR_PLACES) {
    const eco = watershedEcology(p.id, p.lat, p.waterName, decDate);
    assert.ok(eco.watershed && eco.note.length > 20, p.id);
    assert.ok(eco.stewards.length >= 1 && eco.stewards[0].url.startsWith('https://'), p.id);
  }
  const customEco = watershedEcology('__custom__', 45, 'Columbia River', decDate);
  assert.equal(customEco.watershed, 'Columbia River');
});

test('Align catalog, PWA manifest, service worker, standalone room invariants, and block 0810 hold', () => {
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
  assert.ok(html.includes('paneHorizon'), 'includes Horizon terminator & silent gathering panel');

  const sw = readFileSync(join(root, 'public/align/sw.js'), 'utf8');
  assert.ok(sw.includes('/align/globe.mjs') && sw.includes('/align/ecology.mjs'));
  assert.ok(sw.includes("startsWith('/api/')"), 'service worker must never cache /api/');

  const manifest = JSON.parse(readFileSync(join(root, 'public/align/manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.start_url, '/align/');
  assert.equal(manifest.display, 'standalone');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons[0].src === '/align/icon.svg');

  const block = JSON.parse(readFileSync(join(root, 'src/content/blocks/0810.json'), 'utf8'));
  assert.equal(block.id, '0810');
  assert.equal(block.external.url, 'https://pointcast.xyz/align/');
  assert.ok(block.author && block.source);
});
