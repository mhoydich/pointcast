import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { initializeAtlas } from '../src/scripts/houston-rap.mjs';

const { JSDOM } = createRequire(import.meta.url)('jsdom');

function fixture(extra = '', url = 'https://pointcast.local/houston-rap/') {
  const dom = new JSDOM(`<!doctype html><main data-houston-atlas>
    <div data-profile-filters hidden>
      <label>Search <input data-profile-search type="search"></label>
      <label>Era <select data-profile-era>
        <option value="all">All</option><option value="foundations">Foundations</option>
        <option value="screw">Screw</option><option value="swisha">Swisha</option>
        <option value="new">New</option><option value="regional">Regional</option>
      </select></label>
      <button data-profile-reset type="button">Reset</button>
      <p data-profile-count role="status">Browse all profiles.</p>
    </div>
    <article id="profile-geto-boys" data-profile data-era="foundations" data-search="Geto Boys Rap-A-Lot Houston">Geto Boys</article>
    <article id="profile-dj-screw" data-profile data-era="screw" data-search="DJ Screw Screwed Up Click Houston">DJ Screw</article>
    <article id="profile-megan-thee-stallion" data-profile data-era="new" data-search="Megan Thee Stallion Houston women Beyoncé">Megan Thee Stallion</article>
    <article id="profile-ugk" data-profile data-era="regional" data-search="UGK Bun B Pimp C Port Arthur">UGK</article>
    <p data-profile-empty hidden>No matching profiles.</p>
    <nav data-map-controls hidden aria-label="Choose a place">
      <button type="button" data-place-toggle data-place="southside" aria-pressed="false">Southside</button>
      <button type="button" data-place-toggle data-place="northside" aria-pressed="true">Northside</button>
      <button type="button" data-place-toggle data-place="all" aria-pressed="false">All places</button>
    </nav>
    <section data-place="southside" id="southside">Southside context</section>
    <section data-place="northside" id="northside">Northside context</section>
    <p><a href="#southside">Read Southside</a> <a href="#northside">Read Northside</a></p>
    ${extra}
  </main><article id="profile-outside" data-profile data-era="new" data-search="outside">Outside root</article>`, { url });
  const root = dom.window.document.querySelector('[data-houston-atlas]');
  const one = (selector) => root.querySelector(selector);
  const all = (selector) => Array.from(root.querySelectorAll(selector));
  const fire = (element, name) => element.dispatchEvent(new dom.window.Event(name, { bubbles: true }));
  const visibleProfiles = () => all('[data-profile]').filter((element) => !element.hidden).map((element) => element.textContent);
  return { dom, root, one, all, fire, visibleProfiles };
}

test('no-JS markup exposes every profile and place with direct anchor links', () => {
  const { one, all, visibleProfiles } = fixture();
  assert.equal(visibleProfiles().length, 4);
  assert.ok(all('section[data-place]').every((element) => !element.hidden));
  assert.equal(one('[data-profile-filters]').hidden, true);
  assert.equal(one('[data-map-controls]').hidden, true);
  assert.equal(one('[data-profile-empty]').hidden, true);
  assert.equal(all('a[href^="#"]').length, 2);
});

test('initialization reveals controls, counts profiles, and honors the pressed place', () => {
  const { root, one, all, visibleProfiles } = fixture();
  initializeAtlas(root);
  assert.equal(one('[data-profile-filters]').hidden, false);
  assert.equal(one('[data-map-controls]').hidden, false);
  assert.equal(one('[data-profile-count]').textContent, '4 of 4 profiles');
  assert.equal(visibleProfiles().length, 4);
  assert.equal(one('#southside').hidden, true);
  assert.equal(one('#northside').hidden, false);
  assert.ok(all('[data-place-toggle]').every((button) => !button.hidden));
});

test('search handles case, accents, extra whitespace, and separate AND terms', () => {
  const { root, one, fire, visibleProfiles } = fixture();
  initializeAtlas(root);
  const search = one('[data-profile-search]');
  search.value = '  HOUSTON   SCREW  ';
  fire(search, 'input');
  assert.deepEqual(visibleProfiles(), ['DJ Screw']);
  search.value = 'BEYONCE';
  fire(search, 'input');
  assert.deepEqual(visibleProfiles(), ['Megan Thee Stallion']);
  assert.equal(one('[data-profile-count]').textContent, '1 of 4 profiles');
});

