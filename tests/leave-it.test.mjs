import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { BALL_R, BASE, ballAt, howFar, makeSet } from '../public/leave-it/balls.js';
import { endHead, insight, shareText, sideView, strip, tally, verdict } from '../public/leave-it/words.js';

const at = (f) => new URL(`../public/leave-it/${f}`, import.meta.url);
const days = Array.from({ length: 120 }, (_, i) => new Date(Date.UTC(2026, 11, 26 + i)).toISOString().slice(0, 10));
const sets = days.map((d) => [d, makeSet(d)]);

test('the same day gives the same ten, and different days don’t', () => {
  const slim = (s) => JSON.stringify(s.map((b) => [b.kind, b.want, b.off, b.hit, b.contact, b.stop]));
  assert.equal(slim(makeSet('2026-12-27')), slim(makeSet('2026-12-27')));
  assert.equal(new Set(sets.map(([, s]) => slim(s))).size, sets.length);
});

test('every ten is a fair ten', () => {
  for (const [day, set] of sets) {
    assert.equal(set.length, 10);
    assert.ok(set.every(Boolean), `${day} is missing a ball`);
    const outs = set.filter((b) => b.out).length;
    assert.ok(outs >= 4 && outs <= 6, `${day} has ${outs} going out`);
    assert.notEqual(set[0].out, set[1].out, `${day}: one of the first two is out and one is in`);
    for (let i = 1; i < 10; i += 1) assert.ok(set[i].stop > 0.1, `${day} ball ${i + 1} stops before anybody could see it`);
    assert.ok(set[9].stop / set[9].tYou < set[0].stop / set[0].tYou, `${day}: the last ball should stop sooner than the first`);
  }
});

test('the balls clear the net, reach you, and land where they’re said to', () => {
  for (const [day, set] of sets) {
    for (const b of set) {
      const who = `${day} ball ${b.index + 1}`;
      assert.ok(b.clear > 0.1, `${who} hits the net`);
      assert.ok(b.zYou > 2 && b.zYou < 6, `${who} isn’t at you`);
      assert.ok(Math.abs(b.contact[0]) < 9.3, `${who} goes out at the side`);
      const p = ballAt(b.path, b.path.tBounce);
      assert.ok(Math.hypot(p[0] - b.contact[0], p[1] - b.contact[1]) < 0.01, `${who} lands somewhere else`);
      assert.ok(Math.abs(p[2] - BALL_R) < 0.01);
      assert.equal(b.contact[1] < BASE, b.out, who);
    }
  }
});

test('the rule on the fence is true of every ball in here', () => {
  for (const [day, set] of sets) {
    for (const b of set) {
      if (b.climbing) assert.ok(b.out && b.top.y < -7, `${day} ball ${b.index + 1} was still climbing and stayed in`);
      else assert.ok(b.top.y > -7, `${day} ball ${b.index + 1}`);
    }
  }
});

test('what gets said', () => {
  const names = { them: ['Coffee', 'Phone'], partner: 'Mug', me: 'Pencil' };
  for (const [, set] of sets.slice(0, 40)) {
    for (const b of set) {
      for (const hit of [true, false]) {
        const v = verdict({ ...b, hitterIndex: 1 }, hit, names, () => 0.42);
        assert.equal(v.word, b.out ? 'Out.' : 'In.');
        assert.equal(v.right, hit !== b.out);
        for (const line of [v.head, v.measure]) assert.doesNotMatch(line, /undefined|NaN|-\d/);
      }
    }
  }
  const set = makeSet('2026-12-27');
  const perfect = set.map((b) => !b.out);
  const t = tally(set, perfect, set.map((b) => b.stop));
  assert.equal(t.right, 10);
  assert.match(endHead(t), /^All ten/);
  assert.match(insight(t), /you let every one of them go\.$/);
  const swing = tally(set, set.map(() => true), []);
  assert.equal(swing.saved, set.filter((b) => b.out).length);
  assert.match(endHead(swing), /^You hit (four|five|six) that were going out, and let nothing good go\.$/);
  assert.match(insight(swing), /still climbing/);
  assert.equal([...strip(set, perfect)].length, 10);
  assert.match(shareText(t, set, perfect, true), /^Leave it\? 10 of 10 on today’s ten\n🟡{10}$/u);
  assert.equal(howFar(1.1), '13 inches');
  assert.equal(howFar(-3.17), '3 feet 2');
  assert.equal(howFar(4), '4 feet');
});

test('the drawing is to scale and has nothing broken in it', () => {
  const set = makeSet('2026-12-28');
  const one = sideView({ balls: [set[0]], hits: [true], single: true });
  const ten = sideView({ balls: set, hits: set.map(() => true), width: 360 });
  for (const svg of [one, ten]) assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
  assert.equal((ten.match(/class="fl /g) || []).length, 10);
});

test('the page has what it needs, says where it’s from, and has no coin on it', () => {
  const html = readFileSync(at('index.html'), 'utf8');
  for (const f of ['game.js', 'kitchen.js', 'court.js', 'balls.js', 'words.js', 'sound.js', 'style.css', 'og.jpg', 'cue.c']) assert.ok(existsSync(at(f)), f);
  assert.ok(statSync(at('og.jpg')).size < 400_000);
  assert.match(html, /330,271 hard balls/);
  assert.match(html, /92,510 of them were still climbing/);
  assert.match(html, /17 of those stayed in/);
  assert.match(html, /href="\/in-or-out\/"/);
  assert.doesNotMatch(html, /OFFICENOUN|pump\.fun|\$[A-Z]{4,}/);
});
