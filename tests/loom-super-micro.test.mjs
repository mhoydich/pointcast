import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const source = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const guide = 'public/loom/super-micro/';

test('the wiki opens a tune without JS and edits only the chosen instrument and step', () => {
  const dom = new JSDOM(source(guide + 'index.html'), {runScripts: 'outside-only'});
  try {
    const doc = dom.window.document;
    const link = doc.querySelector('#play-score');
    const initial = 'https://pointcast-micro-club.mhoydich.workers.dev/orbit/#b51155-96-0-2';
    assert.equal(link.href, initial);
    dom.window.eval(source(guide + 'score.mjs'));
    const click = label => doc.querySelector('button[aria-label="' + label + '"]').click();
    click('Melody, step 1');
    click('Bass, step 8');
    click('Drums, step 2');
    assert.equal(link.href, initial.replace('b51155', 'b49157'));
    doc.querySelector('#reset').click();
    assert.equal(link.href, initial);
    assert.equal(doc.querySelector('button[aria-label="Bass, step 8"]').getAttribute('aria-pressed'), 'false');
  } finally {
    dom.window.close();
  }
});
