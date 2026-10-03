/** Progressive enhancement for the Houston rap atlas. No network or storage. */
const activeAtlases = new WeakMap();

function normalizeSearch(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Enhance one [data-houston-atlas] root and return an idempotent cleanup.
 * Repeated calls on an active root return its existing cleanup function.
 * Cleanup restores the original visibility, count, and pressed state.
 */
export function initializeAtlas(root) {
  if (!root || typeof root.querySelectorAll !== 'function') return () => {};
  if (activeAtlases.has(root)) return activeAtlases.get(root);

  const restorers = [];
  const removers = [];
  const preserveAttribute = (element, name) => {
    if (!element) return;
    const original = element.getAttribute(name);
    restorers.push(() => {
      if (original === null) element.removeAttribute(name);
      else element.setAttribute(name, original);
    });
  };
  const listen = (element, event, listener) => {
    if (!element) return;
    element.addEventListener(event, listener);
    removers.push(() => element.removeEventListener(event, listener));
  };

  const filters = root.querySelector('[data-profile-filters]');
  const search = root.querySelector('[data-profile-search]');
  const era = root.querySelector('[data-profile-era]');
  const reset = root.querySelector('[data-profile-reset]');
  const count = root.querySelector('[data-profile-count]');
  const empty = root.querySelector('[data-profile-empty]');
  const profiles = Array.from(root.querySelectorAll('[data-profile]'));
  const searchableProfiles = profiles.map((element) => ({
    element,
    era: element.getAttribute('data-era') || '',
    text: normalizeSearch(element.getAttribute('data-search') || ''),
  }));

  [filters, empty, ...profiles].forEach((element) => preserveAttribute(element, 'hidden'));
  if (count) {
    const originalCount = count.textContent;
    restorers.push(() => { count.textContent = originalCount; });
  }

  const filterProfiles = () => {
    const terms = normalizeSearch(search?.value || '').split(' ').filter(Boolean);
    const selectedEra = era?.value || 'all';
    let visibleCount = 0;
    searchableProfiles.forEach((profile) => {
      const matchesEra = selectedEra === 'all' || profile.era === selectedEra;
      const matchesSearch = terms.every((term) => profile.text.includes(term));
      const visible = matchesEra && matchesSearch;
      profile.element.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (count) count.textContent = `${visibleCount} of ${profiles.length} ${profiles.length === 1 ? 'profile' : 'profiles'}`;
    if (empty) empty.hidden = visibleCount !== 0;
  };

  const resetProfiles = () => {
    if (search) search.value = '';
    if (era) era.value = 'all';
    filterProfiles();
  };
  listen(search, 'input', filterProfiles);
  listen(era, 'change', filterProfiles);
  listen(reset, 'click', resetProfiles);
  if (filters) filters.hidden = false;
  filterProfiles();

  const view = root.ownerDocument?.defaultView;
  const revealProfileForHash = (hash) => {
    if (typeof hash !== 'string' || !hash.startsWith('#') || hash.length < 2) return;
    const literalId = hash.slice(1);
    let id = literalId;
    try { id = decodeURIComponent(literalId); } catch { /* Keep malformed fragments literal. */ }
    const target = profiles.find((profile) => profile.id === id && root.contains(profile));
    if (target?.hidden) {
      resetProfiles();
      return target;
    }
  };
  const revealAndScrollProfileForHash = (hash) => {
    const revealedTarget = revealProfileForHash(hash);
    // Hash navigation may have tried to scroll while this profile was hidden.
    // Use immediate scrolling so this recovery also respects reduced motion.
    revealedTarget?.scrollIntoView?.({ behavior: 'auto', block: 'start' });
  };
  listen(root, 'click', (event) => {
    const anchor = event.target?.closest?.('a[href^="#"]');
    if (anchor && root.contains(anchor)) revealProfileForHash(anchor.getAttribute('href'));
    // Native anchor navigation performs the scroll and keyboard focus.
  });
  listen(view, 'hashchange', () => revealAndScrollProfileForHash(view.location.hash));
  revealAndScrollProfileForHash(view?.location.hash);

  const mapControls = root.querySelector('[data-map-controls]');
  const placeButtons = Array.from(root.querySelectorAll('[data-place-toggle]'));
  // Toggle buttons also have data-place; only the content panels get hidden.
  const placePanels = Array.from(root.querySelectorAll('[data-place]:not([data-place-toggle])'));
  const placeIds = new Set(placePanels.map((panel) => panel.getAttribute('data-place')));
  const isValidPlace = (id) => id === 'all' || placeIds.has(id);
  [mapControls, ...placePanels].forEach((element) => preserveAttribute(element, 'hidden'));
  placeButtons.forEach((button) => preserveAttribute(button, 'aria-pressed'));

  const selectPlace = (id) => {
    if (!isValidPlace(id)) return;
    placePanels.forEach((panel) => {
      panel.hidden = id !== 'all' && panel.getAttribute('data-place') !== id;
    });
    placeButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-place') === id));
    });
  };

  if (placePanels.length && placeButtons.length) {
    placeButtons.forEach((button) => listen(button, 'click', () => {
      selectPlace(button.getAttribute('data-place'));
    }));
    const initialButton = placeButtons.find((button) =>
      button.getAttribute('aria-pressed') === 'true' && isValidPlace(button.getAttribute('data-place'))
    ) || placeButtons.find((button) => isValidPlace(button.getAttribute('data-place')));
    if (initialButton) {
      selectPlace(initialButton.getAttribute('data-place'));
      if (mapControls) mapControls.hidden = false;
    }
  }

  let destroyed = false;
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    removers.forEach((remove) => remove());
    restorers.forEach((restore) => restore());
    activeAtlases.delete(root);
  };
  activeAtlases.set(root, destroy);
  return destroy;
}
