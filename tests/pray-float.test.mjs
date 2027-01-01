// /pray/float/: a pound of sand, one breath, one night, and the sea. These checks hold what the room says about itself:
// real buoyancy, a link with no names in it, nothing sent or kept, and a way through to the end for every kind of hand.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { promisify } from 'node:util';
import { gzipSync } from 'node:zlib';
import { float } from '../scripts/pray-float-page.mjs';

const root = new URL('../', import.meta.url), dir = new URL('public/pray/float/', root);
const read = (p) => readFileSync(new URL(p, dir), 'utf8'), size = (p) => statSync(new URL(p, dir)).size;
const FILES = readdirSync(dir).filter((f) => f.endsWith('.js')), code = Object.fromEntries(FILES.map((f) => [f, read(f)]));
const words = (await import(new URL('words.js', dir).href)).default, room = await import(new URL('scene.js', dir).href), { radii } = await import(new URL('world.js', dir).href);
const L = words.lines, near = (a, b, d, m) => assert.ok(Math.abs(a - b) <= d, `${m}: ${a}, wanted ${b}`);
const play = async (secs, { plan, hash, calm } = {}) => (await promisify(execFile)(process.execPath, [new URL('scripts/pray-seven-rehearse.mjs', root).pathname, '../float', String(secs), ...(calm ? ['--calm'] : [])], { env: { ...process.env, ...(plan ? { PLAN: JSON.stringify(plan) } : {}), HASH: hash || '' } })).stdout;
const inOrder = (out, lines) => { let from = 0; for (const line of lines) { const i = out.indexOf('"' + line + '"', from); assert.ok(i >= 0, 'says, in order: ' + line + '\n' + out); from = i; } };

test('the page says what its words file says, and everything it asks for is there', () => {
  const html = read('index.html');
  assert.equal(html, float(words), 'run node scripts/pray-float-page.mjs');
  assert.ok(html.includes('<title>Float · Pray · PointCast</title>'));
  assert.ok(html.includes('<link rel="canonical" href="https://pointcast.xyz/pray/float/">'));
  assert.ok(html.includes('<meta property="og:image" content="https://pointcast.xyz/pray/float/media/share.jpg">'));
  for (const m of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
    if (/^(data:|https:\/\/)/.test(m[1])) continue;
    const to = new URL(m[1], dir); assert.ok(to.pathname.includes('/public/pray/'), m[1]);
    assert.ok(existsSync(to.pathname.endsWith('/') ? new URL('index.html', to) : to), m[1]);
  }
  for (const m of html.matchAll(/from '([^']+)'/g)) assert.ok(existsSync(new URL(m[1], dir)), m[1]);
  for (const [f, js] of Object.entries(code)) for (const m of js.matchAll(/^import .*? from '([^']+)';/gm)) assert.ok(m[1].startsWith('.') && existsSync(new URL(m[1], dir)), f + ': ' + m[1]);
});

test('it is in every list a prayer room belongs in', () => {
  const at = (p) => readFileSync(new URL(p, root), 'utf8'), once = (s, x) => assert.equal(s.split(x).length - 1, 1, x);
  once(at('public/pray/index.html'), 'href="./float/"'); once(at('public/pray/rooms/index.html'), 'href="../float/"');
  once(at('public/pray/index.html'), 'href="./float/#fire"');
  for (const p of ['functions/_middleware.ts', 'src/pages/sitemap-discovery.xml.ts', 'public/llms.txt']) assert.ok(at(p).includes('/pray/float/'), p);
});