test('era and search both have to match, and reset restores all profiles', () => {
  const { root, one, fire, visibleProfiles } = fixture();
  initializeAtlas(root);
  const search = one('[data-profile-search]');
  const era = one('[data-profile-era]');
  search.value = 'houston';
  fire(search, 'input');
  era.value = 'new';
  fire(era, 'change');
  assert.deepEqual(visibleProfiles(), ['Megan Thee Stallion']);
  era.value = 'regional';
  fire(era, 'change');
  assert.deepEqual(visibleProfiles(), []);
  assert.equal(one('[data-profile-empty]').hidden, false);
  assert.equal(one('[data-profile-count]').textContent, '0 of 4 profiles');
  one('[data-profile-reset]').click();
  assert.equal(search.value, '');
  assert.equal(era.value, 'all');
  assert.equal(visibleProfiles().length, 4);
  assert.equal(one('[data-profile-empty]').hidden, true);
});

test('regional search preserves Port Arthur as a distinct place', () => {
  const { root, one, fire, visibleProfiles } = fixture();
  initializeAtlas(root);
  one('[data-profile-era]').value = 'regional';
  one('[data-profile-search]').value = 'port arthur';
  fire(one('[data-profile-search]'), 'input');
  assert.deepEqual(visibleProfiles(), ['UGK']);
});

test('native button clicks change panels, pressed states, and allow all places', () => {
  const { root, one, all } = fixture();
  initializeAtlas(root);
  const buttons = all('[data-place-toggle]');
  buttons[0].click();
  assert.equal(one('#southside').hidden, false);
  assert.equal(one('#northside').hidden, true);
  assert.deepEqual(buttons.map((button) => button.getAttribute('aria-pressed')), ['true', 'false', 'false']);
  buttons[2].click();
  assert.equal(one('#southside').hidden, false);
  assert.equal(one('#northside').hidden, false);
  assert.deepEqual(buttons.map((button) => button.getAttribute('aria-pressed')), ['false', 'false', 'true']);
  assert.ok(all('a[href^="#"]').every((anchor) => !anchor.hidden));
});

test('place values are compared directly and never interpolated into selectors', () => {
  const { root, one, dom } = fixture();
  const unusualId = 'place"]#<script>"';
  const button = dom.window.document.createElement('button');
  button.type = 'button';
  button.setAttribute('data-place-toggle', '');
  button.setAttribute('data-place', unusualId);
  const panel = dom.window.document.createElement('section');
  panel.setAttribute('data-place', unusualId);
  panel.textContent = 'Safe literal place';
  root.append(button, panel);
  initializeAtlas(root);
  assert.doesNotThrow(() => button.click());
  assert.equal(panel.hidden, false);
  assert.equal(one('#northside').hidden, true);
  assert.equal(button.getAttribute('aria-pressed'), 'true');
  assert.equal(root.querySelectorAll('script').length, 0);
});

test('search input is treated as text and cannot introduce markup', () => {
  const { root, one, fire, visibleProfiles } = fixture();
  initializeAtlas(root);
  one('[data-profile-search]').value = '<img src=x onerror=alert(1)>';
  fire(one('[data-profile-search]'), 'input');
  assert.deepEqual(visibleProfiles(), []);
  assert.equal(root.querySelectorAll('img,script').length, 0);
  assert.equal(one('[data-profile-empty]').textContent, 'No matching profiles.');
});

test('invalid place buttons leave the existing selection intact', () => {
  const { root, one } = fixture('<button type="button" data-place-toggle data-place="missing">Missing</button>');
  initializeAtlas(root);
  one('[data-place="missing"]').click();
  assert.equal(one('#northside').hidden, false);
  assert.equal(one('#southside').hidden, true);
});

