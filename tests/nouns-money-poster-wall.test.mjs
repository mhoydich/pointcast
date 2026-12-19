import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const root = new URL('../public/chain/posters/', import.meta.url);
const read = path => readFile(new URL(path, root));
const { editions } = JSON.parse(await read('editions.json'));
const { document } = new JSDOM(await read('index.html'), { url: 'https://pointcast.xyz/chain/posters/' }).window;
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('every previous release stays accessible, including links, filters, print files and receipts', async () => {
  const ids = new Set(editions.map(e => e.id));
  assert.equal(ids.size, editions.length);
  for (const id of ['original', 'small-ads', 'painted-notes', 'big-type', 'fine-print', 'sunny-side',
    'pocket-prayers', 'borrowed-light', 'froggos', 'town-blessings', 'yoga-club', 'atari-130xe']) assert.ok(ids.has(id), 'Lost edition ' + id);
  const all = Array.from(document.querySelectorAll('#wall .print'));
  assert.equal(all.length, editions.reduce((total, e) => total + e.count, 0));
  assert.equal(document.querySelector('[data-view="all"] span').textContent, String(all.length));
  assert.equal(new Set(all.map(a => a.dataset.id)).size, all.length);
  assert.equal(new Set(all.map(a => a.dataset.number || a.dataset.id)).size, all.length);
  const js = (await read('wall.js')).toString();
  const styles = new Set(Array.from(document.getElementById('kind').options, option => option.value));
  for (const edition of editions) {
    const link = document.querySelector('[data-view="' + edition.id + '"]');
    assert.equal(link.href, edition.url);
    assert.equal(link.querySelector('span').textContent, String(edition.count));
    const bytes = await read(edition.manifest);
    const { items } = JSON.parse(bytes);
    assert.equal(items.length, edition.count);
    assert.equal(hash(bytes), edition.sha256);
    const receipt = JSON.parse(await read(edition.receipt));
    assert.equal(receipt.file.sha256, edition.sha256);
    assert.equal(receipt.stamp.height, edition.block);
    assert.ok(js.includes(edition.sha256), 'Missing pinned manifest for ' + edition.id);
    for (const file of [edition.manifest, edition.receipt]) {
      assert.ok(document.querySelector('article a[download][href="' + file + '"]'), file);
    }
    for (const item of items) {
      const card = all.find(a => a.dataset.id === item.id);
      assert.equal(card.dataset.edition, edition.id);
      assert.ok(styles.has(card.dataset.kind), card.dataset.kind);
      const base = new URL(edition.manifest, document.URL);
      assert.equal(card.href, new URL(item.path, base).href);
      assert.equal(hash(await read(card.getAttribute('href'))), item.sha256);
      if (item.note) {
        const note = new URL(item.note.path, new URL(edition.manifest, root));
        assert.equal(hash(await readFile(note)), item.note.sha256);
      }
    }
  }
});

test('the prayer reader, both print sheets and the Froggos companion remain linked', () => {
  assert.ok(document.getElementById('reader'));
  for (const href of ['/pray/town-blessings/', 'pocket-prayers/', 'pocket-prayers/notes.pdf', 'pocket-prayers/posters.pdf', 'froggos-all/']) {
    assert.ok(document.querySelector('a[href="' + href + '"]'), href);
  }
});

test('Yoga Club links eight poses and the Moment poster to their credited artwork', async () => {
  const yoga = JSON.parse(await read('yoga-club/manifest.json'));
  assert.equal(yoga.items.length, 9);
  assert.equal(document.querySelector('a[href="yoga-club/"]').href, yoga.reader);
  for (const [n, item] of yoga.items.entries()) {
    assert.equal(item.id, 'YC' + String(n + 1).padStart(2, '0'));
    assert.equal(item.noun.license, 'CC0-1.0');
    assert.ok(item.froggo.objkt.endsWith('/' + item.froggo.tokenId));
    assert.notEqual(yoga.license, 'CC0-1.0');
    const img = document.querySelector('[data-id="' + item.id + '"] img');
    assert.ok(img.alt.includes(item.title));
    assert.equal((await read(img.getAttribute('src'))).toString('ascii', 8, 12), 'WEBP');
  }
});

test('The Prop Room keeps eight credited prints, their thumbnails and print book together', async () => {
  const dir = 'yoga-club/prop-room/';
  const edition = editions.find(e => e.id === 'prop-room');
  assert.equal(edition.manifest, dir + 'manifest.json');
  const release = JSON.parse(await read(edition.manifest));
  assert.equal(release.items.length, 8);
  assert.equal(document.querySelector('a[href="' + dir + '"]').href, release.reader);
  const page = new JSDOM(await read(dir + 'index.html'), { url: release.reader }).window.document;
  const pdf = page.getElementById('pdf').getAttribute('href');
  assert.equal(pdf, release.printBook.path);
  assert.equal(hash(await read(dir + pdf)), release.printBook.sha256);
  for (const [i, item] of release.items.entries()) {
    assert.equal(item.id, 'YC' + (10 + i));
    const link = page.querySelector('#rail a[data-id="' + item.id + '"]');
    assert.equal(link.getAttribute('href'), item.path);
    assert.equal(link.dataset.title, item.title);
    assert.equal(link.dataset.noun, String(item.noun.id));
    assert.equal(link.dataset.frog, String(item.froggo.tokenId));
    const image = link.querySelector('img');
    const src = dir + image.getAttribute('src');
    assert.equal(document.querySelector('[data-id="' + item.id + '"] img').getAttribute('src'), src);
    assert.equal((await read(src)).toString('ascii', 8, 12), 'WEBP');
  }
});

test('El Segundo Print Shop and Club Douze retain eight distinct Tez Dozen source credits', async () => {
  const sources = new Set();
  for (const id of ['el-segundo-print-shop', 'club-douze']) {
    const { items } = JSON.parse(await read(id + '/manifest.json'));
    assert.equal(items.length, 4);
    for (const item of items) {
      assert.equal(item.collection, 'Tez Dozen');
      assert.equal(item.sources.length, 1);
      assert.match(item.sources[0].url, /^https:\/\/objkt\.com\/tokens\/tezdozen\/\d+$/);
      sources.add(item.sources[0].url);
      const card = document.querySelector('[data-id="' + item.id + '"]');
      assert.equal(card.dataset.set, item.collection);
      assert.equal(card.querySelector('img').alt, item.alt);
      const bytes = await read(card.querySelector('img').getAttribute('src'));
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    }
  }
  assert.equal(sources.size, 8);
});
