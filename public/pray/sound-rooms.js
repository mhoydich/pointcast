/* Shared client for /pray/gong, /pray/lanterns, /pray/drum-line, /pray/hum.
   Talks to /api/pray-rooms. No account; a random id kept on this device. */
(function () {
  const API = '/api/pray-rooms';
  let sid = null;
  try { sid = localStorage.getItem('pray-rooms-sid'); } catch (e) {}
  if (!sid) {
    sid = 'p-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    try { localStorage.setItem('pray-rooms-sid', sid); } catch (e) {}
  }
  async function post(body) {
    try {
      const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...body, sessionId: sid }) });
      return await r.json();
    } catch (e) { return { ok: false, reason: 'offline' }; }
  }
  // Calls cb(state) every `ms` while the page is visible. Returns a stop function.
  function poll(room, params, cb, ms) {
    let stopped = false, timer = null;
    const qs = new URLSearchParams({ room, ...(params || {}) }).toString();
    async function tick() {
      if (stopped) return;
      if ((window.PrayQuiet ? window.PrayQuiet.active : document.visibilityState === 'visible')) {
        try { const r = await fetch(API + '?' + qs, { cache: 'no-store' }); const j = await r.json(); if (!stopped && (window.PrayQuiet ? window.PrayQuiet.active : document.visibilityState === 'visible') && j && j.ok) cb(j); } catch (e) {}
      }
      if (!stopped) timer = setTimeout(tick, ms || 2500);
    }
    tick();
    return () => { stopped = true; clearTimeout(timer); };
  }
  // the 6-character tag the server shows for this device (sha-256 of the id)
  const me = { tag: '' };
  try {
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(sid)).then(b => {
      me.tag = Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 6);
    });
  } catch (e) {}
  window.PrayRooms = { sid, post, poll, me };
})();