test('repeated initialization shares one cleanup, which restores the no-JS state', () => {
  const { root, one, all, fire, visibleProfiles } = fixture();
  const destroy = initializeAtlas(root);
  assert.equal(initializeAtlas(root), destroy);
  one('[data-profile-search]').value = 'screw';
  fire(one('[data-profile-search]'), 'input');
  one('[data-place-toggle]').click();
  destroy();
  assert.equal(visibleProfiles().length, 4);
  assert.ok(all('section[data-place]').every((panel) => !panel.hidden));
  assert.equal(one('[data-profile-filters]').hidden, true);
  assert.equal(one('[data-map-controls]').hidden, true);
  assert.equal(one('[data-profile-empty]').hidden, true);
  assert.equal(one('[data-profile-count]').textContent, 'Browse all profiles.');
  assert.deepEqual(all('[data-place-toggle]').map((button) => button.getAttribute('aria-pressed')), ['false', 'true', 'false']);
  one('[data-profile-search]').value = 'ugk';
  fire(one('[data-profile-search]'), 'input');
  one('[data-place-toggle]').click();
  assert.equal(visibleProfiles().length, 4);
  assert.ok(all('section[data-place]').every((panel) => !panel.hidden));
  assert.doesNotThrow(destroy);
  const secondDestroy = initializeAtlas(root);
  assert.notEqual(secondDestroy, destroy);
  assert.deepEqual(visibleProfiles(), ['UGK']);
  secondDestroy();
});

test('enhancement is scoped to its root and leaves focus and tab order alone', () => {
  const { dom, root, one, all, fire } = fixture();
  initializeAtlas(root);
  const search = one('[data-profile-search]');
  search.focus();
  search.value = 'screw';
  fire(search, 'input');
  assert.equal(dom.window.document.activeElement, search);
  const tab = new dom.window.KeyboardEvent('keydown', { key: 'Tab', cancelable: true, bubbles: true });
  assert.equal(search.dispatchEvent(tab), true);
  assert.equal(tab.defaultPrevented, false);
  assert.ok(all('[data-place-toggle]').every((button) => !button.hasAttribute('tabindex')));
  const outside = dom.window.document.querySelector('main + article');
  assert.equal(outside.hidden, false);
});

test('empty roots and missing optional controls do not throw', () => {
  const dom = new JSDOM('<main data-houston-atlas><article data-profile data-era="new" data-search="test">One</article><p data-profile-count></p></main>');
  const root = dom.window.document.querySelector('main');
  assert.doesNotThrow(() => initializeAtlas(root));
  assert.equal(root.querySelector('[data-profile-count]').textContent, '1 of 1 profile');
  assert.doesNotThrow(() => initializeAtlas(null)());
  assert.doesNotThrow(() => initializeAtlas({})());
  assert.doesNotThrow(() => initializeAtlas(dom.window.document.createElement('main'))());
});

test('a nested internal anchor click reveals a hidden profile and preserves native behavior', () => {
  const { dom, root, one, fire, visibleProfiles } = fixture('<a href="#profile-megan-thee-stallion"><span>Newer voices</span></a>');
  initializeAtlas(root);
  const search = one('[data-profile-search]');
  const era = one('[data-profile-era]');
  search.value = 'screw';
  era.value = 'screw';
  fire(search, 'input');
  assert.deepEqual(visibleProfiles(), ['DJ Screw']);
  search.focus();
  const click = new dom.window.Event('click', { bubbles: true, cancelable: true });
  const anchor = one('a[href="#profile-megan-thee-stallion"]');
  assert.equal(anchor.querySelector('span').dispatchEvent(click), true);
  assert.equal(click.defaultPrevented, false);
  assert.equal(dom.window.document.activeElement, search);
  assert.equal(search.value, '');
  assert.equal(era.value, 'all');
  assert.equal(visibleProfiles().length, 4);
  assert.equal(one('[data-profile-count]').textContent, '4 of 4 profiles');
  assert.equal(one('[data-profile-empty]').hidden, true);
});

test('an internal anchor to a visible profile preserves the active filters', () => {
  const { dom, root, one, fire, visibleProfiles } = fixture('<a href="#profile-dj-screw">Screw</a>');
  initializeAtlas(root);
  one('[data-profile-search]').value = 'screw';
  fire(one('[data-profile-search]'), 'input');
  one('a[href="#profile-dj-screw"]').dispatchEvent(new dom.window.Event('click', { bubbles: true }));
  assert.equal(one('[data-profile-search]').value, 'screw');
  assert.deepEqual(visibleProfiles(), ['DJ Screw']);
});

