// Things to send somebody that Astra made: /sparkler/, /fortune/ and /newyear/.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
const read = (p) => readFile(new URL(`../public/${p}`, import.meta.url), 'utf8');

test('each has a preview, one page for whoever makes it and one for whoever gets it', async () => {
  for (const path of ['sparkler/', 'sparkler/you/', 'fortune/', 'fortune/you/', 'newyear/']) {
    const html = await read(`${path}index.html`), of = (k) => html.match(new RegExp(`(?:property|name)="${k}" content="([^"]+)"`))?.[1]; assert.equal(of('og:url'), `https://pointcast.xyz/${path}`); assert.ok(of('og:title') && of('og:description') && of('og:image:alt'), path); assert.equal(html.includes('noindex'), path.endsWith('you/'), path); assert.doesNotMatch(html, /<script(?![^>]*src=)/, 'nothing inline'); assert.ok(isStandaloneStaticRoom(`/${path}`));
    const card = await readFile(new URL(`../public${new URL(of('og:image')).pathname}`, import.meta.url)); assert.ok(card.length > 2e4 && card.length < 2e5, path);
  }
});
test('what they write never leaves in a request', async () => {
  for (const file of ['sparkler/sparkler.js', 'fortune/fortune.js', 'newyear/midnight.js']) assert.doesNotMatch(await read(file), /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|document\.cookie|https?:\/\/(?!pointcast\.xyz)/, file);
  for (const file of ['sparkler/sparkler.js', 'fortune/fortune.js']) assert.match(await read(file), /location\.origin\+'\/(sparkler|fortune)\/you\/#'\+/);
});
test('eighty fortunes, all different, and every one fits on the paper', async () => {
  const all = (await read('fortune/fortune.js')).match(/const fortunes=`([^`]+)`/)[1].split('\n'); assert.equal(all.length, 80); assert.equal(new Set(all).size, 80); for (const f of all) assert.ok(f.length <= 90 && f === f.toLowerCase() && f.endsWith('.'), f);
});
test('midnight is right in every place on the list, worked out a second way', async () => {
  const js = await read('newyear/midnight.js'), table = js.match(/for \(const line of `([^`]+)`/)[1].split('\n').map((l) => l.split('|')), midnight = new Function(`const cache = new Map(); ${js.match(/function midnight\(zone,year\) \{[\s\S]*?\n\}\n/)[0]} return midnight;`)(); assert.ok(table.reduce((n, [, ...p]) => n + p.length, 0) > 150);
  for (const year of [2027, 2028]) for (const [zone] of table) {
    const t = midnight(zone, year), offset = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'longOffset' }).formatToParts(t).find((p) => p.type === 'timeZoneName').value.match(/GMT(?:([+-])(\d\d):(\d\d))?/), minutes = offset[1] ? (offset[1] === '-' ? -1 : 1) * (offset[2] * 60 + +offset[3]) : 0; assert.equal(t, Date.UTC(year, 0, 1) - minutes * 60000, zone);
  }
  const la = (zone) => new Date(midnight(zone, 2027)).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: '2-digit' }).replace(/\s+/g, ' '); assert.deepEqual(['America/New_York', 'Pacific/Auckland', 'Pacific/Honolulu', 'Asia/Kathmandu'].map(la), ['Thu 9:00 PM', 'Thu 3:00 AM', 'Fri 2:00 AM', 'Thu 10:15 AM']);
});