test('nothing sent, nothing kept, and words only ever go in as words', () => {
  const all = Object.values(code).join('\n');
  assert.doesNotMatch(all, /\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|localStorage|sessionStorage|document\.cookie|indexedDB|importScripts|new Worker|\beval\(|new Function|getUserMedia/);
  assert.doesNotMatch(all, /innerHTML|outerHTML|insertAdjacentHTML|document\.write|autoplay|new AudioContext/);
  for (const [f, js] of Object.entries(code)) if (f !== 'words.js') assert.doesNotMatch(js.replace(/\/\/.*$/gm, ''), /https?:\/\//, f);
  for (const [name, url] of words.about.sources) { assert.ok(name.length > 3); assert.equal(new URL(url).protocol, 'https:'); }
});

test('it floats the way a real one would', () => {
  const { need, draft, push } = room, wide = (V) => 2 * radii(V)[1];
  near(need, 261, 1, 'milliliters of air a pound of glass needs'); assert.ok(push(need * 1.001) > 0 && push(need * .999) < 0, 'and not a drop less');
  near(wide(360) - draft(360), 2.76, .01, 'height above the surface at rest for the smallest float');
  for (let tenths = 12; tenths <= 80; tenths++) {
    const volume = 30 * tenths;
    const radius = wide(volume) / 2, h = draft(volume);
    assert.ok(0 < h && h < 2 * radius, 'some glass stays above the water at ' + tenths / 10 + ' seconds');
    near(Math.PI * h ** 2 * (radius - h / 3) * 1.025, 453.6, .001, 'grams of seawater displaced');
  }
  near(wide(1800), 15.6, .1, 'six seconds of breath, across'); near(draft(1800) / wide(1800), .31, .01, 'how much of it is under'); near(push(1800) / 453.6, 3.48, .03, 'pounds it pushes back with');
  near(wide(1800) / 2 - radii(1800)[0], .25, .02, 'how thick the glass is'); assert.ok(push(2400) > push(1800) && push(900) > push(360) && push(360) > 0, 'a longer breath fights harder, and the shortest one still floats');
});

test('a clear float still carries only duration, glass and day', () => {
  const { link, read: open, when } = room, base = 'https://pointcast.xyz/pray/float/', got = new URL(link(base, { secs: 6.2, glass: 4821, day: 20261228 }));
  assert.equal(got.origin + got.pathname, base); assert.equal(got.search, ''); assert.equal(got.hash, '#breath=6.2-4821-20261228'); assert.deepEqual(open(got.hash), { secs: 6.2, helped: false, glass: 4821, day: 20261228 });
  const kind = new URL(link(base, { secs: 5, helped: true, glass: 4821, day: 20261228 })).hash; assert.equal(kind, '#breath=4821-20261228', 'a breath the room finished has no length to brag about'); assert.deepEqual(open(kind), { secs: 5, helped: true, glass: 4821, day: 20261228 });
  const early = new RegExp(/if \(\/(.+?)\/\.test\(location\.hash\)/.exec(read('index.html'))[1]); for (const h of [got.hash, kind]) assert.ok(early.test(h), 'the page knows it at once: ' + h);
  for (const bad of ['', '#', '#about', '#breath=', '#breath=6-1-1', '#breath=20261228', '#breath=-1-20261228', '#breath=66.2-1-20261228', '#breath=6.2-99999-20261228', '#breath=6.2-1-20261228<b>', '#for=Ana', null, undefined]) assert.equal(open(bad), null, String(bad));
  assert.equal(open('#breath=0.1-7-20261228').secs, 1.2, 'never too little to float'); assert.equal(open('#breath=9.9-7-20261228').secs, 8);
  const now = new Date(2026, 11, 30, 9); for (const [day, said] of [[20261230, 'today'], [20261231, 'today'], [20261229, 'yesterday'], [20261228, 'Monday'], [20261224, 'Thursday'], [20261223, 'December 23'], [20270115, ''], [20261340, ''], [20260231, ''], [19990101, '']]) assert.equal(when(day, now), said, String(day));
  assert.equal(when(20261228, new Date(2027, 2, 1)), 'December 28, 2026'); assert.equal(L.made('Monday'), 'It’s from Monday.'); assert.equal(L.them(6.2), 'That’s six seconds of them in there.'); assert.equal(L.inside(1.2), 'That’s one second of you in there.');
});

test('an amber thread is optional, round-trips with or without a measured breath, and is the only new field', () => {
  const base = 'https://pointcast.xyz/pray/float/';
  const early = new RegExp(/if \(\/(.+?)\/\.test\(location\.hash\)/.exec(read('index.html'))[1]);
  for (const prefix of ['1.2-', '6.0-', '8.0-', '']) {
    const hash = '#breath=' + prefix + '4821-20261228-f0af9';
    const gift = room.read(hash);
    assert.equal(gift.thread, '0af9');
    assert.equal(gift.helped, !prefix);
    assert.equal(room.link(base, gift), base + hash);
    assert.ok(early.test(hash), 'recognize the gift before loading the room');
  }
  for (const suffix of ['-', '-f', '-f123', '-f12345', '-f-fff', '-faaaa-bbbb', '-f123z', '-f0000?x', '-f<em>']) {
    const hash = '#breath=6.0-4821-20261228' + suffix;
    assert.equal(room.read(hash), null);
    assert.ok(!early.test(hash));
  }
});

test('the fire waits for Make glass, keeps a stroke through a turn and a dunk, and shares only the design', async () => {
  const hash = '#fire', stroke = [[1, 'press', .6, .6], [1.5, 'move', .15, .39], [2.2, 'release', .15, .39]];
  const turn = (t) => [[t, 'press', .5, .46], [t + .15, 'move', .79, .44], [t + .45, 'release', .79, .44]];
  const plan = [...stroke, [20, 'act', words.make], [28, 'press', .5, .4], [32.1, 'release', .5, .4], ...turn(49),
    ...turn(69), ...turn(70), [73, 'press', .5, .4], [75, 'release', .5, .4], [79, 'press', .03, .65], [79.1, 'release', .03, .65], [80, 'act', words.send]];
  const out = await play(83, { plan, hash });
  inOrder(out, [L.tend, L.melt, L.hold, L.sealed, L.turn, L.through, L.inside(4), L.push, L.breath, L.wont[0], words.copied]);
  const firstBreath = out.split('\n').find(line => line.includes(L.breath));
  assert.ok(parseFloat(firstBreath) > 73, 'two sideways turns must not trigger the assisted push');
  const url = new URL(/^link (.+)$/m.exec(out)[1]);
  assert.match(url.hash, /^#breath=4\.0-\d{1,4}-\d{8}-f[0-9a-f]{4}$/);
  assert.equal(url.search, '');
  const gift = room.read(url.hash);
  assert.ok(parseInt(gift.thread[0], 16) > parseInt(gift.thread[1], 16), 'leftward reach');
  const recipient = await play(25, { hash: url.hash, plan: [[1, 'press', .5, .5], [1.1, 'release', .5, .5], [13, 'press', .5, .5], [15, 'release', .5, .5]] });
  inOrder(recipient, [L.from, L.them(4), L.push, L.there, L.wont[0]]);
  assert.ok(!recipient.includes(L.tend));
});

test('a long touch keeps the flame, a tap can shape it, and a missed hold takes the assisted path', async () => {
  const draw = [[1, 'press', .5, .62], [6, 'release', .5, .62], [6.25, 'press', .75, .56], [6.35, 'release', .75, .56]];
  const tap = t => [[t, 'press', .5, .5], [t + .1, 'release', .5, .5]];
  const out = await play(69, { calm: true, plan: [...draw, ...tap(13), ...tap(16), ...tap(54), ...tap(56), [66, 'act', words.send]] });
  inOrder(out, [L.fire, L.lift, L.melt, L.hold, L.longer, L.helped, L.push, L.there, L.wont[0]]);
  assert.match(out, /^link https:\/\/pointcast\.xyz\/pray\/float\/#breath=\d{1,4}-\d{8}-f0[1-9a-f][0-9a-f]{2}$/m);
  assert.ok(!out.includes(L.turn) && !out.includes('seconds of you'));
});

test('arrows shape the fire and turn the glass, while a few pixels of finger wobble leave clear glass', async () => {
  const key = (t, k) => [[t, 'key', k, true], [t + .18, 'key', k, false]];
  const end = [[11, 'key', 'hand', true], [15.1, 'key', 'hand', false], ...key(32, 'right'), ...key(55, 'left'), [58, 'key', 'down', true], [60, 'key', 'down', false], [65, 'act', words.send]];
  const [hearth, arrow, tap] = await Promise.all([
    play(18, { hash: '#fire', plan: [...key(1, 'left'), ...key(2, 'right'), ...key(9, 'hand')] }),
    play(67, { plan: [...key(1, 'left'), ...key(1.6, 'up'), ...key(2.1, 'right'), ...end] }),
    play(67, { plan: [[1, 'press', .5, .62], [1.1, 'move', .505, .625], [1.2, 'release', .505, .625], ...end] }),
  ]);
  inOrder(hearth, [L.tend, L.markkey, L.melt, L.holdkey]);
  inOrder(arrow, [L.firekey, L.melt, L.holdkey, L.turnkey, L.pushkey, L.breath, L.wont[0]]);
  assert.match(arrow, /#breath=4\.0-\d{1,4}-\d{8}-f[1-9a-f]{2}f[0-9a-f]$/m);
  assert.match(tap, /#breath=4\.0-\d{1,4}-\d{8}$/m);
});

test('a short breath makes exactly the same float on both sides of a gift link', async () => {
  const plan = [[1, 'press', .5, .6], [1.1, 'release', .5, .6],
    [10, 'press', .5, .5], [11.22, 'release', .5, .5],
    [55, 'press', .5, .5], [57, 'release', .5, .5], [64, 'act', words.send]];
  const sender = await play(68, { plan });
  const sent = /^link (.+)$/m.exec(sender);
  assert.ok(sent, 'Give it away must provide a link');
  const url = new URL(sent[1]);
  assert.equal(url.origin + url.pathname, 'https://pointcast.xyz/pray/float/');
  const gift = room.read(url.hash);
  assert.ok(gift, 'the recipient can open this link');
  assert.equal(gift.secs, 1.2);
  assert.equal(room.link(url.origin + url.pathname, gift), url.href, 'opening a gift must not enlarge it');
  const answer = await play(94, { hash: url.hash, plan: [
    [1, 'press', .5, .5], [1.1, 'release', .5, .5],
    [12, 'press', .5, .5], [14, 'release', .5, .5], [21, 'act', words.back],
    ...plan.slice(0, -1).map(([t, ...action]) => [t + 25, ...action]), [89, 'act', words.reply],
  ] });
  inOrder(answer, [L.from, L.them(1.2), L.wont[0], words.start, L.sealed, L.inside(1.2), words.copied]);
  assert.match(answer, /^link https:\/\/pointcast\.xyz\/pray\/float\/#breath=1\.2-\d{1,4}-\d{8}$/m);
});

test('one tap, one breath, one night, and it won’t stay down', async () => {
  for (const out of await Promise.all([play(75), play(75, { calm: true })])) {
    assert.match(out, /^ok /m); inOrder(out, [L.melt, L.hold, L.all, L.sealed, L.wait, L.hot, L.night, L.through, L.isnt, L.inside(6), L.push, L.breath, L.wont[0], L.wont[1]]);
    assert.ok(out.includes(`[${words.send}] [${words.again}] [${words.home}]`), 'and offers a way on');
    for (const line of [L.push, L.through, L.isnt, L.breath]) assert.equal(out.split('"' + line + '"').length - 1, 1, 'once: ' + line);
  }
});

test('somebody who was sent one finds it afloat, and can breathe one back', async () => {
  const day = (d => d.getFullYear() * 1e4 + (d.getMonth() + 1) * 100 + d.getDate())(new Date()), hello = [[2, 'press', .5, .3], [2.1, 'release', .5, .3]], push = [...hello, [14, 'press', .5, .3], [16, 'release', .5, .3]];
  const [sent, kind, shy, broken] = await Promise.all([play(24, { hash: `#breath=3.4-77-${day}`, plan: push }), play(24, { hash: `#breath=77-${day}`, plan: push }), play(34, { hash: `#breath=3.4-77-${day}`, plan: [] }), play(12, { hash: '#breath=nonsense', plan: [[1, 'press', .5, .6], [1.1, 'release', .5, .6]] })]);
  inOrder(sent, [L.from, L.made('today'), L.them(3.4), L.push, L.there, L.wont[0]]); inOrder(kind, [L.from, L.made('today'), L.still, L.push, L.there, L.wont[0]]); assert.doesNotMatch(kind, /second/); inOrder(shy, [L.from, L.keep]); assert.ok(!shy.includes(L.made('today')), 'nothing goes by until it’s been touched'); assert.ok(sent.includes(`[${words.back}] [${words.home}]`)); assert.ok(!sent.includes(L.breath), 'it isn’t their breath');
  assert.ok(!broken.includes(L.from)); inOrder(broken, [L.melt, L.hold]);
});

test('a short breath, no breath at all, the keyboard and a screen reader all get to the sea', async () => {
  const start = [[1, 'press', .5, .6], [1.1, 'release', .5, .6]], tap = (t) => [[t, 'press', .5, .5], [t + .15, 'release', .5, .5]];
  const [short, taps, keys, idle] = await Promise.all([
    play(62, { plan: [...start, [10, 'press', .5, .5], [10.7, 'release', .5, .5], [13, 'press', .5, .5], [14, 'release', .5, .5]] }), play(62, { plan: [...start, ...tap(10), ...tap(13)] }),
    play(62, { plan: [[1, 'key', 'hand', true], [1.1, 'key', 'hand', false], [10, 'key', 'hand', true], [14, 'key', 'hand', false], [52, 'key', 'down', true], [54, 'key', 'down', false]] }), play(40, { plan: start }),
  ]);
  inOrder(short, [L.longer, L.sealed, L.isnt, L.inside(2), L.push]); inOrder(taps, [L.longer, L.sealed, L.isnt, L.helped, L.push]); assert.doesNotMatch(taps, /of you in there/, 'two taps aren’t five seconds of anybody'); inOrder(keys, [L.holdkey, L.sealed, L.isnt, L.pushkey, L.breath, L.wont[0]]); inOrder(idle, [L.hold, L.cold, L.hold]);
  const press = (...at) => at.flatMap((t) => [[t, 'tap', true], [t + 1.6, 'tap', false]]), reader = await play(66, { plan: press(1.5, 9.5, 13.5, 58) }); inOrder(reader, [L.hold, L.sealed, L.isnt, L.inside(4), L.push, L.breath, L.wont[0]]); assert.ok(!reader.includes(L.holdkey), 'a phone’s screen reader isn’t told about a space bar');
  assert.ok(!short.includes(L.breath)); inOrder(await play(95, { plan: [...start, [10, 'press', .5, .5], [13, 'release', .5, .5]] }), [L.push, L.keep]);
});

test('the lines that matter are said, and stay long enough to read, whatever the hand is doing', async () => {
  const at = (out, line) => +(new RegExp('([\\d.]+)s  "' + line.replace(/[.?]/g, '\\$&') + '"').exec(out)?.[1] ?? NaN), start = [[1.5, 'press', .5, .62], [1.62, 'release', .5, .62], [11, 'press', .5, .45], [16, 'release', .5, .45]], push = (t, long) => [[t, 'press', .5, .35], [t + long, 'release', .5, .35]];
  const tapping = Array.from({ length: 150 }, (_, i) => push(1.5 + i * .62, .08)).flat(), [quick, early, twice, tapper] = await Promise.all([play(70, { plan: [...start, ...push(58, 1)] }), play(70, { plan: [...start, ...push(44, 1.5)] }), play(75, { plan: [...start, ...push(58, .4), ...push(61, .4)] }), play(90, { plan: tapping })]);
  inOrder(quick, [L.inside(5), L.push, L.breath, L.wont[0]]); assert.ok(at(quick, L.wont[0]) - at(quick, L.breath) > 2.2, 'one second’s push still leaves time to read what it showed');
  inOrder(early, [L.isnt, L.inside(5), L.wont[0]]); assert.ok(at(early, L.wont[0]) - at(early, L.inside(5)) > 3.5, 'pushed before it was asked for'); assert.ok(early.includes('[' + words.send + ']'));
  const poke = await play(45, { plan: [...start, [28.5, 'press', .5, .6], [28.6, 'release', .5, .6]] }), [, night, quiet] = new RegExp('"' + L.hot + '"\\n +([\\d.]+)s  "' + L.night + '"\\n +([\\d.]+)s  \\(silence\\)\\n +[\\d.]+s  "' + L.through).exec(poke) || []; assert.ok(quiet - night < 3, 'touched as the night starts, and still nobody’s told to give it the night once the sun is up\n' + poke);
  inOrder(twice, [L.push, L.under, L.breath, L.wont[0]]); inOrder(tapper, [L.longer, L.sealed, L.night, L.through, L.isnt, L.helped, L.push, L.there, L.wont[0]]); assert.ok(!tapper.includes(L.breath), 'the room did the breathing, so it isn’t said to be yours'); assert.ok(tapper.includes('[' + words.send + ']'), 'somebody who only taps gets there too');
});

test('no word in the room is newer than the phones that have to read it', () => {
  for (const f of [...FILES, '../seven/seven.js']) assert.doesNotMatch(read(f), /\|\|=|&&=|\?\?=/, f + ': a browser from 2020 would stop at this and show nothing');
});

test('light enough: with the frame it stands in it travels as less than 72 KB, and its pictures are small', () => {
  const total = [...FILES, 'index.html', '../seven/seven.js', '../seven/seven.css'].reduce((a, f) => a + gzipSync(read(f)).length, 0); // most of it is shaders and sound, which pack to a third
  assert.ok(total < 72 * 1024, total + ' bytes');
  assert.deepEqual(readdirSync(new URL('media/', dir)).sort(), ['card.webp', 'share.jpg', 'wide.webp']);
  for (const f of readdirSync(new URL('media/', dir))) assert.ok(size('media/' + f) < 240 * 1024, f);
});