test('hashchange reveals hidden profiles and updates the count and empty state', () => {
  const { dom, root, one, fire, visibleProfiles } = fixture();
  initializeAtlas(root);
  one('[data-profile-search]').value = 'no such artist';
  one('[data-profile-era]').value = 'screw';
  fire(one('[data-profile-search]'), 'input');
  assert.equal(one('[data-profile-empty]').hidden, false);
  dom.window.history.replaceState(null, '', '#profile-megan-thee-stallion');
  dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
  assert.equal(one('[data-profile-search]').value, '');
  assert.equal(one('[data-profile-era]').value, 'all');
  assert.equal(visibleProfiles().length, 4);
  assert.equal(one('[data-profile-count]').textContent, '4 of 4 profiles');
  assert.equal(one('[data-profile-empty]').hidden, true);
});

test('initial deep links decode safely and reveal targets hidden by existing form values', () => {
  const { root, one, visibleProfiles } = fixture('', 'https://pointcast.local/houston-rap/#profile%2Dmegan%2Dthee%2Dstallion');
  one('[data-profile-search]').value = 'screw';
  one('[data-profile-era]').value = 'screw';
  initializeAtlas(root);
  assert.equal(one('[data-profile-search]').value, '');
  assert.equal(one('[data-profile-era]').value, 'all');
  assert.equal(one('#profile-megan-thee-stallion').hidden, false);
  assert.equal(visibleProfiles().length, 4);
  assert.equal(one('[data-profile-count]').textContent, '4 of 4 profiles');
});

