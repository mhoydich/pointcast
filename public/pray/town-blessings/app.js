(() => {
  'use strict';
  const entries = [
    ['Good for Nothing', 'May the tide bring you a free afternoon.', 'El Segundo Beach', '#102c45', '#fa532b'],
    ['People Money', 'May the last bus wait for you.', 'Main Street', '#272448', '#f7343d'],
    ['Machine Money', 'May a quiet signal find a friend.', 'Shortwave', '#082c4c', '#ff6733'],
    ['Not for Sale', 'May the sky stay open to everyone.', 'Flight Path', '#162252', '#f96236'],
    ['Small Change', 'May a small kindness take root.', 'Community Garden', '#123e36', '#ff7330'],
    ['The Chain Letter', 'May your good news travel far.', 'Pacific Coast', '#461d41', '#e73436'],
    ['The Offline Club', 'May the drums bring us outside.', 'Drum Circle', '#271a49', '#f13f28'],
    ['Tomorrow Money', 'May the porch light lead you home.', 'The Avenues', '#141d46', '#ff9653'],
  ].map(([name, wish, place, ink, accent], i) => ({
    id: 'TB' + String(i + 1).padStart(2, '0'), name, wish, place, ink, accent,
  }));
  const base = '/chain/posters/town-blessings/';
  const page = 'https://pointcast.xyz/pray/town-blessings/';
  const byId = id => document.getElementById(id);
  const card = byId('card'), image = byId('image'), copy = byId('copy'), chime = byId('chime');
  const status = document.querySelector('.status');
  let index = 0, note = false, sound = null;

  const tiles = entries.map(({ id, wish }, i) => {
    const button = document.createElement('button');
    button.setAttribute('aria-label', id + ' · ' + wish);
    const img = new Image(108, 135);
    img.alt = '';
    img.src = base + 'thumb/' + id + '.webp';
    button.append(img);
    button.addEventListener('click', () => select(i));
    byId('choices').append(button);
    return button;
  });

  function quiet() {
    chime.classList.remove('playing');
    if (sound && sound.state !== 'closed') sound.close().catch(() => {});
    sound = null;
  }

  function render() {
    const { id, name, wish, place, ink, accent } = entries[index];
    status.textContent = '';
    copy.hidden = true;
    document.documentElement.style.setProperty('--ink', ink);
    document.documentElement.style.setProperty('--accent', accent);
    byId('place').textContent = place;
    byId('credit').textContent = name + ' · ' + id;
    byId('wish').textContent = wish;
    byId('count').textContent = id.slice(2) + ' / 08';
    for (const [link, type, suffix] of [['poster','art','-poster'], ['note','note','']]) {
      byId(link).href = base + type + '/' + id + '.png';
      byId(link).download = 'Town-Blessings-' + id + suffix + '.png';
    }
    tiles.forEach((t, i) => t.setAttribute('aria-current', String(index === i)));
    card.classList.toggle('note', note);
    const next = note ? 'poster' : 'note';
    card.setAttribute('aria-label', wish + ' Flip to see the ' + next + '.');
    document.querySelector('#flip span').textContent = 'See ' + next;
    image.alt = name + ' ' + (note ? 'note' : 'poster') + ' at ' + place + '. ' + wish;
    image.width = note ? 1600 : 1080;
    image.height = note ? 800 : 1350;
    image.src = byId(note ? 'note' : 'poster').href;
    if (image.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      image.animate([{opacity: .65, transform: 'translateY(4px) rotate(-1deg)'}, {opacity:1, transform:'none'}], {duration:230, easing:'ease-out'});
    }
  }

  function select(i, update = true) {
    quiet();
    index = (i + entries.length) % entries.length;
    if (update) {
      try { history.replaceState(null, '', '#' + entries[index].id); } catch { /* local preview */ }
    }
    render();
  }
  function follow() {
    note = false;
    const i = entries.findIndex(e => '#' + e.id === location.hash.toUpperCase());
    select(i < 0 ? 0 : i, false);
  }
  function flip() { note = !note; render(); }
  byId('prev').onclick = () => select(index - 1);
  byId('next').onclick = () => select(index + 1);
  byId('flip').onclick = flip;
  image.onerror = () => { status.textContent = 'Image unavailable. Please try the poster wall below.'; };
  window.addEventListener('hashchange', follow);
  window.addEventListener('pagehide', quiet);
  window.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target === copy) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let start, swiped = false;
  card.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    swiped = false;
    start = e.clientX;
    card.setPointerCapture?.(e.pointerId);
  };
  card.onpointercancel = () => { start = undefined; };
  card.onpointerup = e => {
    if (!e.isPrimary || start === undefined) return;
    const dx = e.clientX - start;
    start = undefined;
    swiped = Math.abs(dx) > 42;
    if (swiped) select(index + (dx > 0 ? -1 : 1));
  };
  card.onclick = event => { if (!swiped || !event.detail) flip(); swiped = false; };

  byId('share').onclick = async () => {
    const item = entries[index], url = page + '#' + item.id;
    if (navigator.share) {
      try { await navigator.share({ title:'Town Blessings', text:item.wish, url }); return; }
      catch (error) { if (error.name === 'AbortError') return; }
    }
    if (entries[index] !== item) return;
    try {
      await navigator.clipboard.writeText(url);
      if (entries[index] === item) status.textContent = 'Link copied for ' + item.id + '.';
    } catch {
      if (entries[index] !== item) return;
      copy.hidden = false;
      copy.value = url;
      copy.select();
      status.textContent = 'Copy this link to pass the wish along.';
    }
  };

  chime.onclick = async () => {
    quiet();
    try {
      const ctx = sound = new AudioContext();
      if (ctx.state === 'suspended') await ctx.resume();
      if (sound !== ctx) return;
      const keys = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
      const melody = [index % 5, 3 + index % 4, 5 + (index * 3) % 5];
      const now = ctx.currentTime + .015;
      chime.classList.add('playing');
      melody.forEach((n, i) => {
        const t = now + i * .28, bell = ctx.createOscillator(), level = ctx.createGain();
        bell.frequency.value = 220 * 2 ** (keys[n] / 12);
        level.gain.setValueAtTime(0, t);
        level.gain.linearRampToValueAtTime(.095, t + .012);
        level.gain.exponentialRampToValueAtTime(.0001, t + 1.8);
        bell.connect(level).connect(ctx.destination);
        if (i === 2) bell.onended = () => { if (sound === ctx) quiet(); };
        bell.start(t);
        bell.stop(t + 1.85);
      });
    } catch { quiet(); status.textContent = 'Sound unavailable in this browser.'; }
  };
  follow();
})();
