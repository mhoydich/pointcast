import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { inspectHtml } from '../scripts/lib/discovery-audit.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const service = 'https://pointcast-drum-chain.mhoydich.chatgpt.site/';
for (const part of ['', 'stage/']) {
  const path = '/drum-chain/' + part;
  const url = 'https://pointcast.xyz' + path;
  test(path + ' exposes a public page, usable standalone link and correct service', () => {
    const html = read('public' + path + 'index.html');
    const data = inspectHtml(html, url);
    assert.equal(data.canonical, url);
    assert.equal(data.canonicalCount, 1);
    assert.equal(data.titleCount, 1);
    assert.equal(data.h1Count, 1);
    assert.equal(data.descriptionCount, 1);
    assert.ok(data.description.length >= 50 && data.description.length <= 160);
    assert.equal(data.noindex, false);
    assert.deepEqual(data.jsonLdErrors, []);
    assert.ok(data.jsonLdTypes.includes('WebApplication'));
    assert.ok(html.includes('src="' + service + part + '"'));
    assert.ok(html.includes('href="' + service + part + '" target="_top"'));
    assert.ok(html.includes('href="/drum-chain/' + (part ? '' : 'stage/') + '"'));
    assert.ok(html.includes('allow="autoplay; clipboard-write; fullscreen"'));
    assert.ok(read('public/drum-chain/room.css').includes('100dvh'));
  });
  test(path + ' is easy to find from the shared drum menu and machine indexes', () => {
    assert.equal(read('src/pages/sitemap-discovery.xml.ts').split("'" + url + "'").length, 2);
    assert.ok(read('public/llms.txt').includes('](' + url + ')'));
    assert.ok(read('src/components/DrumNav.astro').includes("'" + path + "'"));
  });
}
