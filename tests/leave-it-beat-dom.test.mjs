// DOM integration only: court/audio are stubs, so this is not a visual browser check.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import * as beat from '../public/leave-it/beat.js';
import * as balls from '../public/leave-it/balls.js';
import * as W from '../public/leave-it/words.js';
const html = readFileSync(new URL('../public/leave-it/index.html', import.meta.url), 'utf8');
const code = readFileSync(new URL('../public/leave-it/game.js', import.meta.url), 'utf8').replace(/^import .*;$/gm, '');
const noop = () => {};
class Stub { constructor() { return new Proxy({ u: 0, hitterIndex: 0 }, { get: (obj, key) => key in obj ? obj[key] : noop }); } }
async function page(query, blocked = false) {
  const dom = new JSDOM(html, { url: `https://pointcast.xyz/leave-it/${query}`, runScripts: 'outside-only' });
  const w = dom.window, events = [], shares = [];
  Object.assign(w, beat, balls, { W, Kitchen: Stub, Park: Stub });
  // Use the actual counter with a failing transport to check that play continues.
  w.counter = () => beat.counter(event => { events.push(event); return Promise.reject(Error('down')); });
  w.matchMedia = () => ({ matches: true });
  w.requestAnimationFrame = noop;
  w.OfficeNoun = { forDay: () => ({ grid: [], name: 'Coffee' }) };
  w.HTMLCanvasElement.prototype.getContext = () => ({});
  w.HTMLCanvasElement.prototype.toDataURL = () => '';
  w.navigator.share = async ({ text }) => { shares.push(text); };
  w.document.fonts = { load: async () => {} };
  if (blocked) {
    w.Storage.prototype.getItem = () => { throw Error('blocked'); };
    w.Storage.prototype.setItem = () => { throw Error('blocked'); };
  }
  w.eval(code);
  await new Promise(r => setImmediate(r));
  assert.ok(w.__LI__);
  const el = id => w.document.getElementById(id);
  const finish = score => w.__LI__.finishWith(w.__LI__.balls.map((b, i) => i < score ? !b.out : b.out));
  return { w, el, events, shares, finish, close: () => dom.window.close() };
}
test('four requested entry cases render the right text in the DOM', async () => {
  for (const [query, lead, button, opens] of [
    ['', 'You’re at the net', 'Play today’s ten', 0],
    ['?b=8&n=Mo', 'Mo got 8 of 10. Same ten balls. Your go.', 'Beat 8', 1],
    ['?b=10', 'Somebody got all ten. You can only tie.', 'Tie it', 1],
    ['?b=99&n=<b>x</b>', 'You’re at the net', 'Play today’s ten', 0],
  ]) {
    const p = await page(query);
    try {
      assert.ok(p.el('lead').textContent.startsWith(lead));
      assert.equal(p.el('play').textContent, button);
      assert.equal(p.events.length, opens);
      assert.equal(p.el('lead').querySelector('b'), null);
    } finally { p.close(); }
  }
});
test('loss, retry, tie, win and sharing stay on the same ten; count once', async () => {
  const p = await page('?ten=2026-12-20&b=8&n=Mo');
  try {
    p.el('play').click();
    const ten = p.w.__LI__.balls.map(b => b.contact);
    p.finish(7);
    assert.equal(p.el('reply').textContent, 'You got 7. Mo got 8. So close.');
    assert.equal(p.el('reply'), p.el('end').querySelector('.card').firstElementChild);
    assert.equal(p.el('retry').hidden, false);
    assert.equal(p.el('end').querySelector('button').id, 'mine');
    p.el('your-name').value = '李 Mo';
    p.el('your-name').dispatchEvent(new p.w.Event('input'));
    assert.equal(p.w.localStorage.getItem('leave-it/name'), '李 Mo');
    p.el('mine').click(); p.el('mine').click();
    assert.ok(p.shares[0].startsWith('7 of 10 on Leave it? Beat that.\n'));
    const link = new URL(p.shares[0].split('\n')[1]);
    assert.equal(link.searchParams.get('ten'), '2026-12-20');
    assert.equal(link.searchParams.get('n'), '李 Mo');
    assert.equal(link.searchParams.get('b'), '7');
    p.el('retry').click();
    assert.deepEqual(p.w.__LI__.balls.map(b => b.contact), ten);
    for (const score of [8, 9, 10]) {
      p.finish(score);
      assert.equal(p.el('reply').textContent, score === 8 ? 'You both got 8.' : `You got ${score}. Mo got 8.`);
      assert.equal(p.el('retry').hidden, true);
      assert.equal(p.el('mine').hidden, false);
    }
    assert.equal(p.el('send').hidden, true);
    assert.deepEqual(p.events, ['open', 'done', 'sent']);
  } finally { p.close(); }
});
test('blocked local storage still allows a zero-score challenge and sharing', async () => {
  const p = await page('?b=0&n=Mo', true);
  try {
    assert.equal(p.el('play').textContent, 'Beat 0');
    p.el('play').click(); p.finish(1); p.el('mine').click();
    assert.equal(p.shares.length, 1);
  } finally { p.close(); }
});
