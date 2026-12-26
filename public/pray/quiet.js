/* Local room lifecycle. Loaded before room scripts; normal foreground callbacks
   are unchanged. A room that was making sound stays asleep until a real gesture;
   one that was silent (or was opened in a background tab) wakes when it is seen.
   Timer exemptions below are reserved for a visitor's closing sitting bell. */
(function () {
  'use strict';
  let active = !document.hidden;
  const contexts = new Set(), sounding = new Set(), frames = new Map(), deferred = new Map(), animations = new Set();
  const timeout = window.setTimeout.bind(window), interval = window.setInterval.bind(window);
  const clear = window.clearTimeout.bind(window), raf = window.requestAnimationFrame.bind(window);
  const caf = window.cancelAnimationFrame.bind(window);
  const listeners = new Set(), media = new Set(), players = new Set();
  const style = document.createElement('style');
  style.textContent = '[data-pray-asleep] *, [data-pray-asleep] *::before, [data-pray-asleep] *::after { animation-play-state: paused !important; transition: none !important; }';
  document.head.appendChild(style);
  if (!active) document.documentElement.setAttribute('data-pray-asleep', '');
  let serial = 0, bell = false;
  const quiet = window.PrayQuiet = {
    get active() { return active; },
    onSleep(fn) { listeners.add(fn); },
    picksUp: false, // a sit: the clock should be right the moment you look back
    interval, timeout,
    closingBell(fn) { bell = true; try { fn(); } finally { bell = false; } }
  };
  // Keep RAF handles cancellable even while a page is in the back-forward cache.
  window.requestAnimationFrame = fn => {
    const id = ++serial, entry = { fn, native: null };
    frames.set(id, entry);
    if (active) entry.native = raf(t => { entry.native = null; if (active) { frames.delete(id); fn(t); } });
    return id;
  };
  window.cancelAnimationFrame = id => { const e = frames.get(id); if (e) { caf(e.native); frames.delete(id); } };
  window.setTimeout = (fn, ms, ...args) => {
    const id = timeout(() => { if (active) fn(...args); else deferred.set(id, () => fn(...args)); }, ms);
    return id;
  };
  window.clearTimeout = id => { deferred.delete(id); clear(id); };
  window.setInterval = (fn, ms, ...args) => interval(() => { if (active) fn(...args); }, ms);
  // Guard every context, including contexts owned by imported local toys.
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    class RoomAudioContext extends AC {
      constructor(...args) {
        super(...args); this.closingBell = bell; contexts.add(this);
        this.addEventListener('statechange', () => { if (!active && !this.closingBell && this.state === 'running') super.suspend().catch(() => {}); });
        if (!active && !bell) super.suspend().catch(() => {});
      }
      close() { contexts.delete(this); sounding.delete(this); return this.state === 'closed' ? Promise.resolve() : super.close(); }
      resume() {
        if (bell) this.closingBell = true;
        if (!active && !this.closingBell) return Promise.resolve();
        return super.resume();
      }
    }
    window.AudioContext = RoomAudioContext;
    if (window.webkitAudioContext) window.webkitAudioContext = RoomAudioContext;
  }
  // Some canvas rooms use detached videos, which querySelectorAll cannot see.
  if (window.HTMLMediaElement) {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (...args) {
      players.add(this);
      if (!active) { this.pause(); return Promise.resolve(); }
      return play.apply(this, args);
    };
  }
  function sleep() {
    if (!active) return;
    active = false;
    document.documentElement.setAttribute('data-pray-asleep', '');
    frames.forEach(e => { caf(e.native); e.native = null; });
    contexts.forEach(c => { c.closingBell = false; if (c.state === 'running') sounding.add(c); if (c.state !== 'closed') c.suspend().catch(() => {}); });
    document.querySelectorAll('audio,video').forEach(m => players.add(m));
    players.forEach(m => { if (!m.paused) media.add(m); });
    document.getAnimations().forEach(a => { if (a.playState === 'running') { animations.add(a); a.pause(); } });
    listeners.forEach(fn => fn());
    document.dispatchEvent(new Event('pray:visibility'));
    media.forEach(m => m.pause());
  }
  function wake(e) {
    if (active || document.hidden || !e.isTrusted) return;
    rouse();
  }
  // Nothing audible was interrupted, so nothing audible can start by itself.
  function seen() {
    if (active || document.hidden) return;
    if (!quiet.picksUp && (sounding.size || [...media].some(m => !m.muted))) return;
    rouse();
  }
  function rouse() {
    active = true;
    document.documentElement.removeAttribute('data-pray-asleep');
    sounding.forEach(c => { c.closingBell = false; if (c.state !== 'closed') c.resume().catch(() => {}); }); sounding.clear();
    media.forEach(m => { if (m.isConnected || m.getAttribute?.('src') || m.srcObject) m.play().catch(() => {}); }); media.clear();
    animations.forEach(a => { if (a.playState === 'paused') a.play(); }); animations.clear();
    frames.forEach((entry, id) => { entry.native = raf(t => { entry.native = null; if (active) { frames.delete(id); entry.fn(t); } }); });
    const pending = [...deferred.values()]; deferred.clear(); pending.forEach(fn => window.setTimeout(fn, 0));
    document.dispatchEvent(new Event('pray:visibility'));
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) sleep(); else seen(); });
  window.addEventListener('pageshow', seen);
  window.addEventListener('pagehide', sleep);
  ['pointerdown', 'keydown', 'click', 'touchend'].forEach(type => document.addEventListener(type, wake, true));
  // Catch late media play promises/autoplay while dormant as well.
  document.addEventListener('play', e => { if (!active && e.target.pause) e.target.pause(); }, true);
})();
