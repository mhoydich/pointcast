import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { makeSet, ballAt, aboutAs, eyesFor, BALL_R } from '../public/in-or-out/balls.js';
import { endHead, insight, measureLine, shareText, strip, tally, verdict } from '../public/in-or-out/words.js';

const at = (f) => new URL(`../public/in-or-out/${f}`, import.meta.url);
const days = Array.from({ length: 366 }, (_, i) => new Date(Date.UTC(2026, 11, 26 + i)).toISOString().slice(0, 10));
const year = days.map((d) => [d, makeSet(d)]);
const r = () => 0.42;

test('the same day gives the same ten, and different days don’t', () => {
  const slim = (s) => JSON.stringify(s.map((b) => [b.kind, b.d, b.out, b.contact, b.hit, b.eye]));
  assert.equal(slim(makeSet('2026-12-27')), slim(makeSet('2026-12-27')));
  assert.notEqual(slim(makeSet('2026-12-27')), slim(makeSet('2026-12-28')));
  assert.equal(new Set(year.map(([, s]) => slim(s))).size, year.length);
});

test('in means it touched the line or landed inside it, and out means you could see daylight', () => {
  for (const [day, set] of year) {
    for (const b of set) {
      const [x, y] = b.contact;
      const outside = b.kind === 'serve' ? y > -7 - 1e-9 : Math.abs(x) > 10 + 1e-9 || y < -22 - 1e-9;
      assert.equal(outside, b.out, `${day} ball ${b.index + 1}`);
      // An out ball always leaves a gap past its own edge: the rulebook says you have to have seen one.
      if (b.out && b.kind !== 'serve') assert.ok(-b.d / 12 > BALL_R, `${day} ball ${b.index + 1} is too close to be called`);
    }
  }
});

test('every ten is a fair ten', () => {
  for (const [day, set] of year) {
    const outs = set.filter((b) => b.out).length;
    assert.equal(set.length, 10);
    assert.ok(outs >= 4 && outs <= 6, `${day} has ${outs} out`);
    let run = 1;
    set.forEach((b, i) => {
      run = i && b.out === set[i - 1].out ? run + 1 : 1;
      assert.ok(run <= 3, `${day} has ${run} the same in a row`);
    });
    assert.equal(set.filter((b) => b.kind === 'serve').length, 1);
    assert.equal(set.filter((b) => b.kind === 'lob').length, 1);
  }
});

test('the balls clear the net and land where they’re said to', () => {
  for (const [day, set] of year) {
    for (const b of set) {
      assert.ok(b.path.netClear > 0.1, `${day} ball ${b.index + 1} hits the net`);
      const p = ballAt(b.path, b.path.tBounce);
      assert.ok(Math.hypot(p[0] - b.contact[0], p[1] - b.contact[1]) < 0.002, `${day} ball ${b.index + 1} lands somewhere else`);
      assert.ok(Math.abs(p[2] - BALL_R) < 0.002);
      assert.ok(b.path.tDead - b.path.tBounce > 0.45, 'there has to be time to say something');
      const mph = b.path.speedOff * 0.6818;
      if (b.kind === 'side' || b.kind === 'deep') assert.ok(mph > 30 && mph < 52, `${day} ball ${b.index + 1} is hit at ${mph}`);
    }
  }
});

test('nobody can guess the second ball from the first', () => {
  const same = year.filter(([, set]) => set[0].out === set[1].out).length / year.length;
  assert.ok(same > 0.3 && same < 0.6, `the first two match ${Math.round(same * 100)}% of the time`);
});

test('the score, and what gets said about it', () => {
  const set = makeSet('2026-12-27');
  const perfect = set.map((b) => b.out);
  assert.equal(tally(set, perfect).right, 10);
  assert.equal(eyesFor(10), '5.0');
  assert.equal(eyesFor(2), '2.5');
  const allOut = tally(set, set.map(() => true));
  assert.equal(allOut.robbed, set.filter((b) => !b.out).length);
  assert.equal(allOut.gave, 0);
  assert.match(endHead(allOut), /^You robbed them (once|twice|three times|four times|five times|six times)/);
  assert.match(insight(allOut), /4,457 points at Wimbledon/);
  const quiet = tally(set, set.map(() => false));
  assert.equal(quiet.robbed, 0);
  assert.match(endHead(quiet), /^You robbed nobody/);
  assert.equal([...strip(set, perfect)].length, 10);
  assert.match(shareText(tally(set, perfect), set, perfect, '5.0', true), /^In or out\? I got 10 of 10 on today’s ten\.\n🟡{10}\n5\.0 eyes\. Robbed nobody\. Your turn\.$/u);
  // What you send says which ones you missed, but not which way, so it can't give anybody the answer.
  const backwards = set.map((b) => !b.out);
  assert.equal(new Set([...strip(set, backwards)]).size, 1);
});

