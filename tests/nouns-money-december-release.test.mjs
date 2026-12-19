import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const base = new URL('../public/nouns-money/december-2026/', import.meta.url);
const read = file => readFile(new URL(file, base));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const digest = '5ea728e2b4ab01f995374484df1b74699bf1de2fe396cba7ca27887161885d6b';

test('published Atlas, mobile PDF and research report match the reviewed editions', async () => {
  for (const [name, expected] of [
    ['Many-Worlds-Atlas.html', '446b1996e6e91e6c21ddf5e902e029ded5a66dcf95da3427b03f0b117a9a3ffb'],
    ['Nouns-Money-Pocket-112.pdf', '4bb834040706bd6567c57f695f025548cf117a73b2bd22dd962b872d5f5bd6bc'],
    ['holders/index.html', '55327ddcf1cdc90fa9d3b4973f97353f5f4eecd6b4a249228c3a48af09406c2f']
  ]) assert.equal(hash(await read(name)), expected, name);
});

test('the original is available only after the user requests it and every part verifies', async t => {
  const { window } = new JSDOM(await read('index.html'), { runScripts: 'outside-only' });
  t.after(() => window.close());
  const get = id => window.document.getElementById(id);
  Object.defineProperty(window, 'crypto', { value: globalThis.crypto });
  window.Blob = Blob;
  let corrupt = true, calls = 0, result;
  window.URL.createObjectURL = blob => { result = blob; return 'blob:poster-book'; };
  window.fetch = async name => {
    assert.match(name, /^original\/book-[0-3]\.bin$/);
    const part = await read(name);
    calls++;
    if (corrupt && name.endsWith('3.bin')) part[0] ^= 1;
    return new Response(part);
  };
  window.eval((await read('original.js')).toString());
  const prepare = get('prepare');
  const save = get('original');
  const wait = async () => {
    for (let i = 0; i < 1000 && prepare.disabled && save.hidden; i++) {
      await new Promise(resolve => setTimeout(resolve, 10));
    }
  };
  assert.equal(calls, 0);
  prepare.click();
  await wait();
  assert.equal(calls, 4);
  assert.ok(save.hidden && !save.hasAttribute('href'));
  assert.equal(prepare.disabled, false);
  corrupt = false;
  prepare.click();
  await wait();
  assert.equal(calls, 8);
  assert.equal(save.hidden, false);
  assert.equal(result.type, 'application/pdf');
  assert.equal(hash(new Uint8Array(await result.arrayBuffer())), digest);
});
