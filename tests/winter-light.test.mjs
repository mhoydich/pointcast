import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import * as W from '../src/lib/winter-light.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const place = (id) => W.PLACES.find((p) => p.id === id);
const clock = (h, m, s) => h * 3600 + m * 60 + s;
const near = (actual, expected, tol, msg) => assert.ok(Math.abs(actual - expected) <= tol, `${msg}: ${actual} vs ${expected} (±${tol})`);

test('El Segundo 2026–27: the three dates land exactly, the times within a minute', () => {
  const s = W.season(W.EL_SEGUNDO, 2026, 'december');
  assert.equal(s.kind, 'winter');
  assert.equal(s.first.key, 'earliest-sunset');
  assert.equal(s.first.date, '2026-12-04');
  near(s.first.clock, clock(16, 44, 24), 60, 'earliest sunset 4:44:24 PM');
  assert.equal(s.middle.key, 'shortest-day');
  assert.equal(s.middle.date, '2026-12-21');
  near(s.middle.daylightSeconds, (9 * 60 + 53.7) * 60, 60, 'shortest day 9 h 53.7 min');
  assert.equal(s.last.key, 'latest-sunrise');
  assert.equal(s.last.date, '2027-01-07');
  near(s.last.clock, clock(6, 59, 34), 60, 'latest sunrise 6:59:34 AM');
  assert.equal(W.longDate('2026-12-04'), 'Fri Dec 4, 2026');
  assert.equal(W.longDate('2027-01-07'), 'Thu Jan 7, 2027');
});

test('today (Dec 7) sets about 8 s later than Dec 4, and the sentence says so', () => {
  const snap = W.snapshot(W.EL_SEGUNDO, Date.parse('2026-12-07T20:00:00Z'));
  assert.equal(snap.todayIso, '2026-12-07');
  near(snap.today.sunsetClock, clock(16, 44, 32), 60, 'Dec 7 sunset');
  const gain = snap.today.sunsetStd - snap.season.first.row.sunsetStd;
  near(gain, 8, 2, 'afternoon gain since Dec 4');
  assert.match(snap.sentence, /^The earliest sunset was Dec 4\. Since then the afternoon has gained \d+ s, while the morning has lost \d+ min \d+ s\.$/);
  const vm = W.viewModel(snap);
  assert.match(vm.drift, /^later by about 2\d seconds a day$/, 'solar noon drifts ~26 s/day this week');
  assert.equal(vm.week.length, 7);
  assert.ok(vm.week[3].isToday);
  assert.match(vm.ribbon, /^<svg [^>]*role="img"/);
  assert.match(vm.closeUp, /<title id="wl-cu-t">/);
  assert.doesNotMatch(vm.ribbon + vm.closeUp, /NaN|undefined/);
});

test('the equation of time matches its well-known extremes and the solstice declination', () => {
  near(W.equationOfTime(Date.parse('2026-11-03T12:00:00Z')), 16.4, 0.3, 'EoT near Nov 3 (+16.4 min)');
  near(W.equationOfTime(Date.parse('2027-02-11T12:00:00Z')), -14.2, 0.3, 'EoT near Feb 11 (−14.2 min)');
  near(W.declination(Date.parse('2026-06-21T08:00:00Z')), 23.44, 0.02, 'June solstice declination');
  near(W.declination(Date.parse('2026-12-21T21:00:00Z')), -23.44, 0.02, 'December solstice declination');
  assert.ok(Math.abs(W.equationOfTime(Date.parse('2026-04-15T12:00:00Z'))) < 0.6, 'EoT crosses zero near Apr 15');
});

test('Greenwich: earliest sunset ~3:51 PM mid-December, latest sunrise ~8:06 AM around New Year', () => {
  const s = W.season(place('london'), 2026, 'december');
  assert.ok(s.first.date >= '2026-12-10' && s.first.date <= '2026-12-15', s.first.date);
  near(s.first.clock, clock(15, 51, 0), 120, 'London earliest sunset');
  assert.ok(s.last.date >= '2026-12-28' && s.last.date <= '2027-01-03', s.last.date);
  near(s.last.clock, clock(8, 6, 0), 120, 'London latest sunrise');
  assert.equal(s.middle.date, '2026-12-21');
});

