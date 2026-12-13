import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const publicDir = new URL('../public/', import.meta.url);
const read = path => readFile(new URL(path, publicDir), 'utf8');
const directory = JSON.parse(await read('nouns-money/links/index.json'));
const wall = JSON.parse(await read('chain/posters/editions.json'));
const { document } = new JSDOM(await read('nouns-money/links/index.html')).window;
const rows = [...document.querySelectorAll('#entries .row')];

test('all current poster editions are listed under Collect and Posters before JavaScript runs', () => {
  const collection = directory.groups.find(group => group.id === 'look').links;
  const posterRows = rows.filter(row => ['Posters', 'Collect'].every(tag => row.dataset.tag.split(' ').includes(tag)));
  const htmlURLs = posterRows.map(row => row.querySelector('a').href);
  for (const { url, title } of wall.editions) {
    assert.ok(collection.some(link => link.url === url), `${title} missing from Look & collect in JSON`);
    assert.ok(htmlURLs.includes(url), `${title} missing from Posters in HTML`);
  }
});

test('the unfiltered directory and JSON advertise the same unique destinations and count', () => {
  const jsonURLs = directory.groups.flatMap(group => group.links.map(link => link.url));
  const htmlURLs = rows.map(row => row.querySelector('a').href);
  assert.equal(new Set(jsonURLs).size, jsonURLs.length);
  assert.deepEqual(htmlURLs.sort(), jsonURLs.sort());
  assert.equal(directory.count, jsonURLs.length);
  assert.equal(document.getElementById('count').textContent, `${jsonURLs.length} links`);
});
