// Main application controller for One point.
// Loads point.json, mounts Three.js 3D beachside court (or 2D diagram fallback),
// plays the end of the rally with the last two shots slowed down, and then it's your turn:
// stand in for the player who got the speed-up (standin.js). Play it again from the serve any time.

import { buildAudioEvents, getShotIndexAtTime } from './trajectory.js';
import { CourtAudio } from './audio.js';
import { CourtScene3D } from './scene.js';
import { FallbackCourt2D } from './fallback2d.js';
import { StandIn } from './standin.js';

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

function fmtTime(sec) {
  return `${Math.max(0, sec).toFixed(1)}s`;
}

function fmtClipClock(sec) {
  const m = Math.floor(sec / 60);
  const s = (sec % 60).toFixed(1).padStart(4, '0');
  return `${m}:${s}`;
}

async function main() {
  const params = new URLSearchParams(window.location.search);
  const filmMode = params.get('film') === '1';
  const forceFallback = params.get('fallback') === '1';
  if (filmMode) document.body.classList.add('film-mode');

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const res = await fetch('./point.json');
  if (!res.ok) throw new Error(`Could not load point.json (${res.status})`);
  const point = await res.json();

  const stageEl = document.getElementById('stage');
  const noteEl = document.getElementById('shot-note');
  const detailsBtn = document.getElementById('details-toggle');
  const detailsEl = document.getElementById('shot-details');
  const slowMoEl = document.getElementById('slowmo-note');
  const timeEl = document.getElementById('time-readout');
  const timelineEl = document.getElementById('timeline');
  const ticksEl = document.getElementById('timeline-ticks');
  const fillEl = document.getElementById('timeline-fill');
  const playheadEl = document.getElementById('timeline-playhead');
  const playBtn = document.getElementById('play-btn');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const soundBtn = document.getElementById('sound-btn');
  const hintEl = document.getElementById('stage-hint');
  const fallbackBadge = document.getElementById('fallback-badge');
  const viewBtns = [...document.querySelectorAll('[data-view]')];

  function syncViewButtons(mode) {
    state.view = mode;
    for (const btn of viewBtns) {
      btn.setAttribute('aria-pressed', btn.dataset.view === mode ? 'true' : 'false');
    }
  }

  // Slow-motion threshold: the last two shots of whatever point.json is loaded!
  const slowStartIdx = Math.max(0, point.shots.length - 2);
  const slowStartT = point.shots[slowStartIdx] ? point.shots[slowStartIdx].t_hit : point.duration_sec;

  // The first time, start six shots from the end. The whole rally's there for anybody who wants it.
  const firstStartT = point.shots[Math.max(0, point.shots.length - 6)].t_hit;
  const invite = `Calendar had ${(point.shots[slowStartIdx].t_end - slowStartT).toFixed(2)} seconds. Your turn.`;

  const state = {
    t: reducedMotion ? slowStartT : filmMode ? 0 : firstStartT,
    playing: !reducedMotion && !filmMode,
    view: 'baseline',
    soundOn: false,
    soundTouched: false,
    scrubbing: false,
    detailsOpen: false,
    // Slow the last two shots down ONCE on the first watch, then replay at full speed!
    hasDoneSlowPass: reducedMotion || filmMode,
    inSlowMo: false,
    endHoldSec: 0,
    lastShotIdx: -1,
    lastFrameMs: 0,
    rafId: 0,
    hintHidden: false,
  };

  // Wait for bundled web fonts (fast ~50ms local woff2) so Noun cards render with Libre Caslon Text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 350))]);
    } catch { /* ignore */ }
  }

  // Mount 3D WebGL scene or graceful 2D rag-paper diagram fallback
  let renderer = null;
  let usingFallback = false;
  if (!forceFallback && hasWebGL()) {
    try {
      renderer = new CourtScene3D(stageEl, point, {
        reducedMotion,
        onViewChange: (mode) => syncViewButtons(mode),
      });
    } catch (err) {
      console.warn('WebGL init failed, switching to 2D court diagram:', err);
    }
  }
  if (!renderer) {
    usingFallback = true;
    renderer = new FallbackCourt2D(stageEl, point);
    // Drawn flat, on paper, with the page laid out around it instead of over it.
    document.getElementById('css').href = './plain.css';
    if (fallbackBadge) fallbackBadge.hidden = false;
    if (hintEl) hintEl.textContent = 'Drag the line below, or tap any shot on it';
  }

  // Tell the court which part of the screen has nothing written over it.
  const headEl = document.querySelector('.masthead');
  const dockEl = document.querySelector('.dock');
  function fit() {
    if (usingFallback) { renderer.resize(); return; }
    if (filmMode) { renderer.setBand(0, 1); return; }
    const top = headEl.getBoundingClientRect().bottom;
    const dock = dockEl.getBoundingClientRect();
    document.documentElement.style.setProperty('--dock', `${Math.round(dock.height)}px`);
    renderer.setBand(top / window.innerHeight, dock.top / window.innerHeight);
  }

  const audio = new CourtAudio();
  const audioEvents = buildAudioEvents(point);
  const playersById = new Map(point.players.map((p) => [p.id, p]));

  setTimeout(hideHint, 6500);
  function hideHint() {
    if (!state.hintHidden && hintEl) {
      state.hintHidden = true;
      hintEl.classList.add('is-hidden');
    }
  }

  function unlockAudioOnFirstTouch() {
    if (filmMode || (state.soundTouched && !state.soundOn)) return;
    if (state.soundTouched) { audio.unlock(true); return; } // a phone call can stop it; any touch brings it back
    state.soundTouched = true;
    if (audio.unlock(true)) {
      state.soundOn = true;
      updateSoundButton();
      audio.setAmbientPlaying(state.playing);
    }
  }

  function updateSoundButton() {
    soundBtn.setAttribute('aria-pressed', state.soundOn ? 'true' : 'false');
  }

  function updatePlayButton() {
    playBtn.setAttribute('aria-label', state.playing ? 'Pause' : 'Play');
    playBtn.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
    audio.setAmbientPlaying(state.playing && state.soundOn);
  }

  function setView(mode) {
    syncViewButtons(mode);
    renderer.setView(mode);
    renderer.update(state.t, { paused: !state.playing, snapCamera: reducedMotion });
  }

  // Build shot ticks along the bottom ink rule
  const tickButtons = [];
  for (let i = 0; i < point.shots.length; i += 1) {
    const shot = point.shots[i];
    const pct = (shot.t_hit / point.duration_sec) * 100;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tick-btn' + (shot.turning_point ? ' is-turn' : '');
    btn.style.left = `${pct.toFixed(3)}%`;
    btn.setAttribute('aria-label', `Shot ${shot.index}: ${shot.label} at ${fmtTime(shot.t_hit)}`);
    btn.title = `Shot ${shot.index} · ${shot.label} (${fmtTime(shot.t_hit)})`;
    btn.innerHTML = '<span class="tick-mark"></span>';
    btn.dataset.shot = String(i);
    // Fingers are handled by the whole line, below, so a drag can start on a tick. This is for the keyboard.
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (e.detail !== 0) return;
      unlockAudioOnFirstTouch();
      hideHint();
      jumpToShot(i);
    });
    ticksEl.appendChild(btn);
    tickButtons.push(btn);
  }

  function renderDetails(shot) {
    const hitter = playersById.get(shot.hitter);
    const conf = shot.height_confidence || 'medium';
    const errStr = typeof shot.height_error_ft === 'number' ? `±${shot.height_error_ft.toFixed(2)} ft` : '';
    const clipStr = typeof shot.t_clip === 'number' ? ` · clip ${fmtClipClock(shot.t_clip)}` : '';
    const apexStr = typeof shot.apex_ft === 'number' ? ` · peak ${shot.apex_ft.toFixed(1)} ft` : '';
    detailsEl.innerHTML =
      `<span class="detail-lead">Shot ${shot.index} of ${point.shots.length} · ${shot.label}` +
      (hitter ? ` (${hitter.name})` : '') +
      `</span>${clipStr}${apexStr} · ` +
      `<span class="conf-dot conf-${conf}" aria-hidden="true"></span>height est. ${errStr} (${conf})` +
      (shot.height_note ? `<br>${shot.height_note}` : '');
  }

  function updateUI() {
    const clampedT = Math.max(0, Math.min(point.duration_sec, state.t));
    const pct = (clampedT / point.duration_sec) * 100;
    fillEl.style.width = `${pct.toFixed(3)}%`;
    playheadEl.style.left = `${pct.toFixed(3)}%`;
    timeEl.textContent = `${fmtTime(clampedT)} / ${fmtTime(point.duration_sec)}`;

    if (slowMoEl) {
      slowMoEl.classList.toggle('is-visible', state.inSlowMo && state.playing && !filmMode);
    }

    const shotIdx = getShotIndexAtTime(point, clampedT);
    if (shotIdx !== state.lastShotIdx) {
      state.lastShotIdx = shotIdx;
      const shot = point.shots[shotIdx];
      noteEl.textContent = shot.note;
      detailsBtn.textContent = `Shot ${shot.index}`;
      renderDetails(shot);

      for (let i = 0; i < tickButtons.length; i += 1) {
        tickButtons[i].classList.toggle('is-active', i === shotIdx);
      }
    }
  }

  detailsBtn.addEventListener('click', () => {
    state.detailsOpen = !state.detailsOpen;
    detailsBtn.setAttribute('aria-expanded', state.detailsOpen ? 'true' : 'false');
    detailsEl.hidden = !state.detailsOpen;
    const shot = point.shots[Math.max(0, state.lastShotIdx)];
    if (shot) {
      detailsBtn.textContent = `Shot ${shot.index}`;
    }
    fit();
    renderer.update(Math.min(state.t, point.duration_sec), { paused: !state.playing, snapCamera: true });
  });

  function jumpToShot(idx) {
    const clamped = Math.max(0, Math.min(point.shots.length - 1, idx));
    state.t = point.shots[clamped].t_hit + 0.001;
    state.playing = false;
    state.inSlowMo = false;
    state.endHoldSec = 0;
    updatePlayButton();
    updateUI();
    renderer.update(state.t, { paused: true, snapCamera: reducedMotion });
    if (state.soundOn) {
      audio.playEvent({ kind: 'hit', shotType: point.shots[clamped].type, pos: point.shots[clamped].hit_pos });
    }
  }

  function timeFromClientX(clientX) {
    const rect = timelineEl.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    return frac * point.duration_sec;
  }

  let wasPlayingBeforeScrub = false;
  let pressed = null;
  timelineEl.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    pressed = { x: e.clientX, shot: e.target.closest('.tick-btn')?.dataset.shot, moved: false };
    unlockAudioOnFirstTouch();
    hideHint();
    timelineEl.setPointerCapture(e.pointerId);
    state.scrubbing = true;
    state.inSlowMo = false;
    state.endHoldSec = 0;
    wasPlayingBeforeScrub = state.playing;
    state.playing = false;
    updatePlayButton();
    state.t = timeFromClientX(e.clientX);
    updateUI();
    renderer.update(state.t, { paused: true });
  });

  timelineEl.addEventListener('pointermove', (e) => {
    if (!state.scrubbing) return;
    if (pressed && Math.abs(e.clientX - pressed.x) > 5) pressed.moved = true;
    state.t = timeFromClientX(e.clientX);
    updateUI();
    renderer.update(state.t, { paused: true });
  });

  const endScrub = () => {
    if (!state.scrubbing) return;
    state.scrubbing = false;
    unlockAudioOnFirstTouch();
    if (pressed && !pressed.moved && pressed.shot !== undefined) {
      jumpToShot(Number(pressed.shot)); // a tap on a tick goes to that shot and waits there
      return;
    }
    if (wasPlayingBeforeScrub && !reducedMotion) {
      state.playing = true;
      state.lastFrameMs = 0;
      updatePlayButton();
    }
  };
  timelineEl.addEventListener('pointerup', endScrub);
  timelineEl.addEventListener('pointercancel', endScrub);

  stageEl.addEventListener('pointerdown', () => {
    hideHint();
    unlockAudioOnFirstTouch();
  }, { passive: true });
  stageEl.addEventListener('pointerup', unlockAudioOnFirstTouch, { passive: true }); // an iPhone only counts it when you let go

  playBtn.addEventListener('click', () => {
    unlockAudioOnFirstTouch();
    hideHint();
    if (state.t >= point.duration_sec - 0.05) {
      state.t = 0;
      state.endHoldSec = 0;
    }
    state.playing = !state.playing;
    state.lastFrameMs = 0;
    updatePlayButton();
  });

  prevBtn.addEventListener('click', () => {
    unlockAudioOnFirstTouch();
    hideHint();
    const cur = getShotIndexAtTime(point, state.t);
    jumpToShot(cur > 0 ? cur - 1 : point.shots.length - 1);
  });

  nextBtn.addEventListener('click', () => {
    unlockAudioOnFirstTouch();
    hideHint();
    const cur = getShotIndexAtTime(point, state.t);
    jumpToShot(cur < point.shots.length - 1 ? cur + 1 : 0);
  });

  soundBtn.addEventListener('click', () => {
    state.soundTouched = true;
    state.soundOn = !state.soundOn;
    if (state.soundOn) audio.unlock(true);
    else audio.setEnabled(false);
    updateSoundButton();
    audio.setAmbientPlaying(state.playing && state.soundOn);
  });

  for (const btn of viewBtns) {
    btn.addEventListener('click', () => {
      unlockAudioOnFirstTouch();
      hideHint();
      setView(btn.dataset.view);
    });
  }

  // Full keyboard navigation without double-activating focused buttons!
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || standIn?.open) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.code === 'Space') {
      // If a button has keyboard focus, let native button activation handle Space cleanly
      if (tag === 'BUTTON' || tag === 'A') return;
      e.preventDefault();
      unlockAudioOnFirstTouch();
      hideHint();
      if (state.t >= point.duration_sec - 0.05) {
        state.t = 0;
        state.endHoldSec = 0;
      }
      state.playing = !state.playing;
      state.lastFrameMs = 0;
      updatePlayButton();
    } else if (e.key === 'k' || e.key === 'K') {
      e.preventDefault();
      unlockAudioOnFirstTouch();
      hideHint();
      if (state.t >= point.duration_sec - 0.05) {
        state.t = 0;
        state.endHoldSec = 0;
      }
      state.playing = !state.playing;
      state.lastFrameMs = 0;
      updatePlayButton();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      unlockAudioOnFirstTouch();
      const cur = getShotIndexAtTime(point, state.t);
      jumpToShot(Math.min(point.shots.length - 1, cur + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      unlockAudioOnFirstTouch();
      const cur = getShotIndexAtTime(point, state.t);
      jumpToShot(Math.max(0, cur - 1));
    } else if (e.key === '1') {
      setView('baseline');
    } else if (e.key === '2') {
      setView('above');
    } else if (e.key === '3') {
      setView('ball');
    } else if (e.key === 'm' || e.key === 'M') {
      state.soundTouched = true;
      state.soundOn = !state.soundOn;
      if (state.soundOn) audio.unlock(true);
      else audio.setEnabled(false);
      updateSoundButton();
    } else if (e.key === 'r' || e.key === 'R') {
      if (renderer.resetOrbit) renderer.resetOrbit();
      setView('baseline');
    }
  });

  // Pause cleanly when tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      audio.setAmbientPlaying(false);
      standIn?.interrupt('You were away for a moment, so that one doesn’t count.');
    } else {
      state.lastFrameMs = 0;
      if (state.playing && state.soundOn) audio.setAmbientPlaying(true);
    }
  });

  window.addEventListener('resize', () => {
    fit();
    if (standIn?.open) { standIn.redraw(); return; }
    renderer.update(Math.min(state.t, point.duration_sec), { paused: !state.playing, snapCamera: true });
  });

  function triggerEventsBetween(tPrev, tNext, slowMo) {
    if (!state.soundOn || tNext <= tPrev) return;
    for (const ev of audioEvents) {
      if (ev.t > tPrev && ev.t <= tNext) {
        audio.playEvent(ev, { slowMo });
      }
    }
  }

  let standIn = null;
  let lost = false; // the phone took the picture away
  if (!usingFallback) {
    standIn = new StandIn({
      point,
      scene: renderer,
      audio,
      soundOn: () => state.soundOn || !state.soundTouched,
      onOpen() {
        hideHint();
        if (!state.soundTouched) unlockAudioOnFirstTouch();
        state.playing = false;
        state.inSlowMo = false;
        updatePlayButton();
        updateUI();
      },
      onClose() {
        syncViewButtons('baseline');
        state.t = reducedMotion ? slowStartT : firstStartT;
        state.lastShotIdx = -1;
        state.playing = !reducedMotion;
        state.lastFrameMs = 0;
        updatePlayButton();
        updateUI();
        fit();
        renderer.update(state.t, { paused: !state.playing, snapCamera: true });
      },
      fit,
      canSee: () => !lost,
    });
    // A phone can take the picture away to save memory. Don't keep the clock running on a blank court.
    const canvas = renderer.renderer.domElement;
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      lost = true;
      audio.setAmbientPlaying(false);
      standIn.interrupt('The picture went away for a moment, so that one doesn’t count.');
    });
    canvas.addEventListener('webglcontextrestored', () => {
      lost = false;
      state.lastFrameMs = 0;
      audio.setAmbientPlaying(state.playing && state.soundOn);
      fit();
      if (standIn.open) standIn.redraw();
      else renderer.update(Math.min(state.t, point.duration_sec), { paused: !state.playing, snapCamera: true });
    });
  } else {
    document.getElementById('standin-open').hidden = true;
  }

  // Nothing's moving and nobody's touching it: stop drawing, and save the battery.
  let idle = 0;
  const wake = () => { idle = 0; };
  for (const type of ['pointerdown', 'pointermove', 'wheel', 'keydown', 'resize', 'visibilitychange', 'webglcontextrestored']) {
    window.addEventListener(type, wake, { capture: true, passive: true });
  }

  function tick(now) {
    state.rafId = requestAnimationFrame(tick);
    if (document.hidden || lost || filmMode || window.__HOLD__) return;
    if (standIn?.open) {
      standIn.frame(now);
      return;
    }
    const rawDt = state.lastFrameMs ? (now - state.lastFrameMs) / 1000 : 0;
    const dt = Math.max(0, Math.min(0.05, rawDt));
    state.lastFrameMs = now;

    if (state.playing && !state.scrubbing) {
      if (state.t < point.duration_sec) {
        // Slow the last two shots down ONCE on the first pass (0.38x), then replay at full 1.0x!
        const shouldSlow = !state.hasDoneSlowPass && state.t >= slowStartT;
        state.inSlowMo = shouldSlow;
        const speed = shouldSlow ? 0.38 : 1.0;
        const prevT = state.t;
        state.t = Math.min(point.duration_sec, state.t + dt * speed);
        triggerEventsBetween(prevT, state.t, shouldSlow);
      } else {
        // It's over. Leave it on the last picture, and hand it to whoever's watching.
        state.endHoldSec += dt;
        if (state.endHoldSec >= 0.7) {
          state.hasDoneSlowPass = true;
          state.inSlowMo = false;
          state.endHoldSec = 0;
          state.playing = false;
          updatePlayButton();
          updateUI();
          if (standIn) {
            noteEl.textContent = invite;
            document.getElementById('standin-open').classList.add('go');
          }
          state.lastShotIdx = -1;
          return;
        }
      }
      updateUI();
    }
    idle = state.playing || state.scrubbing ? 0 : idle + 1;
    if (idle > 90) return;
    renderer.update(Math.min(state.t, point.duration_sec), { paused: !state.playing });
  }

  // Deterministic API for frame-by-frame film rendering & automated verification
  window.__ONE_POINT_API__ = {
    point,
    usingFallback,
    setTime(tSec) {
      state.t = Math.max(0, Math.min(point.duration_sec, tSec));
      state.endHoldSec = 0;
      updateUI();
      renderer.update(state.t, { paused: !state.playing, snapCamera: true });
    },
    setView(mode) {
      setView(mode);
    },
    setPlaying(on) {
      state.playing = Boolean(on);
      state.lastFrameMs = 0;
      updatePlayButton();
    },
    setCamera(pos, target, fov) {
      if (renderer.setCameraOverride) renderer.setCameraOverride(pos, target, fov);
    },
    clearCamera() {
      if (renderer.clearCameraOverride) renderer.clearCameraOverride();
    },
    renderNow(snapCamera = true) {
      renderer.update(state.t, { paused: !state.playing, snapCamera });
    },
    getState() {
      return {
        t: state.t,
        playing: state.playing,
        view: state.view,
        soundOn: state.soundOn,
        detailsOpen: state.detailsOpen,
        hasDoneSlowPass: state.hasDoneSlowPass,
        inSlowMo: state.inSlowMo,
        shotIndex: getShotIndexAtTime(point, state.t),
        usingFallback,
        reducedMotion,
      };
    },
  };

  updateSoundButton();
  updatePlayButton();
  updateUI();
  fit();
  renderer.update(state.t, { paused: !state.playing, snapCamera: true });
  state.lastFrameMs = 0;
  state.rafId = requestAnimationFrame(tick);
  window.__ONE_POINT_API__.standIn = standIn;
  if (standIn && location.hash === '#stand-in') standIn.enter();
}

main().catch((err) => {
  console.error(err);
  const noteEl = document.getElementById('shot-note');
  if (noteEl) noteEl.textContent = 'Could not load the rally data. Please reload the page.';
});
