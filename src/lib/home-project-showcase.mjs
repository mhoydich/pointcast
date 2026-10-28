import { getPublishedProjects } from './home-published-projects.mjs';

export const DISCOVERY_FACETS = Object.freeze([
  { id: 'all', label: 'All' }, { id: 'see', label: 'See' },
  { id: 'play', label: 'Play' }, { id: 'learn', label: 'Learn' },
  { id: 'use', label: 'Use' },
]);

// A small editorial selection, not a replacement for the catalog. Availability
// still passes the same public-publication admission as /latest/.
const DISCOVERY = [
  { id: 'hoydich-play', facet: 'see', mode: 'Toy concept', action: 'See the toy concept', summary: 'A robot-dinosaur idea, from the brand book to the manufacturing questions.' },
  { id: 'drum-club', facet: 'play', mode: 'Browser instrument', action: 'Play the keyboard', summary: 'Make your keyboard an instrument, build a loop and play with a reactive band.' },
  { id: 'baseball', facet: 'play', mode: 'Essay + interactive inning', action: 'Read & play an inning', summary: 'The field, the pauses and the people beside you. Read, play and keep a little memory.' },
  { id: 'pocket-rocks', facet: 'see', mode: 'Procedural art', action: 'Find a rock', summary: 'Turn a digital specimen and build your own little cabinet of treasures.' },
  { id: 'weather-living-atlas', facet: 'learn', mode: 'Historical atlas', action: 'Explore the atlas', summary: 'South Bay climate history and seasonal living. A study, not a forecast.' },
  { id: 'mobility-2030', facet: 'see', mode: 'Design concepts', action: 'See the three concepts', summary: 'Three personal-transit visions and the engineering questions still to answer.' },
  { id: 'books', facet: 'learn', mode: 'Reading companions', action: 'Find a book', summary: 'Twenty reading doors, with book companions and a map of connections.' },
  { id: 'lucky-cat-v2', facet: 'play', mode: 'Browser game', action: 'Catch a little luck', summary: 'Catch glowing sparks, take a focus break and meet sixty original cat companions.' },
  { id: 'coffee', facet: 'use', mode: 'Guide + calculators', action: 'Compare brew costs', summary: 'Local coffee notes and brew-cost tools. Group buying remains a proposal.' },
  { id: 'almanac', facet: 'use', mode: 'Daily reference', action: 'Check sun & tide', summary: 'Sun, moon, daylight and tide for El Segundo and the South Bay.' },
  { id: 'catan-clock', facet: 'use', mode: 'Table tool', action: 'Start the table clock', summary: 'Keep score, time turns and roll dice for a Catan night on one phone.' },
  { id: 'pointcast-chartmaker', facet: 'use', mode: 'Chart lab', action: 'Explore chart tools', summary: 'PointCast data and browser-local chart experiments. Some sources need a connection.' },
  { id: 'ritual-clock', facet: 'use', mode: 'Browser tool · local', action: 'Mark a daily rhythm', summary: 'A small collector rhythm board. Marks stay in this browser, without sync.' },
  { id: 'bread', facet: 'use', mode: 'Guide + calculators', action: 'Compare loaf costs', summary: 'Local bread notes and loaf-cost tools. Group buying remains a proposal.' },
];

export function getHomeDiscovery(catalog) {
  const published = getPublishedProjects(catalog);
  const byId = new Map(published.map(project => [project.id, project]));
  const projects = DISCOVERY.map((presentation, index) => {
    const project = byId.get(presentation.id);
    if (!project) throw new Error(`Discovery project needs verified publication evidence: ${presentation.id}`);
    return { ...project, ...presentation, featured: index < 8 };
  });
  return { projects, featured: projects.filter(project => project.featured), catalogCount: published.length };
}