test('every ball gets a sentence a person would say', () => {
  const names = { them: ['Calendar', 'Mug'], partner: 'Pencil' };
  for (const [, set] of year.slice(0, 60)) {
    for (const b of set) {
      assert.doesNotMatch(measureLine(b), /undefined|NaN|-\d/);
      for (const call of [true, false]) {
        const v = verdict(b, call, names, r);
        assert.equal(v.word, b.out ? 'Out.' : 'In.');
        assert.equal(v.right, call === b.out);
        if (call && !b.out) assert.match(v.head, /^You robbed /);
      }
    }
  }
  assert.equal(aboutAs(0.28), 'a pencil');
  assert.equal(aboutAs(2.92), 'a pickleball');
});

test('the page has what it needs, and loads nothing from anywhere else', () => {
  const page = readFileSync(at('index.html'), 'utf8');
  const css = readFileSync(at('style.css'), 'utf8');
  for (const f of ['game.js', 'court.js', 'sound.js', 'ear.js', 'og.jpg', ...[...css.matchAll(/url\((fonts\/[^)]+)\)/g)].map((m) => m[1])]) assert.ok(existsSync(at(f)), f);
  assert.ok(statSync(at('og.jpg')).size < 300e3);
  assert.doesNotMatch(page, /<(script|link|img)[^>]+(src|href)="https?:\/\/(?!pointcast\.xyz)/);
  assert.doesNotMatch(css, /url\(["']?https?:/);
  assert.match(page, /property="og:image" content="https:\/\/pointcast\.xyz\/in-or-out\/og\.jpg"/);
  for (const f of ['three.module.min.js', 'three.core.min.js', 'office-noun.js', 'office-traits.js']) assert.ok(existsSync(new URL(`../public/one-point/vendor/${f}`, import.meta.url)), `borrowed from One point: ${f}`);
});

test('the microphone is only ever a loudness meter', () => {
  const ear = readFileSync(at('ear.js'), 'utf8');
  assert.doesNotMatch(ear, /MediaRecorder|fetch\(|sendBeacon|WebSocket|SpeechRecognition/);
  const game = readFileSync(at('game.js'), 'utf8');
  assert.doesNotMatch(game, /MediaRecorder|SpeechRecognition/);
  assert.match(game, /Nothing’s recorded or sent/);
});

test('One point plays on the same court, and standing in uses the real shots', () => {
  const one = (f) => new URL(`../public/one-point/${f}`, import.meta.url);
  const point = JSON.parse(readFileSync(one('point.json'), 'utf8'));
  const scene = readFileSync(one('scene.js'), 'utf8');
  const stand = readFileSync(one('standin.js'), 'utf8');
  assert.match(scene, /from '\.\.\/in-or-out\/court\.js'/);
  assert.match(stand, /const DINK = 6;\nconst BACK = 7;\nconst SPEED = 12;/);
  assert.deepEqual([6, 7, 12].map((i) => [point.shots[i].type, point.shots[i].hitter]), [['dink', 'near_right'], ['dink', 'far_left'], ['speed-up', 'near_right']]);
  assert.equal(point.players.find((p) => p.id === 'far_left').name, 'Calendar');
  assert.equal(point.players.find((p) => p.id === 'near_right').name, 'Coffee');
  assert.ok(Math.abs(point.shots[12].t_end - point.shots[12].t_hit - 0.52) < 0.005);
  const page = readFileSync(one('index.html'), 'utf8');
  for (const id of ['standin-open', 'standin', 'standin-big', 'standin-small', 'standin-go', 'standin-send', 'standin-back']) assert.match(page, new RegExp(`id="${id}"`));
  assert.match(page, /Victor Jehovskiy/);
  assert.match(page, /CC BY 3\.0/);
});