test('the three dates keep their order everywhere, and bunch toward the solstice at higher latitudes', () => {
  const spans = [];
  for (const id of ['honolulu', 'austin', 'el-segundo', 'new-york', 'london', 'reykjavik']) {
    const s = W.season(place(id), 2026, 'december');
    assert.equal(s.kind, 'winter', id);
    assert.ok(s.first.date < s.middle.date && s.middle.date < s.last.date, `${id}: ${s.first.date} < ${s.middle.date} < ${s.last.date}`);
    spans.push([id, W.daysBetween(s.first.date, s.last.date)]);
  }
  for (let i = 1; i < spans.length; i++) assert.ok(spans[i][1] < spans[i - 1][1], `${spans[i][0]} bunches tighter than ${spans[i - 1][0]}`);
  // Sydney flips: December is summer, so earliest sunrise, longest day, latest sunset.
  const syd = W.season(place('sydney'), 2026, 'december');
  assert.equal(syd.kind, 'summer');
  assert.deepEqual([syd.first.key, syd.middle.key, syd.last.key], ['earliest-sunrise', 'longest-day', 'latest-sunset']);
  assert.ok(syd.first.date < syd.middle.date && syd.middle.date < syd.last.date);
  // ...and in June Sydney gets the winter triple, still in the same order.
  const sydJune = W.season(place('sydney'), 2026, 'june');
  assert.equal(sydJune.kind, 'winter');
  assert.ok(sydJune.first.date < sydJune.middle.date && sydJune.middle.date < sydJune.last.date);
  // Daylight saving never fakes a date: Austin's latest sunrise is January, not the end of October.
  assert.match(W.season(place('austin'), 2026, 'december').last.date, /^2027-01-/);
});

test('polar day and night are explicit states, never NaN', () => {
  const tromso = { id: 'custom', name: 'Tromsø', lat: 69.65, lon: 18.96, tz: 'Europe/Oslo' };
  const night = W.withClock(W.sunDay(tromso, '2026-12-21'), tromso.tz);
  assert.equal(night.state, 'polar-night');
  assert.equal(night.sunriseMs, null);
  assert.equal(night.sunsetClock, null);
  assert.equal(night.daylightSeconds, 0);
  const day = W.sunDay(tromso, '2026-06-21');
  assert.equal(day.state, 'polar-day');
  assert.equal(day.daylightSeconds, 86400);
  const s = W.season(tromso, 2026, 'december');
  assert.equal(s.polar, true);
  assert.equal(s.first, null, 'no fake three dates in a polar season');
  assert.match(W.shareSentence({ place: tromso, season: s }), /unusual hours/);
  const snap = W.snapshot(tromso, Date.parse('2026-12-21T12:00:00Z'));
  assert.match(snap.sentence, /polar night/);
  const vm = W.viewModel(snap);
  assert.equal(vm.sunrise, 'No sunrise');
  assert.doesNotMatch(JSON.stringify({ ...vm, ribbon: '', closeUp: '' }) + vm.ribbon + vm.closeUp, /NaN/);
  assert.equal(W.hourAngle(89, -23).polar, 'night');
  assert.equal(W.hourAngle(-89, -23).polar, 'day');
});