test('unknown or malformed hashes are safe and preserve filters when no profile matches', () => {
  const { dom, root, one, fire, visibleProfiles } = fixture('<a href="#%E0%A4%A">Malformed</a><a href="#profile-missing">Unknown</a>');
  initializeAtlas(root);
  one('[data-profile-search]').value = 'screw';
  fire(one('[data-profile-search]'), 'input');
  for (const hash of ['#%E0%A4%A', '#profile-missing', '#']) {
    dom.window.history.replaceState(null, '', hash);
    assert.doesNotThrow(() => dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange')));
  }
  one('a[href="#%E0%A4%A"]').dispatchEvent(new dom.window.Event('click', { bubbles: true }));
  one('a[href="#profile-missing"]').dispatchEvent(new dom.window.Event('click', { bubbles: true }));
  assert.equal(one('[data-profile-search]').value, 'screw');
  assert.deepEqual(visibleProfiles(), ['DJ Screw']);
  assert.equal(one('[data-profile-count]').textContent, '1 of 4 profiles');
});

test('profile IDs with selector punctuation or malformed escapes are compared literally', () => {
  for (const id of ['profile-\"]#<script>\"', 'profile-%E0%A4%A']) {
    const { dom, root, one, fire } = fixture();
    const profile = dom.window.document.createElement('article');
    profile.setAttribute('data-profile', '');
    profile.setAttribute('data-era', 'new');
    profile.setAttribute('data-search', 'literal profile');
    profile.id = id;
    const anchor = dom.window.document.createElement('a');
    anchor.setAttribute('href', `#${id.includes('%') ? id : encodeURIComponent(id)}`);
    root.append(profile, anchor);
    initializeAtlas(root);
    one('[data-profile-search]').value = 'screw';
    fire(one('[data-profile-search]'), 'input');
    assert.equal(profile.hidden, true);
    assert.doesNotThrow(() => anchor.dispatchEvent(new dom.window.Event('click', { bubbles: true })));
    assert.equal(profile.hidden, false);
    assert.equal(one('[data-profile-count]').textContent, '5 of 5 profiles');
    assert.equal(root.querySelectorAll('script').length, 0);
  }
});

test('fragment handling respects root containment and does not follow external links', () => {
  const { dom, root, one, fire, visibleProfiles } = fixture('<a href="#profile-outside">Outside profile</a><a href="/elsewhere/#profile-megan-thee-stallion">Other page</a>');
  const movedProfile = one('#profile-megan-thee-stallion');
  initializeAtlas(root);
  one('[data-profile-search]').value = 'screw';
  fire(one('[data-profile-search]'), 'input');
  one('a[href="#profile-outside"]').dispatchEvent(new dom.window.Event('click', { bubbles: true }));
  one('a[href="/elsewhere/#profile-megan-thee-stallion"]').dispatchEvent(new dom.window.Event('click', { bubbles: true }));
  const outsideAnchor = dom.window.document.createElement('a');
  outsideAnchor.setAttribute('href', '#profile-megan-thee-stallion');
  dom.window.document.body.append(outsideAnchor);
  outsideAnchor.dispatchEvent(new dom.window.Event('click', { bubbles: true }));
  assert.equal(one('[data-profile-search]').value, 'screw');
  assert.deepEqual(visibleProfiles(), ['DJ Screw']);
  dom.window.document.body.append(movedProfile);
  dom.window.history.replaceState(null, '', '#profile-megan-thee-stallion');
  dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
  assert.equal(one('[data-profile-search]').value, 'screw');
  assert.equal(movedProfile.hidden, true);
});

test('cleanup removes both delegated anchor and window hashchange listeners', () => {
  const { dom, root, one } = fixture('<a href="#profile-megan-thee-stallion">Newer voices</a>');
  const destroy = initializeAtlas(root);
  destroy();
  const target = one('#profile-megan-thee-stallion');
  target.hidden = true;
  one('[data-profile-search]').value = 'screw';
  one('[data-profile-era]').value = 'screw';
  one('[data-profile-count]').textContent = 'Untouched';
  one('a[href="#profile-megan-thee-stallion"]').dispatchEvent(new dom.window.Event('click', { bubbles: true }));
  dom.window.history.replaceState(null, '', '#profile-megan-thee-stallion');
  dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
  assert.equal(target.hidden, true);
  assert.equal(one('[data-profile-search]').value, 'screw');
  assert.equal(one('[data-profile-era]').value, 'screw');
  assert.equal(one('[data-profile-count]').textContent, 'Untouched');
});

test('initial deep-link recovery scrolls only the revealed target immediately without moving focus', () => {
  const { dom, root, one, all } = fixture('', 'https://pointcast.local/houston-rap/#profile-megan-thee-stallion');
  const scrolls = [];
  all('[data-profile]').forEach((profile) => {
    profile.scrollIntoView = (options) => scrolls.push({ id: profile.id, options });
  });
  const search = one('[data-profile-search]');
  search.value = 'screw';
  search.focus();
  initializeAtlas(root);
  assert.deepEqual(scrolls, [{
    id: 'profile-megan-thee-stallion',
    options: { behavior: 'auto', block: 'start' },
  }]);
  assert.equal(one('#profile-megan-thee-stallion').hidden, false);
  assert.equal(dom.window.document.activeElement, search);

  const visibleFixture = fixture('', 'https://pointcast.local/houston-rap/#profile-megan-thee-stallion');
  const visibleScrolls = [];
  visibleFixture.one('#profile-megan-thee-stallion').scrollIntoView = (options) => visibleScrolls.push(options);
  initializeAtlas(visibleFixture.root);
  assert.deepEqual(visibleScrolls, []);
});

test('hashchange scroll recovery runs only for hidden targets and clicks keep native scrolling', () => {
  const { dom, root, one, all, fire } = fixture('<a href="#profile-megan-thee-stallion">Newer voices</a>');
  const scrolls = [];
  all('[data-profile]').forEach((profile) => {
    profile.scrollIntoView = (options) => scrolls.push({ id: profile.id, options });
  });
  initializeAtlas(root);
  const search = one('[data-profile-search]');
  search.value = 'screw';
  fire(search, 'input');
  search.focus();
  dom.window.history.replaceState(null, '', '#profile-megan-thee-stallion');
  dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
  assert.deepEqual(scrolls, [{
    id: 'profile-megan-thee-stallion',
    options: { behavior: 'auto', block: 'start' },
  }]);
  assert.equal(dom.window.document.activeElement, search);

  for (const hash of ['#profile-megan-thee-stallion', '#profile-missing', '#%E0%A4%A']) {
    dom.window.history.replaceState(null, '', hash);
    dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
  }
  assert.equal(scrolls.length, 1);
  search.value = 'screw';
  fire(search, 'input');
  const click = new dom.window.Event('click', { bubbles: true, cancelable: true });
  one('a[href="#profile-megan-thee-stallion"]').dispatchEvent(click);
  assert.equal(one('#profile-megan-thee-stallion').hidden, false);
  assert.equal(click.defaultPrevented, false);
  assert.equal(scrolls.length, 1);
  // The native click may trigger hashchange after its own scroll; the target is
  // already visible by then, so enhancement must not scroll it a second time.
  dom.window.history.replaceState(null, '', '#profile-megan-thee-stallion');
  dom.window.dispatchEvent(new dom.window.HashChangeEvent('hashchange'));
  assert.equal(scrolls.length, 1);
});
