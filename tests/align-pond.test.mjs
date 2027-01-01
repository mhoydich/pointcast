import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
import { needsTrailingSlash } from '../src/lib/relative-page.mjs';
import { choices, elements, minutes, moment, places, portraits, portraitURL, readFlowers, sceneHash, sky } from '../public/align/froggos/practice.mjs';
import { createPondSound } from '../public/align/froggos/pond-sound.mjs';

const path = pathname => new URL('../public' + pathname, import.meta.url);
const read = pathname => readFileSync(path(pathname), 'utf8');
const base = '/align/froggos/';

test('the 24 unchanged numbered illustrations have matching sources and credits', () => {
  const {ids} = JSON.parse(read('/froggos/plop/froggos/manifest.json'));
  assert.equal(portraits.length,24);
  assert.deepEqual(new Set(portraits), new Set(ids.map(Number)));
  for (const id of portraits) assert.ok(existsSync(path(portraitURL(id))));
  const html = read(base+'index.html');
  assert.match(html,/Art by lucas/);
  assert.match(html,/officenoun\.xyz\/by\/lucas/);
  assert.ok(read(base+'pond.mjs').includes('https://objkt.com/tokens/froggos/'));
});

test('scene links round-trip all settings and exclude dedications and private state', () => {
  for (const frog of portraits) for (const place of places) {
    for (const element of Object.keys(elements)) for (const duration of minutes) {
      const state = {frog,place,element,duration};
      const hash = sceneHash({...state,flowers:['secret'],line:'secret',audio:true});
      assert.doesNotMatch(hash,/secret|line|audio|flowers|lat|lon=/);
      assert.deepEqual(choices(hash),state);
    }
  }
  assert.deepEqual(choices('#el=constructor&min=200&place=%3Cimg%3E&frog=1'),choices(''));
  assert.deepEqual(choices('#el=__proto__&min=-1&frog=NaN'),choices(''));
});

test('align for six seconds, then use only whole cycles, finishing exactly on time', () => {
  for (const [element,period] of Object.entries({earth:16,water:14,fire:10,air:0})) {
    for (const duration of minutes) {
      const input = {duration,element};
      assert.equal(moment(input,5.999).stage,'align');
      assert.equal(moment(input,6).stage,'pray');
      const end = duration*60;
      if (end) {
        assert.equal(moment(input,end-.001).stage,'pray');
        assert.equal(moment(input,end).stage,'honor');
        assert.equal(moment(input,end+1000).stage,'honor');
      } else {
        assert.equal(moment(input,3600*24*10).stage,'pray');
      }
      const cutoff = period ? 6+Math.floor((end-6)/period)*period : 6;
      for (let t=6; t<(end||100); t+=.25) {
        const state=moment(input,t);
        assert.ok(state.expansion>=0 && state.expansion<=1);
        if (!period || (end && t>=cutoff)) assert.equal(state.cue,'Be still');
        else {
          assert.ok(state.count >= 1);
          if (element === 'fire') assert.ok([0,2].includes(state.phase));
        }
      }
    }
  }
});

test('water turns at 4/2/6/2 and fire skips both zero-length holds', () => {
  const cues = (element,times) => times.map(t=>moment({element,duration:1},6+t).cue);
  assert.deepEqual(cues('water',[0,4,6,12,14,42]),['Breathe in','Pause','Breathe out','Rest','Breathe in','Be still']);
  assert.deepEqual(cues('fire',[0,5,10,50]),['Breathe in','Breathe out','Breathe in','Be still']);
  assert.deepEqual(cues('air',[0,4,6,40]),Array(4).fill('Be still'));
});

test('sky uses each anchor and the actual time of day, even without geolocation', () => {
  for (const place of places) {
    const s = sky(place,new Date('2026-12-28T17:15Z'));
    assert.ok(s.name && s.water);
    assert.match(s.direction,/^[NESW]+ · \d+°$/);
    assert.match(s.moon,/\d+%/);
  }
  assert.equal(sky(places[0],new Date('2026-12-28T23:01Z')).label,'Sunset');
  assert.equal(sky(places[0],new Date('2026-12-29T10:00Z')).label,'Sunrise');
});

test('bad and old local records cannot break the pond or inject a phrase', () => {
  for (const value of ['','null','{}','not-json','[null, {"el":"__proto__"}]']) assert.deepEqual(readFlowers(value),[]);
  const row = {el:'earth',line:1,place:'kyoto',frog:1800,when:Date.now()};
  const bad = [{el:['earth']},{line:3},{line:'<script>'},{when:null},{when:1e25},{el:'constructor'},{frog:55},{place:'<img>'}];
  assert.deepEqual(readFlowers(JSON.stringify(bad.map(o=>({...row,...o})))),[]);
  assert.deepEqual(readFlowers(JSON.stringify(Array(31).fill(row))),Array(24).fill(row));
});

test('unavailable sound is safe and does not block the practice', async () => {
  const sound=createPondSound();
  assert.equal(await sound.enable('air'),false);
  sound.note('in');
  sound.mute();
  sound.destroy();
});

test('original and Froggos rooms have separate canonical shell routes and no account bridge', () => {
  const html = read(base+'index.html');
  assert.equal(needsTrailingSlash(html),false);
  for (const suffix of ['', 'pond.mjs', 'manifest.webmanifest']) assert.ok(isStandaloneStaticRoom(base+suffix));
  assert.ok(isStandaloneStaticRoom(base.slice(0,-1)));
  assert.equal(JSON.parse(read(base+'manifest.webmanifest')).start_url,base);
  assert.equal(JSON.parse(read('/align/manifest.webmanifest')).start_url,'/align/');
  for (const hub of ['/align/','/froggos/']) assert.ok(read(hub+'index.html').includes('href="'+base+'"'));
  const sw=read('/align/sw.js');
  for (const file of ['art.mjs','pond.mjs','practice.mjs','pond-sound.mjs','pond.css','pond.webp','icon.svg','manifest.webmanifest']) {
    assert.ok(existsSync(path(base+file)) && sw.includes("'"+file+"'"),file);
  }
  assert.match(sw,/startsWith\('\/api\/'\)/);
});
