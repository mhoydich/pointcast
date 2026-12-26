import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const root = new URL('../public/nouns-money/', import.meta.url);
const [html, app, rawCatalog] = await Promise.all([
  readFile(new URL('gallery/index.html', root), 'utf8'),
  readFile(new URL('gallery/app.js', root), 'utf8'),
  readFile(new URL('collected/manifest.json', root), 'utf8'),
]);
const catalog = JSON.parse(rawCatalog);
const atlas = 'many-worlds-atlas';
const california = 'atlas-01-california';
const gallery = 'https://pointcast.xyz/nouns-money/gallery/';
const piece = '#piece=' + california;
const reverse = piece + '&collection=' + atlas + '&side=back';

async function openGallery(t, hash = '') {
  const dom = new JSDOM(html, { url: gallery + hash, runScripts: 'outside-only' });
  const { window } = dom;
  const { document } = window;
  t.after(() => window.close());
  window.fetch = async () => ({ ok: true, json: async () => catalog });
  window.matchMedia = () => ({ matches: true });
  window.HTMLElement.prototype.scrollIntoView = () => {};
  const dialog = document.getElementById('inspector');
  dialog.showModal = () => dialog.setAttribute('open', '');
  dialog.close = () => {
    dialog.removeAttribute('open');
    dialog.dispatchEvent(new window.Event('close'));
  };
  window.eval(app);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(document.getElementById('gallery').getAttribute('aria-busy'), 'false');
  return { window, id: name => document.getElementById(name) };
}

test('gallery shares the selected Atlas collection and side, and a recipient can open the matching proof', async t => {
  const sender = await openGallery(t, '#collection=' + atlas);
  sender.id('gallery').querySelector('button.art-open').click();
  assert.equal(sender.id('face-label').textContent, 'Front / 01');
  sender.id('flip').click();
  assert.equal(sender.window.location.hash, reverse);
  // With no Clipboard API the transferable URL is still available in the copy field.
  sender.id('share').click();
  assert.equal(sender.id('share-fallback').value, gallery + reverse);
  sender.id('flip').click();
  assert.equal(sender.id('share-fallback').hidden, true);
  assert.equal(sender.id('feedback').textContent, '');
  const receiver = await openGallery(t, reverse);
  assert.equal(receiver.id('collection').value, atlas);
  assert.equal(receiver.id('piece-title').textContent, 'PACIFIC BLOOM');
  assert.equal(receiver.id('face-label').textContent, 'Back / 02');
  assert.ok(receiver.id('piece-image').src.endsWith('01-california-back.webp'));
  const proof = receiver.id('atlas-proof-link');
  assert.equal(proof.textContent, 'Open whole-Noun proof');
  assert.equal(proof.getAttribute('href'), '/nouns-money/atlas-proof/?edition=' + california + '&side=back');
  receiver.id('flip').click();
  assert.equal(proof.getAttribute('href'), '/nouns-money/atlas-proof/?edition=' + california + '&side=front');
  receiver.id('piece-next').click();
  assert.equal(receiver.id('piece-title').textContent, 'ELECTRIC BOROUGH');
  assert.ok(receiver.id('atlas-proof-link').href.endsWith('edition=atlas-02-new-york&side=front'));
  receiver.id('close').click();
  assert.equal(receiver.window.location.hash, '#collection=' + atlas);
});

test('legacy piece URLs open on the front and a one-sided archive entry never offers an Atlas proof', async t => {
  const legacy = await openGallery(t, piece);
  assert.equal(legacy.id('face-label').textContent, 'Front / 01');
  assert.equal(legacy.id('collection').value, 'all');
  const preview = catalog.entries.find(entry => entry.kind === 'preview' && !entry.back);
  const archive = await openGallery(t, '#piece=' + preview.id + '&side=back');
  assert.equal(archive.id('piece-image').getAttribute('src'), preview.image);
  assert.equal(archive.id('flip').hidden, true);
  assert.equal(archive.id('atlas-proof-link'), null);
});
