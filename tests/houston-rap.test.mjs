import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { JSDOM } = require('jsdom');
const data = JSON.parse(readFileSync(new URL('../src/data/houston-rap.json',import.meta.url),'utf8'));

test('every entry has resolvable evidence and unique stable identifiers',()=>{
  const sources = new Set(data.sources.map(source=>source.id));
  assert.equal(sources.size,data.sources.length);
  const eras = new Set(data.eras.map(era=>era.id));
  for (const group of [data.profiles,data.places]) assert.equal(new Set(group.map(entry=>entry.id)).size,group.length);
  for (const entry of [...data.profiles,...data.places,...data.timeline]) {
    assert.ok(entry.sources.length>0);
    for (const id of entry.sources) assert.ok(sources.has(id),`${id} must resolve`);
  }
  for (const profile of data.profiles) assert.ok(eras.has(profile.era));
});
test('listening goes to verified licensed catalogs or official destinations',()=>{
  for (const profile of data.profiles) {
    const url = new URL(profile.listen.url);
    assert.equal(url.protocol,'https:');
    assert.ok(['music.apple.com','open.spotify.com','www.youtube.com'].includes(url.hostname));
    assert.ok(['Licensed catalog','Official artist channel'].includes(profile.listen.kind));
  }
});
test('Port Arthur and scene affiliations remain explicit',()=>{
  const ugk = data.profiles.find(profile=>profile.id==='ugk');
  assert.equal(ugk.era,'regional');
  assert.equal(ugk.origin,'Formed in Port Arthur');
  const place = data.places.find(entry=>entry.id==='port-arthur');
  assert.match(place.text,/not a Houston origin/);
  assert.ok(data.profiles.filter(entry=>entry.era==='new'&&entry.tags.includes('women')).length>=3);
  assert.ok(data.editorialNotes.some(note=>/current contracts/.test(note)));
});
test('photo rights, location and generated-art disclosure travel with the data',()=>{
  const photo = data.imageCredits.find(entry=>entry.id==='megan-superbloom');
  assert.equal(photo.creator,'Valerie Albert');
  assert.equal(photo.license,'CC BY-SA 4.0');
  assert.match(photo.location,/Munich/);
  assert.match(photo.changes,/no crop/);
  for (const id of ['hero','technique']) {
    const art=data.imageCredits.find(entry=>entry.id===id);
    assert.equal(art.historicalDocument,false);
    assert.match(art.prompt,/Use case: stylized-concept/);
    assert.equal(art.generator,'OpenAI image_gen.imagegen');
  }
});

const renderedPath = process.env.HOUSTON_RENDERED_HTML || new URL('../dist/houston-rap/index.html',import.meta.url);
const rendered = existsSync(renderedPath) ? readFileSync(renderedPath,'utf8') : null;
test('actual rendered route has complete no-JS content, semantics and working anchors',{skip:!rendered},()=>{
  const document = new JSDOM(rendered).window.document;
  assert.equal(document.querySelectorAll('main').length,1);
  assert.equal(document.querySelectorAll('h1').length,1);
  assert.equal(document.querySelectorAll('[data-profile]').length,data.profiles.length);
  assert.equal(document.querySelectorAll('[data-place]:not([data-place-toggle])').length,data.places.length);
  assert.equal(document.querySelectorAll('[data-profile][hidden]').length,0);
  assert.equal(document.querySelectorAll('[data-place]:not([data-place-toggle])[hidden]').length,0);
  assert.ok(document.querySelector('[data-profile-filters]').hidden);
  assert.ok(document.querySelector('[data-map-controls]').hidden);
  const ids=[...document.querySelectorAll('[id]')].map(element=>element.id);
  assert.equal(new Set(ids).size,ids.length);
  for (const element of document.querySelectorAll('a[href^="#"]')) {
    assert.ok(document.getElementById(element.getAttribute('href').slice(1)),`missing ${element.getAttribute('href')}`);
  }
  for (const control of document.querySelectorAll('[aria-controls]')) {
    assert.ok(document.getElementById(control.getAttribute('aria-controls')));
  }
  for (const image of document.querySelectorAll('.houston-atlas img')) assert.ok(image.alt.length>0);
  assert.equal(document.querySelectorAll('iframe,audio,video').length,0);
  assert.match(document.querySelector('link[rel="canonical"]').href,/\/houston-rap\/?$/);
  assert.equal(document.querySelector('meta[name="author"]').content,data.author);
});
test('actual rendered map and filters initialize against production markup',{skip:!rendered},async()=>{
  const {initializeAtlas}=await import('../src/scripts/houston-rap.mjs');
  const dom = new JSDOM(rendered);
  const root=dom.window.document.querySelector('[data-houston-atlas]');
  initializeAtlas(root);
  const visible=selector=>[...root.querySelectorAll(selector)].filter(element=>!element.hidden);
  assert.equal(visible('[data-profile]').length,data.profiles.length);
  const era=root.querySelector('[data-profile-era]');era.value='new';era.dispatchEvent(new dom.window.Event('change'));
  assert.equal(visible('[data-profile]').length,4);
  const query=root.querySelector('[data-profile-search]');query.value='women';query.dispatchEvent(new dom.window.Event('input'));
  assert.equal(visible('[data-profile]').length,3);
  root.querySelector('[data-profile-reset]').click();
  assert.equal(visible('[data-profile]').length,data.profiles.length);
  for (const place of data.places) {
    const button=[...root.querySelectorAll('[data-place-toggle]')].find(element=>element.dataset.place===place.id);
    button.click();
    assert.equal(button.getAttribute('aria-pressed'),'true');
    assert.deepEqual(visible('[data-place]:not([data-place-toggle])').map(element=>element.dataset.place),[place.id]);
  }
  root.querySelector('[data-place-toggle][data-place="all"]').click();
  assert.equal(visible('[data-place]:not([data-place-toggle])').length,data.places.length);
});
