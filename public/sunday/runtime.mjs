import { SundayAudio } from './engine.mjs';
import { windowNote, seamCrossings, clockCrossings, CUP_STAGES, demoScore, SEAM_NOTES } from './protocol.mjs';

const stage = document.querySelector('.instrument-surface');
const status = document.querySelector('[data-status]');
const offlineStatus = document.querySelector('[data-offline-status]');
const offlineButton = document.querySelector('[data-offline]');
const say = text => { if (status && status.textContent !== text) status.textContent = text; };

// Only this exhibition is cached, and only on a deliberate request.
offlineButton?.addEventListener('click', async () => {
  offlineButton.disabled = true;
  offlineStatus.textContent = 'Saving this exhibition on your device…';
  try {
    if (!('serviceWorker' in navigator)) throw new Error('unsupported');
    const registration = await navigator.serviceWorker.register('/sunday/sw.js', { scope: '/sunday/' });
    const worker = registration.installing || registration.waiting || registration.active;
    if (worker && worker.state !== 'activated') await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('timeout')), 20000);
      worker.addEventListener('statechange', () => {
        if (worker.state === 'activated') { clearTimeout(timeout); resolve(); }
        if (worker.state === 'redundant') { clearTimeout(timeout); reject(new Error('install')); }
      });
    });
    // An active worker alone is not proof of offline data: storage can be evicted.
    const active = registration.active || worker;
    await new Promise((resolve, reject) => {
      const channel = new MessageChannel();
      const timeout = setTimeout(() => { channel.port1.close(); reject(new Error('cache-timeout')); }, 20000);
      channel.port1.onmessage = event => {
        clearTimeout(timeout); channel.port1.close();
        event.data?.ok === true ? resolve() : reject(new Error('cache-missing'));
      };
      active.postMessage({ type: 'VERIFY_SUNDAY_CACHE' }, [channel.port2]);
    });
    offlineStatus.textContent = 'Saved. All four instruments and the catalog are ready offline in this browser.';
    offlineButton.textContent = 'Refresh offline copy';
  } catch {
    offlineStatus.textContent = 'Offline saving is unavailable. This loaded instrument still plays without a connection.';
  } finally { offlineButton.disabled = false; }
});

