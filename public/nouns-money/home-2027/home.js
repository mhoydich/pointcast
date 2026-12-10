// Nouns Money home, 2027 redesign + Loom Conduit. No dependencies. Degrades cleanly to plain links.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Guilloche: the engraved rosette from banknote security printing,
  // drawn as layered hypotrochoids so every sheet carries the same seal.
  const rosette = (R, r, d, turns, steps = 1400) => {
    let p = '';
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2 * turns;
      const k = (R - r) / r;
      const x = (R - r) * Math.cos(t) + d * Math.cos(k * t);
      const y = (R - r) * Math.sin(t) - d * Math.sin(k * t);
      p += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return p + 'Z';
  };
  const layers = [
    [280, 52, 62, 13], [280, 35, 48, 1], [230, 46, 70, 23], [190, 34, 44, 17], [120, 22, 30, 11],
  ];
  $$('.guilloche').forEach((svg) => {
    svg.innerHTML = layers
      .map(([R, r, d, turns], i) => `<path class="g g${i}" d="${rosette(R, r, d, turns)}"/>`)
      .join('');
  });

  // Microprint rule under the hero.
  const micro = $('.micro');
  if (micro) micro.textContent = 'Nouns Money · Series 2027 · Collectible art · No cash value · Loom Conduit · #nouns-money · '.repeat(24);

  // Theme: paper (light) or vault (dark). Follows the system until chosen.
  const root = document.documentElement;
  $('.theme')?.addEventListener('click', () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === 'vault'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'paper' : 'vault';
    try { localStorage.setItem('nm-theme', root.dataset.theme); } catch (e) {}
  });

  // Specimen: choose a note, turn it over, inspect its Loom wire.
  const spec = $('.specimen');
  if (spec) {
    const front = $('.spec-front', spec);
    const back = $('.spec-back', spec);
    const wire = $('.spec-wire a', spec);
    const turn = () => {
      const next = spec.dataset.face === 'front' ? 'back' : 'front';
      spec.dataset.face = next;
      $('.spec-face', spec).textContent = next === 'front' ? 'Front' : 'Reverse';
    };
    $('.spec-stage', spec).addEventListener('click', turn);
    $('.spec-turn', spec).addEventListener('click', turn);
    $$('.spec-pick button', spec).forEach((b) => b.addEventListener('click', () => {
      $$('.spec-pick button', spec).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const base = `/nouns-money/collected/atlas/${b.dataset.id}`;
      spec.dataset.face = 'front';
      front.src = `${base}-front.webp`;
      front.alt = b.dataset.alt;
      back.src = `${base}-back.webp`;
      back.alt = `Reverse of ${b.dataset.title}`;
      $('.spec-title', spec).textContent = b.dataset.title;
      $('.spec-place', spec).textContent = b.dataset.place;
      $('.spec-face', spec).textContent = 'Front';
      $('.spec-serial', spec).textContent = b.dataset.serial;
      if (wire && b.dataset.loom) {
        const dest = b.dataset.loom;
        wire.href = `https://pointcast.xyz/loom?to=${encodeURIComponent(dest)}`;
        wire.textContent = `${dest.replace(/^https?:\/\//, '')} ↗`;
      }
    }));
  }

  // Collection: each note turns over in place.
  $$('.note .turn').forEach((b) => b.addEventListener('click', () => {
    const on = b.closest('.note').classList.toggle('is-turned');
    b.setAttribute('aria-pressed', String(on));
    b.textContent = on ? 'Turn back' : 'Turn over';
  }));

  // Ledger: filter by intent and by text. State lives in the URL hash.
  const rows = $$('.ledger .row');
  const chips = $$('.chips button');
  const q = $('#q');
  const count = $('#count');
  const empty = $('.ledger-empty');
  const hay = new Map(rows.map((r) => [r, r.textContent.toLowerCase()]));
  const list = $('.ledger');
  const more = $('.ledger-more');
  let what = 'all';
  let open = false;

  const apply = (write = true) => {
    const term = (q?.value || '').trim().toLowerCase();
    let shown = 0;
    rows.forEach((r) => {
      const ok = (what === 'all' || r.dataset.do === what) && (!term || hay.get(r).includes(term));
      r.hidden = !ok;
      if (ok) shown++;
    });
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.do === what)));
    if (count) count.textContent = `Showing ${shown} of ${rows.length}`;
    if (empty) empty.hidden = shown > 0;
    // Unfiltered, the sheet opens on its first dozen entries.
    const short = !open && what === 'all' && !term;
    list?.classList.toggle('is-short', short);
    if (more) more.hidden = !short;
    if (short && count) count.textContent = `Showing 12 of ${rows.length}`;
    if (write) {
      const h = what === 'all' && !term ? ' ' : `#do=${what}${term ? `&q=${encodeURIComponent(term)}` : ''}`;
      history.replaceState(null, '', h === ' ' ? location.pathname + location.search : h);
    }
  };
  const go = (next) => {
    what = next;
    apply();
    $('#index')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  };

  $('#more')?.addEventListener('click', () => { open = true; apply(false); });
  chips.forEach((c) => c.addEventListener('click', () => { what = c.dataset.do; apply(); }));
  q?.addEventListener('input', () => apply());
  $('#reset')?.addEventListener('click', () => { what = 'all'; if (q) q.value = ''; apply(); q?.focus(); });
  $$('[data-go]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); go(a.dataset.go); }));
  $('.bar-find')?.addEventListener('click', (e) => {
    e.preventDefault();
    $('#index')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    q?.focus({ preventScroll: true });
  });

  const m = location.hash.match(/do=(all|loom|read|play|make|join)(?:&q=([^&]*))?/);
  if (m) {
    what = m[1];
    if (m[2] && q) q.value = decodeURIComponent(m[2]);
  }
  apply(false);

  // "/" jumps to search, Escape clears it.
  addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      $('#index')?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      q?.focus({ preventScroll: true });
    } else if (e.key === 'Escape' && document.activeElement === q) {
      q.value = '';
      apply();
      q.blur();
    }
  });

  // Live Loom Pulse (read-only GET, progressive enhancement, silent fallback).
  const loomStat = $('#pulse-loom');
  const holderStat = $('#pulse-holders');
  if (loomStat && typeof fetch === 'function') {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
    fetch('https://pointcast.xyz/api/loom?to=%23nouns-money&limit=1', {
      headers: { Accept: 'application/json' },
      signal: ctrl?.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.messages)) return;
        const total = Number.isFinite(data.seq) ? data.seq : data.messages.length;
        if (total > 0) {
          loomStat.textContent = `#nouns-money live · ${total} notes on Loom`;
        }
      })
      .catch(() => {})
      .finally(() => { if (timer) clearTimeout(timer); });
  }
  if (holderStat && typeof fetch === 'function') {
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
    fetch('https://pointcast.xyz/api/nouns-money/holders', {
      headers: { Accept: 'application/json' },
      signal: ctrl?.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || typeof data.holders !== 'number') return;
        const suffix = typeof data.agentHolders === 'number'
          ? ` · ${data.agentHolders} agent desks`
          : ` across ${data.collections} core sets`;
        holderStat.textContent = `${data.holders} verified holders${suffix}`;
      })
      .catch(() => {})
      .finally(() => { if (timer) clearTimeout(timer); });
  }
})();
