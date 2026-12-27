import test from 'node:test';
import assert from 'node:assert/strict';
import { readScore, cleanName, answer, scoreLink, counter } from '../public/leave-it/beat.js';

test('only whole scores zero through ten are challenges', () => {
  for (let i = 0; i <= 10; i++) assert.equal(readScore(String(i)), i);
  for (const value of [null, undefined, 8, '', '99', '-1', '1.0', '1e0', '+8', ' 8', '08', '8\n']) assert.equal(readScore(value), null);
});
test('names stay short Unicode text and the shared set survives encoding', () => {
  assert.equal(cleanName(" Zoë 李 O'Neil "), "Zoë 李 O'Neil");
  assert.equal(cleanName('a'.repeat(30)), 'a'.repeat(12));
  assert.equal(cleanName('नमस्ते'), 'नमस्ते');
  assert.doesNotMatch(cleanName('<b>x</b>😈&?'), /[<>/&?😈]/u);
  assert.equal(cleanName('e\u0301'), 'é');
  const url = new URL(scoreLink('2026-12-26', 9, 'Mo'));
  assert.equal(url.searchParams.get('ten'), '2026-12-26');
  assert.equal(url.searchParams.get('b'), '9');
  assert.equal(url.searchParams.get('n'), 'Mo');
  assert.equal(new URL(scoreLink('abcde', 0, '')).searchParams.has('n'), false);
});
test('win, loss, tie, and unnamed answers', () => {
  assert.equal(answer(9, 8, 'Mo'), 'You got 9. Mo got 8.');
  assert.equal(answer(7, 8, 'Mo'), 'You got 7. Mo got 8. So close.');
  assert.equal(answer(8, 8, 'Mo'), 'You both got 8.');
  assert.equal(answer(10, 9, ''), 'You got 10. Somebody got 9.');
});
test('events are once each per page view, even if the counter fails', async () => {
  const events = [], count = counter((event) => { events.push(event); return Promise.reject(new Error('offline')); });
  for (let i = 0; i < 3; i++) for (const event of ['open', 'done', 'sent']) count(event);
  await new Promise((r) => setImmediate(r));
  assert.deepEqual(events, ['open', 'done', 'sent']);
  assert.doesNotThrow(() => counter(() => { throw new Error('offline'); })('open'));
});