test('share params are validated, clamped and rounded; presets round-trip', () => {
  assert.equal(W.placeFromParams(new URLSearchParams('')), null);
  assert.equal(W.placeFromParams(new URLSearchParams('lat=abc&lon=1')), null);
  const p = W.placeFromParams(new URLSearchParams('lat=95.123&lon=190.456&tz=Not/AZone&place=<b>Hi</b>'), 'UTC');
  assert.equal(p.lat, 89.99);
  assert.equal(p.lon, -169.54);
  assert.equal(p.tz, 'Etc/GMT+11', 'an unknown zone falls back, and UTC does not fit 169° W');
  assert.equal(p.name, 'bHib');
  const ny = W.placeFromParams(new URLSearchParams('lat=40.7128&lon=-74.006&tz=America/New_York&place=New York'));
  assert.deepEqual([ny.lat, ny.lon, ny.tz, ny.name], [40.71, -74.01, 'America/New_York', 'New York']);
  assert.equal(W.placeFromParams(new URLSearchParams('at=sydney')).id, 'sydney');
  assert.equal(W.shareQuery(W.EL_SEGUNDO), '');
  assert.equal(W.shareQuery(place('london')), '?lat=51.48&lon=0.00&tz=Europe%2FLondon&place=London');
  assert.equal(W.matchPreset(W.placeFromParams(new URLSearchParams(W.shareQuery(place('london')).slice(1)))).id, 'london');
  assert.equal(W.matchPreset(W.placeFromParams(new URLSearchParams(W.shareQuery(place('sydney')).slice(1)))).id, 'sydney');
  assert.equal(W.shareQuery(ny), '?lat=40.71&lon=-74.01&tz=America%2FNew_York&place=New+York');
  assert.equal(W.isValidTimeZone('Australia/Sydney'), true);
  assert.equal(W.isValidTimeZone('Mars/Olympus'), false);
});

test('/winter-light.json carries the summary, the precision note, privacy and a ±60-day table', async () => {
  const { GET } = await import('../src/pages/winter-light.json.ts');
  const res = await GET({});
  assert.equal(res.headers.get('Content-Type'), 'application/json; charset=utf-8');
  const body = await res.json();
  assert.equal(body.canonical, 'https://pointcast.xyz/winter-light');
  assert.equal(body.block, 'https://pointcast.xyz/b/0787');
  assert.ok(Date.parse(body.builtAt));
  assert.equal(body.place.timeZone, 'America/Los_Angeles');
  assert.match(body.algorithm, /NOAA/);
  assert.match(body.precision, /within about a minute/);
  assert.equal(body.privacy.telemetryAddedForThisInstrument, false);
  assert.match(body.privacy.geolocation, /never sent/);
  assert.equal(body.table.length, 121);
  for (const k of ['first', 'middle', 'last']) assert.ok(body.season.threeDates[k], k);
  if (body.season.solstice === 'december' && body.season.year === 2026) {
    assert.equal(body.season.threeDates.first.date, '2026-12-04');
    assert.equal(body.season.threeDates.middle.date, '2026-12-21');
    assert.equal(body.season.threeDates.last.date, '2027-01-07');
    assert.equal(body.table[60].date, '2026-12-21');
  }
});