/** A native scrolling list, enhanced with bounded controls. No timers or fetches. */
export function initializeProjectShowcase(root) {
  if (!root || root.hasAttribute('data-showcase-ready')) return null;
  const rail = root.querySelector('[data-showcase-rail]');
  const items = [...root.querySelectorAll('[data-showcase-item]')];
  const previous = root.querySelector('[data-showcase-previous]');
  const next = root.querySelector('[data-showcase-next]');
  const counter = root.querySelector('[data-showcase-counter]');
  const status = root.querySelector('[data-showcase-status]');
  if (!rail || !items.length || !previous || !next) return null;
  const view = root.ownerDocument.defaultView;
  const reducedMotion = view.matchMedia?.('(prefers-reduced-motion: reduce)');
  const maxScroll = () => Math.max(0, rail.scrollWidth - rail.clientWidth);
  const positions = () => {
    const box = rail.getBoundingClientRect();
    return items.map(item => item.getBoundingClientRect().left - box.left + rail.scrollLeft - 4);
  };
  const currentIndex = () => {
    const offsets = positions();
    return offsets.reduce((closest, offset, index) => Math.abs(offset - rail.scrollLeft) < Math.abs(offsets[closest] - rail.scrollLeft) ? index : closest, 0);
  };
  const update = () => {
    previous.setAttribute('aria-disabled', String(rail.scrollLeft <= 2));
    next.setAttribute('aria-disabled', String(rail.scrollLeft >= maxScroll() - 2));
    if (counter) counter.textContent = `${String(currentIndex() + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  };
  const moveTo = (left, behavior = reducedMotion?.matches ? 'instant' : 'smooth') => {
    rail.scrollTo({ left: Math.min(maxScroll(), Math.max(0, left)), behavior });
    update();
  };
  const announce = index => {
    if (status) status.textContent = `${items[index].querySelector('h3')?.textContent ?? 'Project'}, ${index + 1} of ${items.length}.`;
  };
  const step = direction => {
    if (direction < 0 && rail.scrollLeft <= 2 || direction > 0 && rail.scrollLeft >= maxScroll() - 2) return;
    const offsets = positions();
    // Move relative to the actual scroll position, including between snap points.
    const index = direction > 0
      ? offsets.findIndex(offset => offset > rail.scrollLeft + 3)
      : offsets.findLastIndex(offset => offset < rail.scrollLeft - 3);
    const target = index < 0 ? direction > 0 ? items.length - 1 : 0 : index;
    moveTo(offsets[target]);
    announce(target);
  };
  const onPrevious = () => step(-1);
  const onNext = () => step(1);
  const onKey = event => {
    // Links keep their native keyboard behavior; Tab can leave the rail freely.
    if (event.target !== rail || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home' || event.key === 'End') {
      const index = event.key === 'Home' ? 0 : items.length - 1;
      moveTo(event.key === 'Home' ? 0 : maxScroll());
      announce(index);
    } else step(event.key === 'ArrowRight' ? 1 : -1);
  };
  const onFocus = event => {
    const item = event.target.closest?.('[data-showcase-item]');
    if (!item) return;
    const bounds = item.getBoundingClientRect();
    const viewport = rail.getBoundingClientRect();
    if (bounds.left < viewport.left + 3) moveTo(rail.scrollLeft + bounds.left - viewport.left - 4, 'instant');
    else if (bounds.right > viewport.right - 3) moveTo(rail.scrollLeft + bounds.right - viewport.right + 4, 'instant');
  };
  previous.addEventListener('click', onPrevious);
  next.addEventListener('click', onNext);
  rail.addEventListener('scroll', update, { passive: true });
  rail.addEventListener('keydown', onKey);
  rail.addEventListener('focusin', onFocus);
  view.addEventListener('resize', update);
  // Observe layout changes as well as viewport changes (e.g. browser back).
  const observer = view.ResizeObserver ? new view.ResizeObserver(update) : null;
  observer?.observe(rail);
  update();
  root.setAttribute('data-showcase-ready', '');
  return {
    destroy() {
      previous.removeEventListener('click', onPrevious);
      next.removeEventListener('click', onNext);
      rail.removeEventListener('scroll', update);
      rail.removeEventListener('keydown', onKey);
      rail.removeEventListener('focusin', onFocus);
      view.removeEventListener('resize', update);
      observer?.disconnect();
      root.removeAttribute('data-showcase-ready');
    },
  };
}

const DISCOVERY_STATE = 'pcHomeDiscoveryV1';
const PREVIEW_STATE = 'pcHomePreviewV1';
const STORAGE_KEY = 'pointcast:home-discovery:v1';
const defaultState = { facet: 'use', layout: 'list', railLeft: 0, scrollY: 0, focusId: '' };
const cleanState = value => {
  if (!value || typeof value !== 'object') return null;
  return {
    facet: DISCOVERY_FACETS.some(facet => facet.id === value.facet) ? value.facet : 'use',
    layout: value.layout === 'grid' ? 'grid' : 'list',
    railLeft: Number.isFinite(value.railLeft) ? Math.max(0, Math.min(100000, value.railLeft)) : 0,
    scrollY: Number.isFinite(value.scrollY) ? Math.max(0, Math.min(1000000, value.scrollY)) : 0,
    focusId: typeof value.focusId === 'string' && /^[\w-]{0,100}$/.test(value.focusId) ? value.focusId : '',
  };
};

/** Optional previews and a practical finder; primary links always navigate normally. */
export function initializeHomeDiscovery(root) {
  if (!root || root.hasAttribute('data-discovery-ready')) return null;
  const doc = root.ownerDocument, view = doc.defaultView;
  const finder = root.querySelector('[data-discovery-finder]');
  const entries = [...root.querySelectorAll('[data-discovery-entry]')];
  const filters = root.querySelector('[data-discovery-filters]');
  const layouts = root.querySelector('[data-discovery-layouts]');
  const count = root.querySelector('[data-discovery-count]');
  const rail = root.querySelector('[data-showcase-rail]');
  const dialog = root.querySelector('[data-discovery-dialog]');
  const body = dialog?.querySelector('[data-preview-body]');
  const templates = new Map([...root.querySelectorAll('[data-discovery-preview]')].map(template => [template.dataset.discoveryPreview, template]));
  if (!finder || !entries.length || !filters || !rail) return null;
  const historyState = () => view.history.state && typeof view.history.state === 'object' ? view.history.state : {};
  let stored = null;
  try { stored = cleanState(JSON.parse(view.sessionStorage.getItem(STORAGE_KEY))); } catch {}
  let state = cleanState(historyState()[DISCOVERY_STATE]) ?? stored ?? { ...defaultState };
  let preview = null, trigger = null, closing = false, animation = null, locked = null, ignoredCloseEvents = 0;
  const motion = view.matchMedia?.('(prefers-reduced-motion: reduce)');
  const canPreview = Boolean(dialog && body && typeof dialog.showModal === 'function');
  const animate = element => {
    animation?.cancel(); animation = null;
    if (!motion?.matches && element?.animate) animation = element.animate(
      [{ opacity: .65, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 140, easing: 'cubic-bezier(.2,.8,.2,1)' },
    );
  };
  const save = () => {
    state = { ...state, railLeft: rail.scrollLeft, scrollY: locked?.y ?? view.scrollY };
    try { view.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    try { view.history.replaceState({ ...historyState(), [DISCOVERY_STATE]: state }, ''); } catch {}
  };
  const render = () => {
    let visible = 0;
    entries.forEach(entry => { entry.hidden = state.facet !== 'all' && entry.dataset.discoveryFacet !== state.facet; if (!entry.hidden) visible++; });
    filters.querySelectorAll('[data-discovery-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.discoveryFilter === state.facet)));
    layouts?.querySelectorAll('[data-discovery-layout]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.discoveryLayout === state.layout)));
    finder.dataset.layout = state.layout;
    if (count) count.textContent = `${visible} ${state.facet === 'use' ? 'useful tools and guides' : 'projects'} · ${DISCOVERY_FACETS.find(facet => facet.id === state.facet)?.label}`;
  };
  const restoreStyle = (element, property, record) => {
    if (record.value) element.style.setProperty(property, record.value, record.priority);
    else element.style.removeProperty(property);
  };
  const unlock = () => {
    if (!locked) return;
    restoreStyle(doc.documentElement, 'overflow', locked.overflow);
    restoreStyle(doc.body, 'padding-right', locked.padding);
    view.scrollTo({ top: locked.y, behavior: 'instant' });
    locked = null;
  };
  const closeUI = (restoreFocus = true) => {
    if (!preview && !dialog?.open) return;
    animation?.cancel(); animation = null;
    preview = null; closing = false;
    if (dialog?.open) { ignoredCloseEvents++; dialog.close(); }
    unlock();
    if (restoreFocus) {
      const target = trigger?.isConnected && !trigger.closest('[hidden]') ? trigger : finder.querySelector('h3');
      target?.focus({ preventScroll: true });
    }
    save();
  };
  const renderPreview = (id, origin) => {
    const template = templates.get(id);
    if (!canPreview || !template) return;
    trigger = origin && root.contains(origin) ? origin : null;
    const source = template.content ?? template;
    body.replaceChildren(...[...source.childNodes].map(node => node.cloneNode(true)));
    const title = body.querySelector('h2'); if (title) title.id = 'project-preview-title';
    const destination = body.querySelector('a[data-discovery-link]'); if (destination) destination.id = `preview-open-${id}`;
    preview = id; closing = false;
    if (!dialog.open) {
      locked = {
        y: view.scrollY,
        overflow: { value: doc.documentElement.style.getPropertyValue('overflow'), priority: doc.documentElement.style.getPropertyPriority('overflow') },
        padding: { value: doc.body.style.getPropertyValue('padding-right'), priority: doc.body.style.getPropertyPriority('padding-right') },
      };
      const gutter = Math.max(0, view.innerWidth - doc.documentElement.clientWidth);
      if (gutter) doc.body.style.paddingRight = `${(parseFloat(view.getComputedStyle(doc.body).paddingRight) || 0) + gutter}px`;
      doc.documentElement.style.overflow = 'hidden';
      dialog.showModal();
      dialog.querySelector('[data-discovery-close]')?.focus({ preventScroll: true });
    }
    animate(body);
  };
  const openPreview = (id, origin) => {
    if (closing || !canPreview || !templates.has(id)) return;
    save();
    try {
      const next = { ...historyState(), [PREVIEW_STATE]: { id, triggerId: origin?.id ?? '' } };
      if (preview) view.history.replaceState(next, '');
      else view.history.pushState(next, '');
    } catch { /* A usable native dialog does not depend on history access. */ }
    renderPreview(id, origin);
  };
  const requestClose = () => {
    if (!preview || closing) return;
    if (historyState()[PREVIEW_STATE]?.id === preview) { closing = true; view.history.back(); }
    else closeUI();
  };
  const onPop = () => {
    const checkpoint = cleanState(historyState()[DISCOVERY_STATE]);
    if (checkpoint) { state = checkpoint; render(); rail.scrollTo({ left: state.railLeft, behavior: 'instant' }); }
    const next = historyState()[PREVIEW_STATE];
    if (next && templates.has(next.id)) renderPreview(next.id, doc.getElementById(next.triggerId));
    else closeUI();
  };
  const onClick = event => {
    const button = event.target.closest?.('button');
    if (button?.hasAttribute('data-discovery-filter')) {
      state.facet = button.dataset.discoveryFilter;
      render(); save(); animate(root.querySelector('[data-discovery-results]'));
    } else if (button?.hasAttribute('data-discovery-layout')) {
      state.layout = button.dataset.discoveryLayout;
      render(); save(); animate(root.querySelector('[data-discovery-results]'));
    } else if (button?.hasAttribute('data-discovery-look')) openPreview(button.dataset.discoveryLook, button);
    else if (button?.hasAttribute('data-discovery-close')) requestClose();
    const link = event.target.closest?.('a[data-discovery-link]');
    if (link) { state.focusId = link.id; save(); }
  };
  const onCancel = event => { event.preventDefault(); requestClose(); };
  const onNativeClose = () => { if (ignoredCloseEvents) ignoredCloseEvents--; else if (preview && !dialog.open) requestClose(); };
  const onBackdrop = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) requestClose();
  };
  const onMotion = () => { if (motion.matches) { animation?.cancel(); animation = null; } };
  root.addEventListener('click', onClick);
  view.addEventListener('popstate', onPop);
  view.addEventListener('pagehide', save);
  motion?.addEventListener?.('change', onMotion);
  dialog?.addEventListener('cancel', onCancel);
  dialog?.addEventListener('close', onNativeClose);
  dialog?.addEventListener('click', onBackdrop);
  render();
  rail.scrollTo({ left: state.railLeft, behavior: 'instant' });
  filters.hidden = false;
  if (layouts) layouts.hidden = false;
  if (canPreview) root.querySelectorAll('[data-discovery-look]').forEach(button => { button.hidden = false; });
  root.setAttribute('data-discovery-ready', '');
  const navigation = view.performance.getEntriesByType?.('navigation')[0];
  if (navigation?.type === 'back_forward') {
    view.scrollTo({ top: state.scrollY, behavior: 'instant' });
    const target = doc.getElementById(state.focusId);
    if (target && root.contains(target) && !target.closest('[hidden]')) target.focus({ preventScroll: true });
  }
  const existingPreview = historyState()[PREVIEW_STATE];
  if (existingPreview && templates.has(existingPreview.id)) renderPreview(existingPreview.id, doc.getElementById(existingPreview.triggerId));
  return {
    destroy() {
      save(); closeUI(false);
      root.removeEventListener('click', onClick);
      view.removeEventListener('popstate', onPop);
      view.removeEventListener('pagehide', save);
      motion?.removeEventListener?.('change', onMotion);
      dialog?.removeEventListener('cancel', onCancel);
      dialog?.removeEventListener('close', onNativeClose);
      dialog?.removeEventListener('click', onBackdrop);
      animation?.cancel(); unlock();
      root.removeAttribute('data-discovery-ready');
      filters.hidden = true; if (layouts) layouts.hidden = true;
      root.querySelectorAll('[data-discovery-look]').forEach(button => { button.hidden = true; });
    },
  };
}
