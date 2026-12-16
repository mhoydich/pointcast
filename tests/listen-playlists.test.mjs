import assert from 'node:assert/strict';
import test from 'node:test';
import { LISTEN_PLAYLISTS, addVisit, findPlaylist, sourceOf, spotifyUrl } from '../functions/_lib/listen-playlists.ts';
import { onRequestGet as listen } from '../functions/listen/[slug].ts';
import { onRequestGet as tallies } from '../functions/api/listen.ts';

function kv() {
  const m = new Map();
  return { m, get: async (k, t) => (m.has(k) ? (t === 'json' ? JSON.parse(m.get(k)) : m.get(k)) : null), put: async (k, v) => { m.set(k, v); } };
}
async function hit(env, slug, { ua = 'Mozilla/5.0 (iPhone)', from = 'qr' } = {}) {
  const jobs = [];
  const res = await listen({ request: new Request(`https://pointcast.xyz/listen/${slug}?from=${from}`, { headers: { 'user-agent': ua } }),
    env, params: { slug }, waitUntil: p => jobs.push(p) });
  await Promise.all(jobs);
  return res;
}

test('every playlist has a unique slug and a Spotify id', () => {
  assert.equal(new Set(LISTEN_PLAYLISTS.map(p => p.slug)).size, LISTEN_PLAYLISTS.length);
  for (const p of LISTEN_PLAYLISTS) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.match(p.spotify, /^[A-Za-z0-9]{22}$/);
    assert.equal(spotifyUrl(p), `https://open.spotify.com/playlist/${p.spotify}`);
  }
  assert.equal(findPlaylist('nope'), undefined);
});

test('sources are allow-listed and tallies keep 60 days', () => {
  assert.equal(sourceOf('QR'), 'qr');
  assert.equal(sourceOf('https://evil.example'), 'other');
  let t = null;
  for (let i = 0; i < 70; i++) t = addVisit(t, 'qr', `2027-01-${String(i).padStart(3, '0')}`);
  assert.equal(t.total, 70);
  assert.equal(Object.keys(t.days).length, 60);
});

test('a person is counted and redirected; a bot is redirected but not counted', async () => {
  const env = { VISITS: kv() };
  const res = await hit(env, 'working');
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('location'), 'https://open.spotify.com/playlist/6vDy6Urkie8gcIiBDS2rxN');
  await hit(env, 'working', { from: 'wall' });
  await hit(env, 'working', { ua: 'Twitterbot/1.0' });
  const t = JSON.parse(env.VISITS.m.get('listen:working'));
  assert.equal(t.total, 2);
  assert.deepEqual(t.from, { qr: 1, wall: 1 });
  assert.equal((await hit(env, 'not-a-playlist')).status, 404);
  const body = await (await tallies({ env })).json();
  assert.equal(body.total, 2);
  assert.equal(body.playlists.find(p => p.slug === 'working').total, 2);
});
