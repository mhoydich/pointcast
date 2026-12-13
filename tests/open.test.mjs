import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';

const file = name => readFileSync(new URL('../' + name, import.meta.url));
const read = name => file(name).toString('utf8');
const root = 'public/pray/open/';
const url = 'https://pointcast.xyz/pray/open/';
const html = read(root + 'index.html');
const script = read(root + 'open.js');

test('Open has a single canonical entry in each prayer directory and both discovery feeds', () => {
  for (const base of ['', 'rooms/']) {
    const directory = read('public/pray/' + base + 'index.html');
    const links = [...directory.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)]
      .filter(([, path]) => new URL(path, 'https://pointcast.xyz/pray/' + base).href === url);
    assert.equal(links.length, 1);
    assert.match(links[0][0], /rel="noreferrer"/);
  }
  assert.equal(read('src/pages/sitemap-discovery.xml.ts').split("'" + url + "'").length, 2);
  assert.equal(read('public/llms.txt').split('(' + url + ')').length, 2);
  assert.ok(html.includes('rel="canonical" href="' + url + '"'));
  assert.ok(html.includes('property="og:url" content="' + url + '"'));
  assert.match(html, /href="\.\.\/"/);
});

test('Open runs locally without a session bridge, tracking or prayer storage', () => {
  assert.ok(isStandaloneStaticRoom('/pray/open/'));
  const rooms = read('functions/_middleware.ts').match(/const paperRooms = \[([^\]]*)\]/)?.[1];
  assert.ok(rooms?.includes("'/pray/open/'"));
  assert.match(html, /name="referrer" content="no-referrer"/);
  assert.doesNotMatch(html, /<iframe\b|<form\b|\bautoplay\b/i);
  for (const name of ['silk.js', 'open.js']) {
    const source = read(root + name);
    assert.doesNotThrow(() => new Function(source));
    assert.doesNotMatch(source, /\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|indexedDB|cookie)\b/);
  }
});

test('Open includes both painted views, fonts, social card and every local player asset', () => {
  const css = read(root + 'open.css');
  const assets = [
    ...[...html.matchAll(/(?:src|srcset|href)="([^"]+)"/g)].map(m => m[1]).filter(v => v !== url && v !== '../'),
    ...[...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(m => m[1]),
  ];
  for (const name of new Set(assets)) {
    assert.ok(new URL(name, url).href.startsWith(url), name);
    assert.ok(file(root + name).length > 0, name);
  }
  for (const name of ['media/lake.webp', 'media/wide.webp']) {
    assert.ok(assets.includes(name));
    assert.equal(file(root + name).toString('ascii', 8, 12), 'WEBP');
  }
  const social = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(social?.startsWith(url));
  assert.equal(file(root + social.slice(url.length)).readUInt16BE(0), 0xffd8);
});

test('Open pairs its two-minute stereo score with optional motion, sound and a timed prayer', () => {
  const player = html.match(/<audio\b[^>]*id="music"[^>]*>([\s\S]*?)<\/audio>/)?.[1];
  assert.match(player, /<source src="media\/open\.m4a" type="audio\/mp4">\s*<source src="media\/open\.mp3" type="audio\/mpeg">/);
  const aac = file(root + 'media/open.m4a');
  assert.equal(aac.toString('ascii', 4, 12), 'ftypM4A ');
  assert.ok(aac.indexOf('moov') > 0 && aac.indexOf('moov') < aac.indexOf('mdat'), 'metadata first for streaming');
  const movie = aac.indexOf('mvhd');
  assert.ok(movie > 0);
  assert.equal(aac[movie + 4], 0, '32-bit MP4 movie header');
  assert.equal(aac.readUInt32BE(movie + 20) / aac.readUInt32BE(movie + 16), 120);
  assert.match(html, /role="timer"[^>]*>2:00</);
  for (const id of ['motion', 'sound', 'pause', 'play']) assert.ok(html.includes('id="' + id + '"'));
  assert.match(script, /prefers-reduced-motion/);
  assert.match(script, /visibilitychange/);
  assert.match(script, /\bDURATION\s*=\s*120\b/);
  assert.match(script, /music\.currentTime/);
  // The master supplies one amplitude sample every 1/12 second for the flower.
  const levels = JSON.parse(script.match(/const amplitude\s*=\s*(\[[\d,\s]+\])/)[1]);
  assert.equal(levels.length, 120 * 12);
  assert.ok(levels.every(n => Number.isInteger(n) && n >= 0 && n <= 255));
  assert.ok(Math.max(...levels) > 0);
  // MPEG-1 Layer III has 1,152 samples per frame. Xing includes encoder padding.
  const mp3 = file(root + 'media/open.mp3');
  const xing = mp3.indexOf('Xing');
  assert.ok(xing >= 36 && xing < 4096);
  const header = mp3.readUInt32BE(xing - 36);
  assert.equal(header >>> 16, 0xfffb);
  assert.notEqual((header >>> 6) & 3, 3, 'must be stereo');
  const rate = [44100, 48000, 32000][(header >>> 10) & 3];
  assert.ok(mp3.readUInt32BE(xing + 4) & 1);
  const frames = mp3.readUInt32BE(xing + 8);
  assert.ok(Math.abs(frames * 1152 / rate - 120) < 0.1);
  assert.equal(mp3.readUInt32BE(xing + 12), mp3.length - (xing - 36), 'complete audio payload');
});
