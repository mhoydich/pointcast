import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { initializeProjectShowcase, initializeHomeDiscovery, getHomeDiscovery } from '../src/lib/home-project-showcase.mjs';
import { getPublishedProjects } from '../src/lib/home-published-projects.mjs';

function setup({ reduced = false, left = 0 } = {}) {
  const dom = new JSDOM(`<section data-project-showcase><button data-showcase-previous></button><button data-showcase-next></button><span data-showcase-counter></span><ol data-showcase-rail tabindex="0">${Array.from({ length: 8 }, (_, i) => `<li data-showcase-item><a href="/project-${i}/"><h3>Project ${i + 1}</h3></a></li>`).join('')}</ol><p data-showcase-status></p></section>`);
  const { window } = dom;
  window.matchMedia = () => ({ matches: reduced });
  const root = window.document.querySelector('section');
  const rail = root.querySelector('ol');
  const calls = [];
  let viewportWidth = 620;
  Object.defineProperties(rail, { scrollWidth: { get: () => 2560 }, clientWidth: { get: () => viewportWidth } });
  rail.scrollLeft = left;
  rail.getBoundingClientRect = () => ({ left: 0, right: viewportWidth });
  [...rail.children].forEach((item, index) => {
    item.getBoundingClientRect = () => ({ left: 4 + index * 320 - rail.scrollLeft, right: 304 + index * 320 - rail.scrollLeft });
  });
  rail.scrollTo = args => { calls.push(args); rail.scrollLeft = args.left; rail.dispatchEvent(new window.Event('scroll')); };
  const controller = initializeProjectShowcase(root);
  const key = (value, target = rail) => {
    const event = new window.KeyboardEvent('keydown', { key: value, bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event.defaultPrevented;
  };
  return { window, root, rail, calls, controller, key, resize(width) { viewportWidth = width; window.dispatchEvent(new window.Event('resize')); }, previous: root.querySelector('[data-showcase-previous]'), next: root.querySelector('[data-showcase-next]') };
}

test('controls stay bounded and do not wrap at either end, including between snap points', () => {
  const { root, rail, calls, previous, next, key } = setup();
  assert.equal(previous.getAttribute('aria-disabled'), 'true');
  previous.click();
  assert.equal(calls.length, 0);
  next.click();
  assert.equal(rail.scrollLeft, 320);
  rail.scrollLeft = 450;
  previous.click();
  assert.equal(rail.scrollLeft, 320);
  key('End');
  assert.equal(rail.scrollLeft, 1940);
  assert.equal(next.getAttribute('aria-disabled'), 'true');
  const count = calls.length;
  next.click();
  assert.equal(calls.length, count);
  assert.match(root.querySelector('[data-showcase-status]').textContent, /Project 8, 8 of 8/);
  previous.click();
  assert.equal(rail.scrollLeft, 1920);
  key('Home');
  assert.equal(rail.scrollLeft, 0);
});

test('rail keys navigate; links, Tab and vertical scrolling keep their native behavior', () => {
  const { key, rail } = setup();
  assert.equal(key('ArrowRight'), true);
  assert.equal(rail.scrollLeft, 320);
  for (const value of ['Tab', 'ArrowDown', 'ArrowUp', 'PageDown', ' ']) assert.equal(key(value), false);
  assert.equal(key('ArrowRight', rail.querySelector('a')), false);
});

test('reduced motion uses immediate movement and offscreen keyboard focus is revealed within the rail', () => {
  const { rail, next, calls } = setup({ reduced: true });
  next.click();
  assert.equal(calls.at(-1).behavior, 'instant');
  rail.querySelectorAll('a')[7].focus();
  assert.ok(rail.lastElementChild.getBoundingClientRect().right <= rail.clientWidth - 3);
  assert.equal(calls.at(-1).behavior, 'instant');
});

test('restored scroll state and resizing update boundaries; mounting is idempotent and cleans up', () => {
  const { window, root, rail, next, previous, calls, controller, resize } = setup({ left: 1940 });
  assert.equal(next.getAttribute('aria-disabled'), 'true');
  assert.equal(previous.getAttribute('aria-disabled'), 'false');
  assert.equal(initializeProjectShowcase(root), null);
  resize(300);
  assert.equal(next.getAttribute('aria-disabled'), 'false');
  controller.destroy();
  const count = calls.length;
  next.click();
  assert.equal(calls.length, count);
  assert.equal(root.hasAttribute('data-showcase-ready'), false);
  assert.ok(initializeProjectShowcase(root));
  rail.scrollLeft = 0;
  window.dispatchEvent(new window.Event('resize'));
  assert.equal(previous.getAttribute('aria-disabled'), 'true');
});

test('curated visuals resolve to existing verified catalog routes and original local assets', () => {
  const component = readFileSync(new URL('../src/components/HomeProjectShowcase.astro', import.meta.url), 'utf8');
  const catalog = JSON.parse(readFileSync(new URL('../src/data/home-latest-projects.json', import.meta.url), 'utf8'));
  const published = new Map(getPublishedProjects(catalog).map(project => [project.id, project]));
  const { projects, featured, catalogCount } = getHomeDiscovery(catalog);
  const ids = projects.map(project => project.id);
  assert.equal(featured.length, 8);
  assert.equal(ids.length, 14);
  assert.equal(projects.filter(project => project.facet === 'use').length, 6);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(catalogCount, published.size);
  for (const id of ids) assert.ok(published.has(id), `${id} needs publication evidence`);
  for (const [, path] of component.matchAll(/from '\.\.\/\.\.\/(public\/[^']+)'/g)) assert.ok(existsSync(new URL('../' + path, import.meta.url)), path);
  assert.ok(new Set(ids.map(id => published.get(id).group)).size >= 4);
  assert.doesNotMatch(component, /href="\/chain/);
  assert.ok(projects.every(project => project.action && project.mode && project.summary));
  assert.match(projects.find(project => project.id === 'hoydich-play').mode, /concept/i);
  assert.match(projects.find(project => project.id === 'weather-living-atlas').summary, /not a forecast/i);
});

test('a selected project without publication evidence cannot silently enter discovery', () => {
  const catalog = JSON.parse(readFileSync(new URL('../src/data/home-latest-projects.json', import.meta.url), 'utf8'));
  catalog.find(project => project.id === 'coffee').publication.state = 'pending';
  assert.throws(() => getHomeDiscovery(catalog), /coffee/);
});

function finderFixture({ reduced = false, historyBlocked = false, storageBlocked = false, dialogSupported = true, navigation = 'navigate' } = {}) {
  const projects = [{ id: 'coffee', facet: 'use' }, { id: 'toy', facet: 'see' }, { id: 'drum', facet: 'play' }];
  const dom = new JSDOM(`<a id="outside" href="/previous">Outside</a><section data-project-showcase><ol data-showcase-rail></ol><section data-discovery-finder data-layout="list"><h3 tabindex="-1">Finder</h3><div data-discovery-filters hidden>${['all','see','play','learn','use'].map(id => `<button data-discovery-filter="${id}">${id}</button>`).join('')}</div><div data-discovery-layouts hidden>${['list','grid'].map(id => `<button data-discovery-layout="${id}">${id}</button>`).join('')}</div><p data-discovery-count></p><ul data-discovery-results>${projects.map(project => `<li data-discovery-entry data-discovery-facet="${project.facet}" ${project.facet !== 'use' ? 'hidden' : ''}><a id="visit-${project.id}" href="/${project.id}/" data-discovery-link>${project.id}</a><button id="look-${project.id}" data-discovery-look="${project.id}" hidden>Look ${project.id}</button></li>`).join('')}</ul></section><dialog data-discovery-dialog><button data-discovery-close>Close</button><div data-preview-body></div></dialog>${projects.map(project => `<template data-discovery-preview="${project.id}"><h2 id="project-preview-title">${project.id}</h2><a id="preview-${project.id}" href="/${project.id}/" data-discovery-link>Open ${project.id}</a></template>`).join('')}</section>`, { url: 'https://pointcast.xyz/' });
  const { window } = dom, { document } = window;
  const root = document.querySelector('[data-project-showcase]');
  const dialog = root.querySelector('dialog');
  const rail = root.querySelector('ol');
  const animations = [];
  let y = 450, motionListener;
  Object.defineProperty(window, 'scrollY', { get: () => y });
  Object.defineProperty(document.documentElement, 'clientWidth', { get: () => window.innerWidth });
  window.scrollTo = args => { y = args.top ?? y; };
  rail.scrollTo = args => { rail.scrollLeft = args.left; };
  Object.defineProperty(window.performance, 'getEntriesByType', { value: () => [{ type: navigation }] });
  const motion = { matches: reduced, addEventListener: (_, callback) => { motionListener = callback; }, removeEventListener() {} };
  window.matchMedia = () => motion;
  for (const target of root.querySelectorAll('[data-preview-body],[data-discovery-results]')) target.animate = () => { const animation = { cancelled: false, cancel() { this.cancelled = true; } }; animations.push(animation); return animation; };
  if (dialogSupported) {
    dialog.showModal = () => { dialog.open = true; };
    dialog.close = () => { dialog.open = false; window.queueMicrotask(() => dialog.dispatchEvent(new window.Event('close'))); };
  }
  if (storageBlocked) Object.defineProperty(window, 'sessionStorage', { get() { throw new Error('Storage unavailable'); } });
  if (historyBlocked) window.history.pushState = () => { throw new Error('History unavailable'); };
  const controller = initializeHomeDiscovery(root);
  const click = selector => root.querySelector(selector).click();
  const pop = () => new Promise(resolve => window.addEventListener('popstate', resolve, { once: true }));
  return { window, document, root, rail, dialog, controller, click, pop, animations, changeMotion(value) { motion.matches = value; motionListener?.(); } };
}

test('finder filters and layout are explicit, keep control focus and preserve unrelated history state', () => {
  const f = finderFixture();
  f.window.history.replaceState({ layers: 'unchanged' }, '');
  const button = f.root.querySelector('[data-discovery-filter="see"]'); button.focus(); button.click();
  assert.equal(f.document.activeElement, button);
  assert.equal(f.root.querySelectorAll('[data-discovery-entry]:not([hidden])').length, 1);
  assert.equal(f.root.querySelector('[data-discovery-entry]:not([hidden])').dataset.discoveryFacet, 'see');
  f.click('[data-discovery-layout="grid"]');
  assert.equal(f.root.querySelector('[data-discovery-finder]').dataset.layout, 'grid');
  assert.equal(f.window.history.state.layers, 'unchanged');
  assert.equal(f.window.history.state.pcHomeDiscoveryV1.facet, 'see');
  f.click('[data-discovery-filter="all"]');
  assert.equal(f.root.querySelectorAll('[data-discovery-entry]:not([hidden])').length, 3);
});

test('preview Back restores filter, rail position, page position and the original trigger', async () => {
  const f = finderFixture();
  f.rail.scrollLeft = 680;
  f.click('[data-discovery-layout="grid"]');
  const trigger = f.root.querySelector('#look-coffee'); trigger.focus(); trigger.click();
  assert.equal(f.dialog.open, true);
  assert.equal(f.window.history.length, 2);
  assert.equal(f.document.activeElement, f.dialog.querySelector('[data-discovery-close]'));
  assert.equal(f.document.documentElement.style.overflow, 'hidden');
  const returned = f.pop(); f.window.history.back(); await returned;
  assert.equal(f.dialog.open, false);
  assert.equal(f.document.activeElement, trigger);
  assert.equal(f.rail.scrollLeft, 680);
  assert.equal(f.window.scrollY, 450);
  assert.equal(f.root.querySelector('[data-discovery-finder]').dataset.layout, 'grid');
  assert.equal(f.document.documentElement.style.overflow, '');
});

test('repeated open, rapid close and Forward never leave stacked modal history or stale close events', async () => {
  const f = finderFixture();
  for (let i = 0; i < 4; i++) {
    f.click('#look-coffee');
    const returned = f.pop();
    f.click('[data-discovery-close]'); f.click('[data-discovery-close]');
    await returned;
    assert.equal(f.dialog.open, false);
  }
  assert.equal(f.window.history.length, 2);
  const forward = f.pop(); f.window.history.forward(); await forward;
  assert.equal(f.dialog.open, true);
  assert.equal(f.dialog.querySelector('h2').textContent, 'coffee');
  const closed = f.pop(); f.window.history.back(); await closed;
  f.click('#look-coffee');
  await Promise.resolve();
  assert.equal(f.dialog.open, true);
});

test('Escape follows the same Back path and restores pre-existing page styles exactly', async () => {
  const f = finderFixture();
  f.document.documentElement.style.setProperty('overflow', 'auto', 'important');
  f.document.body.style.paddingRight = '8px';
  f.click('#look-coffee');
  const returned = f.pop();
  const event = new f.window.Event('cancel', { cancelable: true });
  f.dialog.dispatchEvent(event); await returned;
  assert.equal(event.defaultPrevented, true);
  assert.equal(f.document.documentElement.style.getPropertyValue('overflow'), 'auto');
  assert.equal(f.document.documentElement.style.getPropertyPriority('overflow'), 'important');
  assert.equal(f.document.body.style.paddingRight, '8px');
});

test('a stale native close event cannot dismiss a reopened dialog; a real native close still unwinds history', async () => {
  const f = finderFixture();
  f.click('#look-coffee');
  f.dialog.dispatchEvent(new f.window.Event('close'));
  assert.equal(f.dialog.open, true);
  assert.equal(f.window.history.state.pcHomePreviewV1.id, 'coffee');
  const returned = f.pop();
  f.dialog.close();
  await returned;
  assert.equal(f.dialog.open, false);
  assert.equal(f.window.history.state.pcHomePreviewV1, undefined);
  assert.equal(f.document.activeElement.id, 'look-coffee');
});

test('storage and history denial keep native project links and modal close usable', () => {
  const f = finderFixture({ storageBlocked: true, historyBlocked: true });
  f.click('[data-discovery-filter="all"]');
  f.click('#look-coffee');
  assert.equal(f.dialog.open, true);
  f.click('[data-discovery-close]');
  assert.equal(f.dialog.open, false);
  let linkWasUnintercepted = false;
  f.document.addEventListener('click', event => { linkWasUnintercepted = !event.defaultPrevented; event.preventDefault(); }, { once: true });
  f.click('#visit-coffee');
  assert.equal(linkWasUnintercepted, true);
  assert.equal(f.root.querySelector('#visit-coffee').getAttribute('href'), '/coffee/');
});

test('unsupported dialogs keep previews hidden while the finder remains functional', () => {
  const f = finderFixture({ dialogSupported: false });
  assert.equal(f.root.querySelector('#look-coffee').hidden, true);
  assert.equal(f.root.querySelector('[data-discovery-filters]').hidden, false);
  f.click('[data-discovery-filter="play"]');
  assert.equal(f.root.querySelector('[data-discovery-entry]:not([hidden])').dataset.discoveryFacet, 'play');
});

test('reduced motion suppresses transitions and a changed preference interrupts an active one', () => {
  const f = finderFixture();
  f.click('[data-discovery-filter="all"]');
  const animation = f.animations.at(-1);
  assert.ok(animation);
  f.changeMotion(true);
  assert.equal(animation.cancelled, true);
  const count = f.animations.length;
  f.click('#look-coffee');
  assert.equal(f.animations.length, count);
  f.controller.destroy();
  assert.equal(f.document.documentElement.style.overflow, '');
  assert.equal(f.root.hasAttribute('data-discovery-ready'), false);
});

test('reinitializing a returned page restores the saved layout, filter and rail without duplicate listeners', () => {
  const f = finderFixture();
  f.click('[data-discovery-filter="see"]');
  f.click('[data-discovery-layout="grid"]');
  f.rail.scrollLeft = 910;
  f.window.dispatchEvent(new f.window.Event('pagehide'));
  assert.equal(initializeHomeDiscovery(f.root), null);
  f.controller.destroy();
  f.rail.scrollLeft = 0;
  assert.ok(initializeHomeDiscovery(f.root));
  assert.equal(f.rail.scrollLeft, 910);
  assert.equal(f.root.querySelector('[data-discovery-finder]').dataset.layout, 'grid');
  assert.equal(f.root.querySelector('[data-discovery-entry]:not([hidden])').dataset.discoveryFacet, 'see');
});