if (stage) {
  const kind = stage.dataset.kind;
  const engine = new SundayAudio();
  const enableButton = document.querySelector('[data-enable]');
  const muteButton = document.querySelector('[data-mute]');
  const toggleHold = document.querySelector('[data-hold-toggle]');
  const demoButton = document.querySelector('[data-demo]');
  const mark = stage.querySelector('[data-play-mark]');
  const hand = stage.querySelector('[data-hand]');
  let epoch = 0, pointer = null, previous = null, lastMove = 0, angle = 0, nextNoteAt = 0;
  let holdMode = null, holdStarted = 0, keyboardIndex = 0, scorePlaying = false, audioActivated = false;
  let scheduler = null, holdTimer = null, markTimer = null;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.min(1, Math.max(0, n));
  const point = event => {
    const rect = stage.getBoundingClientRect();
    return { x: (event.clientX - rect.left) / rect.width * 700, y: (event.clientY - rect.top) / rect.height * 560 };
  };
  const bearing = p => (Math.atan2(p.y - 272, p.x - 350) * 180 / Math.PI + 450) % 360;
  const noteName = midi => `${['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'][midi % 12]}${Math.floor(midi / 12) - 1}`;
  function visual(p) {
    if (!mark) return;
    mark.setAttribute('cx', p.x); mark.setAttribute('cy', p.y); mark.setAttribute('visibility', 'visible');
    clearTimeout(markTimer);
    markTimer = setTimeout(() => mark.setAttribute('visibility', 'hidden'), motion.matches ? 120 : 750);
  }
  function showAngle(value) {
    angle = (value + 360) % 360;
    hand?.setAttribute('transform', `rotate(${angle} 350 272)`);
  }
  function resetHoldUI() {
    clearInterval(holdTimer); holdTimer = null; holdMode = null;
    stage.dataset.active = 'false';
    toggleHold?.setAttribute('aria-pressed', 'false');
    if (toggleHold) toggleHold.textContent = 'Start warmth';
  }
  function cancel(message = 'At rest. Play when you are ready.') {
    epoch++;
    const captured = pointer;
    pointer = null; previous = null;
    if (captured !== null && stage.hasPointerCapture?.(captured)) stage.releasePointerCapture(captured);
    nextNoteAt = 0;
    clearInterval(scheduler); scheduler = null; scorePlaying = false;
    clearTimeout(markTimer); mark?.setAttribute('visibility', 'hidden');
    resetHoldUI(); engine.stop();
    if (demoButton) demoButton.disabled = false;
    say(message);
  }
  async function ready(token) {
    const unlocked = await engine.unlock();
    if (token !== epoch || document.hidden) return false;
    if (!unlocked) say(engine.muted ? 'Sound is muted. Unmute to play.' : engine.lastError || 'Sound is unavailable in this browser.');
    else {
      audioActivated = true;
      if (enableButton) { enableButton.disabled = true; enableButton.textContent = 'Sound enabled'; }
    }
    return unlocked;
  }
  enableButton?.addEventListener('click', async () => {
    const token = epoch;
    if (await ready(token)) say('Sound enabled. The picture is ready to play.');
  });
  function notes(items) {
    const spaced = kind === 'seam' || kind === 'clock';
    const sounded = items.filter(item => {
      const now = engine.context?.currentTime || 0;
      const delayMs = spaced ? Math.max(item.offsetMs || 0, (nextNoteAt - now) * 1000) : 0;
      const played = engine.trigger({ instrument: kind, ...item, delayMs });
      if (played && spaced) nextNoteAt = now + delayMs / 1000 + (kind === 'seam' ? .045 : .06);
      return played;
    });
    if (sounded.length) say(`${kind === 'clock' ? 'Turning' : 'Playing'} · ${sounded.map(n => noteName(n.midi)).join(' · ')}`);
  }
  async function tap(p) {
    const token = epoch;
    if (!await ready(token)) return;
    const note = windowNote(clamp((p.x - 120) / 460), clamp((p.y - 80) / 370));
    notes([note]); visual(p);
  }
  async function startHold(mode) {
    if (holdMode) return;
    holdMode = mode;
    const token = epoch;
    if (!await ready(token)) { if (token === epoch) resetHoldUI(); return; }
    if (holdMode !== mode || token !== epoch) return;
    if (!engine.beginHold()) { resetHoldUI(); return; }
    holdStarted = performance.now(); stage.dataset.active = 'true';
    toggleHold?.setAttribute('aria-pressed', 'true');
    if (toggleHold) toggleHold.textContent = 'Release warmth';
    say(CUP_STAGES[0].label);
    holdTimer = setInterval(() => {
      const elapsed = performance.now() - holdStarted;
      if (elapsed >= 30000 || !engine.hold) { releaseHold(); say('The cup is resting after 30 seconds. Hold again when you like.'); return; }
      const current = CUP_STAGES.filter(s => elapsed >= s.atMs).at(-1);
      say(`${current.label} · ${Math.floor(elapsed / 1000)} seconds`);
    }, 500);
  }
  function releaseHold() {
    if (!holdMode) return;
    epoch++; // A released gesture can never be revived by a delayed resume().
    resetHoldUI(); engine.endHold();
    say('Released. The harmony settles over a moment.');
  }
  stage.addEventListener('pointerdown', event => {
    if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0) || pointer !== null) return;
    event.preventDefault();
    if (scorePlaying || holdMode === 'toggle') cancel();
    if (event.pointerType === 'touch' && !audioActivated) {
      say('Tap Enable sound once, then play the picture.');
      return;
    }
    stage.focus({ preventScroll: true });
    pointer = event.pointerId;
    stage.setPointerCapture(event.pointerId);
    previous = point(event); lastMove = performance.now();
    if (kind === 'window') void tap(previous);
    else if (kind === 'cup') void startHold('pointer');
    else {
      const token = epoch;
      if (kind === 'clock') showAngle(bearing(previous));
      void ready(token);
    }
  });
  stage.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer || !previous) return;
    const p = point(event), now = performance.now();
    if (kind === 'seam') {
      notes(seamCrossings(clamp((previous.x - 90) / 520), clamp((p.x - 90) / 520), now - lastMove));
      visual(p);
    } else if (kind === 'clock') {
      const next = bearing(p);
      notes(clockCrossings(angle, next)); showAngle(next);
    }
    previous = p; lastMove = now;
  });
  stage.addEventListener('pointerup', event => {
    if (event.pointerId !== pointer) return;
    pointer = null; previous = null;
    if (holdMode === 'pointer') releaseHold();
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
  });
  stage.addEventListener('pointercancel', () => cancel('Touch cancelled. All sound released.'));
  stage.addEventListener('lostpointercapture', () => { if (pointer !== null) cancel('Touch released. All sound stopped.'); });
  stage.addEventListener('contextmenu', event => event.preventDefault());
  stage.addEventListener('keydown', event => {
    if (event.repeat || ![' ', 'Enter', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (scorePlaying) cancel();
    if (kind === 'cup' && [' ', 'Enter'].includes(event.key)) { void startHold('keyboard'); return; }
    const direction = ['ArrowLeft', 'ArrowDown'].includes(event.key) ? -1 : 1;
    if (kind === 'window') {
      if (event.key.startsWith('Arrow')) keyboardIndex = (keyboardIndex + direction + 15) % 15;
      const col = keyboardIndex % 5, row = Math.floor(keyboardIndex / 5);
      void tap({ x: 120 + ((col + .5) / 5) * 460, y: 80 + ((row + .5) / 3) * 370 });
    } else if (kind === 'seam') void stepSeam(direction);
    else if (kind === 'clock') void stepClock(direction);
  });
  stage.addEventListener('keyup', event => { if (holdMode === 'keyboard' && [' ', 'Enter'].includes(event.key)) { event.preventDefault(); releaseHold(); } });
  stage.addEventListener('blur', () => { if (holdMode === 'keyboard' || pointer !== null) cancel('Focus changed. All sound released.'); });
  async function stepSeam(direction) {
    const token = epoch;
    if (!await ready(token)) return;
    const note = { midi: SEAM_NOTES[keyboardIndex % 9] + (direction < 0 ? -12 : 0), velocity: .6 };
    visual({ x: 90 + ((keyboardIndex % 9) + 1) * 52, y: 270 });
    keyboardIndex = (keyboardIndex + direction + 9) % 9; notes([note]);
  }
  async function stepClock(direction) {
    const token = epoch;
    if (!await ready(token)) return;
    const next = direction > 0 ? (Math.floor(angle / 30) + 1) * 30 : (Math.ceil(angle / 30) - 1) * 30;
    notes(clockCrossings(angle, next)); showAngle(next);
  }
  document.querySelectorAll('[data-note]').forEach(button => button.addEventListener('click', async () => {
    if (scorePlaying) cancel();
    const token = epoch;
    if (await ready(token)) notes([{ midi: Number(button.dataset.note), velocity: .6 }]);
  }));
  document.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
    if (scorePlaying) cancel();
    void (kind === 'seam' ? stepSeam : stepClock)(Number(button.dataset.step));
  }));
  toggleHold?.addEventListener('click', () => {
    if (holdMode) releaseHold();
    else { if (scorePlaying) cancel(); void startHold('toggle'); }
  });
  muteButton?.addEventListener('click', () => {
    cancel(); engine.setMuted(!engine.muted);
    muteButton.setAttribute('aria-pressed', String(engine.muted));
    muteButton.textContent = engine.muted ? 'Unmute sound' : 'Mute sound';
    say(engine.muted ? 'Muted. No sound will play.' : 'Sound is ready for your next gesture.');
  });
  document.querySelector('[data-stop]')?.addEventListener('click', () => cancel('Stopped. All sound released.'));
  demoButton?.addEventListener('click', async () => {
    cancel(); const token = epoch;
    scorePlaying = true; demoButton.disabled = true;
    if (!await ready(token)) {
      if (token === epoch) { scorePlaying = false; demoButton.disabled = false; }
      return;
    }
    const score = demoScore(kind), start = engine.context.currentTime + .04;
    let index = 0;
    say('Playing the written score. Stop or play the picture to take over.');
    const tick = () => {
      if (token !== epoch || document.hidden) return;
      const elapsed = (engine.context.currentTime - start) * 1000;
      while (index < score.events.length && score.events[index].atMs <= elapsed + 100) {
        const event = score.events[index++];
        engine.trigger({ instrument: kind, ...event, delayMs: Math.max(0, event.atMs - elapsed) });
      }
      if (elapsed > score.durationMs + 100) {
        clearInterval(scheduler); scheduler = null; scorePlaying = false; demoButton.disabled = false;
        say('Score finished. Your turn.');
      }
    };
    tick(); scheduler = setInterval(tick, 25);
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') cancel('Stopped with Escape.'); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancel('Paused while this page was hidden.'); });
  window.addEventListener('blur', () => cancel('Paused while this window was away.'));
  window.addEventListener('pagehide', () => cancel());
  // Release on interrupted audio sessions, including mobile OS interruptions.
  let interruptionCheck = null;
  const watchInterruption = () => {
    if (engine.armed && engine.context && !['running', 'closed'].includes(engine.context.state) && (holdMode || pointer !== null || scorePlaying)) cancel('Sound was interrupted. Touch again to resume.');
  };
  const startInterruptionWatch = () => {
    clearInterval(interruptionCheck);
    interruptionCheck = setInterval(watchInterruption, 500);
  };
  startInterruptionWatch();
  window.addEventListener('pagehide', () => { clearInterval(interruptionCheck); interruptionCheck = null; });
  window.addEventListener('pageshow', startInterruptionWatch);
}