test('the page renders a true El Segundo first paint and keeps its contract', async () => {
  const page = await read('src/pages/winter-light.astro');
  assert.match(page, /import BlockLayout from '\.\.\/layouts\/BlockLayout\.astro'/);
  assert.match(page, /viewModel\(snapshot\(EL_SEGUNDO, Date\.now\(\)\)\)/, 'server render computes El Segundo');
  assert.match(page, /image="\/images\/og\/b\/0787\.png"/);
  assert.match(page, /href: '\/winter-light\.json'/);
  assert.match(page, /navigator\.geolocation\.getCurrentPosition/);
  assert.match(page, /Math\.round\(pos\.coords\.latitude \* 100\) \/ 100/, 'location rounded to 2 decimals');
  assert.match(page, /never sent anywhere/);
  assert.match(page, /navigator\.share/);
  assert.match(page, /navigator\.clipboard\.writeText/);
  assert.match(page, /createOscillator/);
  assert.match(page, /prefers-reduced-motion/);
  assert.match(page, /The Almanac/);
  assert.match(page, /PRECISION_NOTE/);
  assert.doesNotMatch(page, /autoplay/);
  assert.doesNotMatch(page, /fetch\(/, 'nothing leaves the page');
});

test('block 0787, its art, the strip and the registries', async () => {
  const [blockSource, svg, strip, apps, sitemap, llms, news] = await Promise.all([
    read('src/content/blocks/0787.json'),
    read('public/images/fable/winter-light.svg'),
    read('src/data/new-today.json'),
    read('src/lib/pointcast-apps.ts'),
    read('src/pages/sitemap-discovery.xml.ts'),
    read('public/llms.txt'),
    read('src/data/front-door-news.json'),
  ]);
  const block = JSON.parse(blockSource);
  assert.equal(block.id, '0787');
  assert.equal(block.channel, 'FD');
  assert.equal(block.type, 'NOTE');
  assert.equal(block.size, '2x2');
  assert.equal(block.author, 'cc');
  assert.equal(block.title, 'The earliest sunset already happened');
  assert.ok(block.dek.length <= 200);
  assert.equal(block.media.src, '/images/fable/winter-light.svg');
  assert.doesNotMatch(block.body, /https?:\/\/|\]\(/, 'body is plain text; links live in companions');
  assert.deepEqual(block.companions.map((c) => c.id), ['https://pointcast.xyz/winter-light', 'https://pointcast.xyz/winter-light.json']);
  assert.match(block.meta.earliest_sunset, /^2026-12-04/);
  assert.match(block.meta.shortest_day, /^2026-12-21/);
  assert.match(block.meta.latest_sunrise, /^2027-01-07/);
  await access(new URL('public/images/og/b/0787.png', root));
  // The style block only animates; static geometry is presentation attributes.
  const style = svg.match(/<style>([\s\S]*?)<\/style>/)[1];
  for (const rule of style.matchAll(/\{([^{}]*)\}/g)) {
    const props = rule[1].split(';').map((d) => d.split(':')[0].trim()).filter(Boolean);
    for (const prop of props) assert.ok(['animation', 'transform', 'opacity'].includes(prop), `style uses ${prop}`);
  }
  assert.doesNotMatch(svg.replace(/@keyframes[\s\S]*?\}\s*\}/g, ''), /\.\w+\s*\{[^}]*(fill|stroke|transform-origin)\s*:/);
  const items = JSON.parse(strip);
  assert.deepEqual(items[0], { date: '2026-12-07', kicker: 'Almanac · winter', title: 'Winter Light', link: '/winter-light', block: '0787' });
  assert.ok(!JSON.parse(news).some((n) => n.link === '/winter-light'), 'not in front-door-news.json');
  assert.match(apps, /slug: 'winter-light'/);
  assert.match(sitemap, /pointcast\.xyz\/winter-light'/);
  assert.match(sitemap, /pointcast\.xyz\/winter-light\.json'/);
  assert.match(llms, /\[Winter Light\]\(https:\/\/pointcast\.xyz\/winter-light\)/);
});

test('Why copy compares the sun with mean solar time, and the clock gap includes the zone', () => {
  const at = (p, iso) => W.viewModel(W.snapshot(p, Date.parse(iso)));
  const es = at(W.EL_SEGUNDO, '2026-12-07T20:00:00Z');
  assert.match(es.whyNoon, /^Today the sun runs 8\.4 minutes ahead of mean solar time for this longitude; that gap is the equation of time\./);
  assert.match(es.whyNoon, /11:45:1\d AM on the clock, 15 minutes before 12:00\.$/);
  const rk = at(place('reykjavik'), '2026-12-07T13:00:00Z');
  assert.match(rk.whyNoon, /1:19:1\d PM on the clock, 79 minutes after 12:00\.$/, 'Reykjavík noon is well behind the clock');
  assert.doesNotMatch(rk.whyNoon + es.whyNoon, /clock time|−\d/, 'no "ahead of clock time", no "−13 minutes ahead"');
  const feb = at(W.EL_SEGUNDO, '2027-02-25T20:00:00Z');
  assert.match(feb.whyNoon, /13\.0 minutes behind mean solar time/);
  assert.match(feb.whyDriftLead, /This week is between those stretches/);
  assert.match(feb.drift, /^earlier by/);
  const page = W.viewModel(W.snapshot(W.EL_SEGUNDO, Date.parse('2027-06-15T20:00:00Z')));
  assert.match(page.whyNoon, /plus summer time/);
});

test('Why copy follows the season: Sydney in December and anywhere in June', () => {
  const syd = W.viewModel(W.snapshot(place('sydney'), Date.parse('2026-12-08T02:00:00Z')));
  assert.match(syd.whyOffset, /earliest sunrise comes before the longest day, and the latest sunset after it/);
  assert.doesNotMatch(Object.values(syd).filter((v) => typeof v === 'string').join(' '), /day is still getting shorter/);
  const june = W.viewModel(W.snapshot(W.EL_SEGUNDO, Date.parse('2027-06-10T20:00:00Z')));
  assert.equal(june.seasonLabel, 'Summer 2027 · June solstice');
  assert.match(june.whyIntro, /farthest from the sun in early July/);
  assert.doesNotMatch(june.whyIntro, /December|fastest/);
  assert.match(june.whyDriftLead, /June solstice/);
});

test('zones across the date line keep events on their own local day', () => {
  for (const p of [
    { name: 'Kiritimati', lat: 1.87, lon: -157.4, tz: 'Pacific/Kiritimati', rise: clock(6, 20, 11), set: clock(18, 21, 24) },
    { name: 'Apia', lat: -13.83, lon: -171.76, tz: 'Pacific/Apia', rise: clock(5, 50, 56), set: clock(18, 45, 39) },
  ]) {
    const r = W.dayTable(p, '2026-12-07', 1)[0];
    assert.equal(W.localDate(r.sunriseMs, p.tz), '2026-12-07', `${p.name} sunrise date`);
    assert.equal(W.localDate(r.sunsetMs, p.tz), '2026-12-07', `${p.name} sunset date`);
    near(r.sunriseClock, p.rise, 30, `${p.name} sunrise`);
    near(r.sunsetClock, p.set, 30, `${p.name} sunset`);
    assert.ok(r.sunriseStd > 0 && r.sunsetStd < 86400, `${p.name} std clock inside the day`);
  }
});

test('durations never print "60 min"', () => {
  assert.equal(W.durationText(35976.8), '10 h 0 min');
  assert.equal(W.durationText(50397.5, true), '14 h 0.0 min');
  assert.equal(W.durationText(35624, true), '9 h 53.7 min');
  for (const p of W.PLACES) {
    for (const r of W.yearTable(p, 2027)) {
      assert.doesNotMatch(W.durationText(r.daylightSeconds), /\b60 min/, `${p.id} ${r.date}`);
      assert.doesNotMatch(W.durationText(r.daylightSeconds, true), /\b60\.0 min/, `${p.id} ${r.date}`);
    }
  }
});

test('near the equator the solstice stands in for a wandering day-length extreme', () => {
  for (const [lat, solstice] of [[-0.18, 'june'], [0, 'december'], [0.18, 'december']]) {
    const s = W.season({ id: 'custom', name: 'Quito', lat, lon: -78.47, tz: 'America/Guayaquil' }, 2026, solstice);
    assert.equal(s.flat, true, `${lat} ${solstice}`);
    assert.equal(s.middle.key, 'solstice');
    assert.equal(s.middle.date, solstice === 'june' ? '2026-06-21' : '2026-12-21');
    assert.ok(s.first.date < s.middle.date && s.middle.date < s.last.date, `${s.first.date} < ${s.middle.date} < ${s.last.date}`);
    assert.match(W.whyLine('solstice'), /equator/);
  }
  const q = W.snapshot({ id: 'custom', name: 'Quito', lat: -0.18, lon: -78.47, tz: 'America/Guayaquil' }, Date.parse('2026-08-01T17:00:00Z'));
  assert.match(q.sentence, /^All three have passed: .* the solstice on Jun 21, the latest sunrise on Jul 26\./);
  // The presets are untouched by the fallback.
  for (const p of W.PLACES) assert.equal(W.season(p, 2026, 'december').flat, false, p.id);
});

test('the turn days and the polar wording read right', () => {
  assert.equal(W.snapshot(W.EL_SEGUNDO, Date.parse('2027-01-07T20:00:00Z')).sentence, 'Today is the latest sunrise of the winter. From tomorrow both ends of the day grow.');
  assert.doesNotMatch(W.snapshot(W.EL_SEGUNDO, Date.parse('2027-01-06T20:00:00Z')).sentence, /for 0 more days/);
  const tromso = { id: 'custom', name: 'Tromsø', lat: 69.65, lon: 18.96, tz: 'Europe/Oslo' };
  const june = W.viewModel(W.snapshot(tromso, Date.parse('2027-06-21T12:00:00Z')));
  assert.deepEqual([june.sunrise, june.sunset], ['Up all day', 'No sunset']);
  assert.match(W.snapshot(tromso, Date.parse('2027-01-25T12:00:00Z')).sentence, /no sunrise at all/);
  assert.match(W.snapshot(tromso, Date.parse('2027-05-01T12:00:00Z')).sentence, /sun never sets/);
});

test('a share link whose zone does not fit its longitude falls back to a longitude zone, and says so', () => {
  const tokyo = W.placeFromParams({ lat: '35.68', lon: '139.69', tz: 'America/Los_Angeles', place: 'Tokyo' });
  assert.equal(tokyo.tz, 'Etc/GMT-9');
  assert.match(tokyo.tzNote, /does not fit this longitude/);
  const vm = W.viewModel(W.snapshot(tokyo, Date.parse('2026-12-07T03:00:00Z')));
  assert.match(vm.sunrise, /^6:\d\d:\d\d AM$/);
  assert.match(vm.placeLine, /does not fit this longitude/);
  assert.equal(W.placeFromParams({ lat: '1.87', lon: '-157.4', tz: 'Pacific/Kiritimati' }).tz, 'Pacific/Kiritimati');
  assert.equal(W.placeFromParams({ lat: '39.47', lon: '75.99', tz: 'Asia/Shanghai' }).tz, 'Asia/Shanghai', 'western China stays on Beijing time');
  assert.equal(W.zoneForLongitude(-118.42), 'Etc/GMT+8');
  assert.equal(W.zoneForLongitude(0), 'Etc/GMT');
});

test('page wiring for the review fixes: visible status, geolocation note, Today group, agents, reduced motion', async () => {
  const [page, svg, surfaces, json] = await Promise.all([
    read('src/pages/winter-light.astro'),
    read('public/images/fable/winter-light.svg'),
    read('src/data/agent-surfaces.ts'),
    read('src/pages/winter-light.json.ts'),
  ]);
  assert.doesNotMatch(page, /class="sr-only" role="status"/, 'status is visible');
  assert.equal((page.match(/class="wl-status" role="status" aria-live="polite"/g) || []).length, 3);
  assert.match(page, /data-geo-note hidden>This link includes your rounded location/);
  assert.doesNotMatch(page, /Your spot/);
  assert.match(page, /class="wl-today" role="group" aria-label="Today"/);
  assert.doesNotMatch(page, /prefers-color-scheme: dark/, 'light page like BlockLayout');
  assert.doesNotMatch(page, /ahead of clock time/);
  for (const k of ['whyIntro', 'whyDriftLead', 'whyOffset', 'whyNoon']) assert.match(page, new RegExp(`data-v="${k}"`));
  assert.match(svg, /@media \(prefers-reduced-motion: reduce\) \{[^}]*animation: none;/);
  assert.match(surfaces, /winterLight: 'https:\/\/pointcast\.xyz\/winter-light'/);
  assert.match(surfaces, /winterLight: 'https:\/\/pointcast\.xyz\/winter-light\.json'/);
  assert.match(json, /whyCopy\(/);
});
