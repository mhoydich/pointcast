// /pray/seven/: seven shrines, from first light to night. These checks hold what the pages say about
// themselves: nothing sent, one thing stored, real falling, real stars, and a way through each room to its end.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { promisify } from 'node:util';
import { LOOK, page } from '../scripts/pray-seven-pages.mjs';

const root = new URL('../', import.meta.url), dir = new URL('public/pray/seven/', root);
const read = (p) => readFileSync(new URL(p, dir), 'utf8');
const ROOMS = ['wait', 'look', 'let-go', 'mend', 'ask', 'write', 'give'];
const words = Object.fromEntries(await Promise.all(ROOMS.map(async (r) => [r, (await import(new URL(r + '/words.js', dir).href)).default])));
const code = Object.fromEntries(['seven.js', ...ROOMS.flatMap((r) => readdirSync(new URL(r + '/', dir)).filter((f) => f.endsWith('.js')).map((f) => r + '/' + f))].map((f) => [f, read(f)]));
const near = (a, b, d, m) => assert.ok(Math.abs(a - b) <= d, `${m}: ${a}, wanted ${b}`);

test('seven rooms in the order the light goes, and every page says what its words file says', () => {
  assert.deepEqual(Object.keys(LOOK), ROOMS);
  const order = [...code['seven.js'].match(/ORDER = (\[\[.*?\]\]);/)[1].matchAll(/\['([a-z-]+)', '([^']+)'\]/g)];
  assert.deepEqual(order.map((m) => m[1]), ROOMS);
  assert.deepEqual(order.map((m) => m[2]), ROOMS.map((r) => words[r].title));
  const index = read('index.html');
  assert.deepEqual([...index.matchAll(/<li id="([a-z-]+)"[^>]*><a href="([a-z-]+)\/">/g)].map((m) => m[2]), ROOMS);
  for (const r of ROOMS) {
    assert.equal(read(r + '/index.html'), page(r, words[r]), r + ': run node scripts/pray-seven-pages.mjs');
    assert.ok(index.includes('<b>' + words[r].title + '</b><i>' + words[r].hour + '</i>'), r);
  }
});

test('each page is whole, and everything it asks for is in the folder', () => {
  for (const p of ['index.html', ...ROOMS.map((r) => r + '/index.html')]) {
    const html = read(p), base = new URL(p, dir);
    assert.match(html, /<html lang="en">/, p);
    assert.match(html, /<title>[^<]+ · PointCast<\/title>/, p);
    assert.match(html, /<link rel="canonical" href="https:\/\/pointcast\.xyz\/pray\/seven\/([a-z-]+\/)?">/, p);
    assert.ok(html.includes('<meta name="referrer" content="strict-origin">'), p);
    for (const k of ['og:title', 'og:description', 'og:image:alt']) assert.match(html, new RegExp(`<meta property="${k}" content="[^"]+">`), p);
    const card = html.match(/<meta property="og:image" content="https:\/\/pointcast\.xyz\/pray\/seven\/(media\/[a-z-]+\.jpg)">/);
    assert.ok(card && existsSync(new URL(card[1], dir)), p + ': share card');
    for (const m of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
      if (/^(data:|https:\/\/)/.test(m[1])) continue;
      const to = new URL(m[1], base); assert.ok(to.pathname.includes('/public/pray/'), p + ': ' + m[1]);
      assert.ok(existsSync(to.pathname.endsWith('/') ? new URL('index.html', to) : to), p + ': ' + m[1]);
    }
  }
  for (const [f, js] of Object.entries(code)) for (const m of js.matchAll(/^import .*? from '([^']+)';/gm)) assert.ok(m[1].startsWith('.') && existsSync(new URL(m[1], new URL(f, dir))), f + ': ' + m[1]);
});

test('nothing sent, one thing kept, and words only ever go in as words', () => {
  const all = Object.values(code).join('\n') + read('index.html');
  assert.doesNotMatch(all, /\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|sessionStorage|document\.cookie|indexedDB|importScripts|new Worker|\beval\(|new Function/);
  assert.doesNotMatch(all, /innerHTML|outerHTML|insertAdjacentHTML|document\.write/);
  assert.deepEqual([...all.matchAll(/localStorage\.(\w+)\(([^,)]+)/g)].map((m) => m[1] + ' ' + m[2]).sort(), ['getItem KEY', 'setItem KEY']);
  assert.match(code['seven.js'], /const KEY = 'seven-shrines-sound'/);
  // the only outside addresses are the sources in each About panel
  for (const [f, js] of Object.entries(code)) if (!f.endsWith('words.js')) assert.doesNotMatch(js.replace(/\/\/.*$/gm, ''), /https?:\/\//, f);
  for (const r of ROOMS) for (const [name, url] of words[r].about.sources) { assert.ok(name.length > 3, r); assert.equal(new URL(url).protocol, 'https:', r); }
  assert.match(words.look.about.text.join(' '), /Never look at the sun itself/);
});

test('the frame: a picture that changes size is drawn again before anybody sees it, and a page that only half arrives says so', () => {
  const frame = read('seven.js').match(/function frame\(ms\) \{[\s\S]*?\n  \}/)[0];
  assert.ok(frame.includes('pace(real)') && frame.indexOf('pace(real)') < frame.indexOf('scene.draw()'), 'resizing a canvas wipes it, so size first and draw after');
  for (const r of ROOMS) assert.match(read(r + '/index.html'), /<script type="module" onerror="[^"]*didn’t arrive[^"]*Try again/, r);
});
test('sound starts with a touch, and stops when you leave', () => {
  assert.equal((code['seven.js'].match(/new \(window\.AudioContext/g) || []).length, 1);
  assert.match(code['seven.js'], /document\.hidden\) \{ running = false; audio\?\.suspend/);
  for (const r of ROOMS) assert.doesNotMatch(read(r + '/index.html') + code[r + '/scene.js'], /autoplay|new AudioContext/, r);
  // It looks like it does nothing, and taking it out once made Let go nearly 4 dB louder: the echo's noise comes from one seeded list, and every room was tuned with this one drawn first.
  assert.match(code['seven.js'], /\n  sound\.room\(\);[^\n]*\n  return sound;\n/, 'the frame asks for a room before the scene does'); assert.match(code['seven.js'], /let s = 22222;/);
});

test('ask: the stone falls the way a stone falls', async () => {
  const { fallen, until } = await import(new URL('ask/scene.js', dir).href);
  for (const h of [24, 40, 57, 74, 391]) near(fallen(until(h)), h, .001, 'there and back');
  near(until(1), Math.sqrt(2 / 9.81), .01, 'one metre is too short for the air to matter');
  assert.ok(until(391) > Math.sqrt(2 * 391 / 9.81), 'the air slows it down');
  // "Multiply that by itself, then by four" is the advice in the panel
  for (const h of [24, 40, 57, 74]) { const t = until(h) + h / 343; near(4 * t * t / h, 1, .13, h + ' m by the rule of thumb'); }
  assert.ok(until(391) + 391 / 343 > 10, 'and more than ten seconds at Woodingdean');
});

test('look: the moon crosses once, and covers all of it', async () => {
  const { moonAt, showing } = await import(new URL('look/scene.js', dir).href);
  assert.equal(showing(0), 1); assert.equal(showing(1), 0); assert.equal(showing(2), 1);
  let was = 0; for (let t = 0; t < 200; t += .5) { const m = moonAt(t); assert.ok(m >= was - 1e-9 && m <= 2, 'forward only, at ' + t); was = m; near(showing(m), showing(2 - m), 1e-9, 'the same going as coming'); }
  assert.ok(showing(moonAt(112)) < .001);
});

test('write: says how long it took, and the smoke never runs away', async () => {
  const { spell } = await import(new URL('write/words.js', dir).href);
  assert.equal(spell(70), 'one minute and ten seconds'); assert.equal(spell(157), 'two minutes and forty seconds'); assert.equal(spell(240), 'four minutes');
  const { default: smoke } = await import(new URL('write/smoke.js', dir).href);
  let sent = null; const gl = new Proxy({}, { get: (_, k) => (typeof k === 'string' && k === k.toUpperCase() ? 1 : k === 'bufferSubData' ? (a, b, data, c, n) => { sent = data.subarray(0, n); } : () => ({})) });
  const s = smoke(gl, 1), to = { bind() {} }, m = { sx: 1, sy: 1, ox: 0, oy: 0, px: 400 }; s.shape(1.2, .6);
  for (let i = 0; i < 60 * 40; i++) { s.tick(1 / 60, .5 * Math.sin(i / 300), .1, i < 60 * 24 ? 1 : 0); if (i === 1200) s.push(.1, .6, .4, .1); if (i % 240 !== 239) continue; sent = null; s.draw(to, m); if (sent) assert.ok(sent.every(Number.isFinite), 'all numbers at ' + i); if (i > 60 * 8 && i < 60 * 24) { assert.ok(sent.length > 6 * 1000, 'there is smoke'); let far = 0; for (let k = 0; k < sent.length; k += 6) far = Math.max(far, Math.abs(sent[k])); assert.ok(far < 2.2, 'and it stays in the room: ' + far); } }
  sent = null; s.draw(to, m); assert.equal(sent, null, 'once the ember is out, it clears');
});

test('give: the stars are where they are, and a link carries them and nothing else', async () => {
  const D = Math.PI / 180, { ra, dec, mag, COUNT, NAMES } = await import(new URL('give/stars.js', dir).href), sky = await import(new URL('give/sky.js', dir).href);
  assert.equal(COUNT, 5044); assert.ok(read('../../llms.txt').includes('5,044 real stars'));
  const find = (n) => +Object.keys(NAMES).find((k) => NAMES[k] === n), polaris = find('Polaris'), la = { lat: 34.05, lon: -118.24 };
  for (const h of [0, 5, 11, 17]) { const t = sky.turn(Date.UTC(2026, 11, 26, h), la.lon), p = sky.altaz(ra[polaris], dec[polaris], la.lat, t); near(p.alt / D, la.lat, 1, 'the pole star is as high as you are north'); assert.equal(sky.wind(p.az), 'north'); }
  // Orion's Rigel crosses due south over Los Angeles late on Christmas evening
  const rigel = find('Rigel'), due = Date.UTC(2026, 11, 26, 6, 48), r = sky.altaz(ra[rigel], dec[rigel], la.lat, sky.turn(due, la.lon)); near(r.az / D, 180, 3, 'due south'); near(r.alt / D, 90 - 34.05 - 8.2, .5, 'how high');
  near(sky.moon(Date.UTC(2026, 11, 24, 1, 28)).lit, 1, .01, 'full moon on December 23 in California');
  for (let i = 1; i < COUNT; i++) assert.ok(mag[i] >= mag[i - 1] - .011, 'brightest first');
  const name = 'Nana’s kite & <b>', link = sky.pack([rigel, polaris, 1200], name), got = sky.unpack(link);
  assert.ok(link.startsWith('#')); assert.deepEqual(got.stars, [rigel, polaris, 1200]); assert.equal(got.name, name);
  for (const bad of ['#s=zzz.1.2', '#s=1', '#s=1.-2.3', '#s=1..2']) assert.ok(sky.unpack(bad)?.bad, bad); assert.equal(sky.unpack(''), null);
  assert.equal(sky.tidy('  a\u202e\u0000  b  ' + 'x'.repeat(60)).length, 40);
  assert.equal(sky.tell(sky.when([find('Rigil Kentaurus'), find('Acrux')], { lat: 51.5, lon: 0 })), 'It never comes up where you are. It’s still yours.');
});

test('give: knows every time zone name a browser can hand it, and puts it in the right town', async () => {
  const { place } = await import(new URL('give/sky.js', dir).href), nowhere = place('Nowhere/Nowhere');
  for (const zone of Intl.supportedValuesOf('timeZone')) assert.notDeepEqual(place(zone), nowhere, zone);
  // The first five used to be sent to another city, and the rest used to be sent to 38 north.
  for (const [zone, lat, lon] of [['Atlantic/Reykjavik', 64.1, -21.9], ['Europe/Stockholm', 59.3, 18.1], ['Europe/Oslo', 59.9, 10.8], ['Europe/Copenhagen', 55.7, 12.6], ['Europe/Amsterdam', 52.4, 4.9], ['America/Buenos_Aires', -34.6, -58.4], ['Asia/Kuala_Lumpur', 3.2, 101.7], ['Africa/Accra', 5.6, -.2], ['Asia/Calcutta', 22.5, 88.4]]) {
    const p = place(zone); assert.ok(Math.hypot(p.lat - lat, p.lon - lon) < .3, `${zone}: ${p.lat}, ${p.lon}`);
  }
});
test('there is a way through every room to its end, and back to the start', async () => {
  const run = promisify(execFile), SECONDS = { wait: 162, look: 176, 'let-go': 126, mend: 52, ask: 26, write: 100, give: 12 };
  await Promise.all(ROOMS.map(async (r) => {
    const { stdout } = await run(process.execPath, [new URL('scripts/pray-seven-rehearse.mjs', root).pathname, r, String(SECONDS[r])]);
    assert.match(stdout, /^ok /m, r); if (r !== 'give') assert.match(stdout, /DONE \[/, r + ' ends');
    assert.ok(stdout.includes('"' + words[r].lines[{ wait: 'end', look: 'end', 'let-go': 'rest', mend: 'end', ask: 'after', write: 'burning', give: 'more' }[r]] + '"'), r + ' says its line');
  }));
});

test('a screen reader’s press is only a click, and it still gets through every room', async () => {
  assert.match(code['seven.js'], /canvas\.addEventListener\('click'/); assert.match(code['seven.js'], /canvas\.addEventListener\('blur'/, 'a key held down while the keyboard goes somewhere else comes up'); assert.ok(read('wait/index.html').includes('Space, Enter or a tap is your hand')); assert.ok(read('wait/index.html').includes('<div id="acts" aria-live="polite">'));
  const go = async (r, secs, ...at) => (await promisify(execFile)(process.execPath, [new URL('scripts/pray-seven-rehearse.mjs', root).pathname, r, String(secs)], { env: { ...process.env, PLAN: JSON.stringify(at.flatMap((t) => [[t, 'tap', true], [t + 1.6, 'tap', false]])) } })).stdout;
  const [mend, ask, write, give, drop] = await Promise.all([go('mend', 62, 3, 7, 13, 19, 25, 40), go('ask', 26, 2), go('write', 70, 3, 12), go('give', 20, 3, 6, 9, 12), go('let-go', 126, 5, 11)]);
  for (const [out, line] of [[mend, words.mend.lines.end], [ask, words.ask.lines.after], [write, words.write.lines.burning], [give, words.give.lines.more], [drop, words['let-go'].lines.rest]]) { assert.match(out, /^ok /m); assert.ok(out.includes('"' + line + '"'), line + '\n' + out); }
});

test('the tap that shuts About doesn’t also press a button', () => {
  // On a small screen the buttons are hidden behind About and come back the moment it shuts, right under the finger. Without this, the click that follows a tap presses one of them.
  assert.match(code['seven.js'], /shut = S\.reading; back\(\);/); assert.match(code['seven.js'], /addEventListener\('touchend', \(e\) => \{ if \(shut && e\.cancelable\) e\.preventDefault\(\); shut = false; \}\);/);
});

test('let go: a tap isn’t a pull', async () => {
  const go = async (up) => (await promisify(execFile)(process.execPath, [new URL('scripts/pray-seven-rehearse.mjs', root).pathname, 'let-go', '20'], { env: { ...process.env, PLAN: JSON.stringify([[2, 'press', .85, .25], [2 + up, 'release', .85, .25]]) } })).stdout, L = words['let-go'].lines;
  const [tap, pull] = await Promise.all([go(.1), go(.5)]); assert.ok(tap.includes('"' + words['let-go'].start + '"') && !tap.includes(L.gone), 'it settles back, and says so again\n' + tap); assert.ok(pull.includes('"' + L.gone + '"'), 'half a second is a pull\n' + pull);
});

test('light enough: a room is under 100 KB of code, and its pictures are small', () => {
  const size = (f) => statSync(new URL(f, dir)).size, frame = size('seven.js') + size('seven.css');
  for (const r of ROOMS) { const n = readdirSync(new URL(r + '/', dir)).reduce((a, f) => a + size(r + '/' + f), frame); assert.ok(n < (r === 'give' ? 150 : 100) * 1024, `${r}: ${n} bytes`); }
  for (const f of readdirSync(new URL('media/', dir))) assert.ok(size('media/' + f) < 240 * 1024, f);
});
