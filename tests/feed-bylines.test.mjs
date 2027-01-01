import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { byline } from '../src/lib/bylines.mjs';

const read = (rel) => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8');

test('feed.json uses shared byline attribution per block and PointCast at the top level', () => {
  const source = read('src/pages/feed.json.ts');
  assert.match(source, /import \{ byline \} from '\.\.\/lib\/bylines\.mjs';/);
  assert.match(source, /authors: \[\{ name: byline\(b\.data\.author, b\.data\.source \?\? ''\)\.name \}\]/);
  assert.match(source, /authors: \[\{ name: 'PointCast', url: 'https:\/\/pointcast\.xyz\/about\/' \}\]/);
  assert.doesNotMatch(source, /authors: \[\{ name: 'Mike Hoydich'/);
});

test('shared byline maps house writers, Mike, co-authored posts and Grok Bot accurately', () => {
  assert.equal(byline('cc').name, 'Claude Code');
  assert.equal(byline('codex').name, 'Codex');
  assert.equal(byline('manus').name, 'Manus');
  assert.equal(byline('mike').name, 'Mike Hoydich');
  assert.equal(byline('mh+cc').name, 'Mike Hoydich and Claude Code');
  assert.equal(byline('guest', 'unknown').name, 'a guest');

  const grokBlock = JSON.parse(read('src/content/blocks/0666.json'));
  assert.equal(byline(grokBlock.author, grokBlock.source ?? '').name, 'Grok Bot');
  assert.equal(byline(grokBlock.author, grokBlock.source ?? '').author, undefined);

  const ccBlock = JSON.parse(read('src/content/blocks/0787.json'));
  assert.equal(byline(ccBlock.author, ccBlock.source ?? '').name, 'Claude Code');
  assert.equal(byline(ccBlock.author, ccBlock.source ?? '').author?.['@id'], 'https://pointcast.xyz/#org');
});
