// Main application controller for One point.
// Loads point.json, mounts Three.js 3D court (or 2D architectural diagram fallback),
// wires timeline scrubbing, 3 views, Web Audio foley, keyboard navigation, and reduced motion.

import { buildAudioEvents, getShotIndexAtTime } from './trajectory.js';
import { CourtAudio } from './audio.js';
import { CourtScene3D } from './scene.js';
import { FallbackCourt2D } from './fallback2d.js';

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
  } catch {
    return false;
  }
}

function fmtTime(sec) {
  const s = Math.max(0, sec);
  return `${s.toFixed(1)}s`;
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
  const metaEl = document.getElementById('shot-meta');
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

  // Mount 3D WebGL scene or graceful 2D rag-paper diagram fallback
  let renderer = null;
  let usingFallback = false;
  if (!forceFallback && hasWebGL()) {
    try {
      renderer = new CourtScene3D(stageEl, point, { reducedMotion });
    } catch (err) {
      console.warn('WebGL init failed, switching to 2D court diagram:', err);
    }
  }
  if (!renderer) {
    usingFallback = true;
    renderer = new FallbackCourt2D(stageEl, point);
    if (fallbackBadge) fallbackBadge.hidden = false;
    if (hintEl) hintEl.textContent = '2D diagram · drag the bar or tap any tick';
  }

  const audio = new CourtAudio();
  const audioEvents = buildAudioEvents(point);
  const playersById = new Map(point.players.map((p) => [p.id, p]));

  const state = {
    // Under reduced motion, open still on the turning point (Shot 13 -> 14) so nothing moves unasked.
    t: reducedMotion ? 13.56 : 0,
    playing: !reducedMotion && !filmMode,
    view: 'baseline',
    soundOn: false,
    soundTouched: false,
    scrubbing: false,
    lastShotIdx: -1,
    lastFrameMs: 0,
    rafId: 0,
    hintHidden: false,
  };

  function hideHint() {
    if (!state.hintHidden && hintEl) {
      state.hintHidden = true;
      hintEl.classList.add('is-hidden');
    }
  }

  // First intentional gesture enables sound (silent until first touch, with obvious toggle)
  function unlockAudioOnFirstTouch() {
    if (state.soundTouched || filmMode) return;
    state.soundTouched = true;
    if (audio.unlock(true)) {
      state.soundOn = true;
      updateSoundButton();
      audio.setAmbientPlaying(state.playing);
    }
  }

  function updateSoundButton() {
    soundBtn.setAttribute('aria-pressed', state.soundOn ? 'true' : 'false');
    soundBtn.textContent = state.soundOn ? 'Sound on' : 'Sound off';
  }

  function updatePlayButton() {
    playBtn.textContent = state.playing ? 'Pause' : 'Play';
    playBtn.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
    audio.setAmbientPlaying(state.playing && state.soundOn);
  }

  function setView(mode) {
    state.view = mode;
    renderer.setView(mode);
    for (const btn of viewBtns) {
      btn.setAttribute('aria-pressed', btn.dataset.view === mode ? 'true' : 'false');
    }
    renderer.update(state.t, { paused: !state.playing, snapCamera: reducedMotion });
  }

  // Build 14 shot ticks along the bottom ink rule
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
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      unlockAudioOnFirstTouch();
      hideHint();
      jumpToShot(i);
    });
    ticksEl.appendChild(btn);
    tickButtons.push(btn);
  }

  function updateUI() {
    const pct = Math.max(0, Math.min(100, (state.t / point.duration_sec) * 100));
    fillEl.style.width = `${pct.toFixed(3)}%`;
    playheadEl.style.left = `${pct.toFixed(3)}%`;
    timeEl.textContent = `${fmtTime(state.t)} / ${fmtTime(point.duration_sec)}`;

    const shotIdx = getShotIndexAtTime(point, state.t);
    if (shotIdx !== state.lastShotIdx) {
      state.lastShotIdx = shotIdx;
      const shot = point.shots[shotIdx];
      const hitter = playersById.get(shot.hitter);
      noteEl.textContent = shot.note;

      const conf = shot.height_confidence || 'medium';
      const errStr = typeof shot.height_error_ft === 'number' ? `±${shot.height_error_ft.toFixed(2)} ft` : '';
      metaEl.innerHTML =
        `<span class="conf-dot conf-${conf}" aria-hidden="true"></span>` +
        `Shot ${shot.index} of ${point.shots.length} · ${shot.label}` +
        (hitter ? ` (${hitter.name})` : '') +
        ` · height est. ${errStr} (${conf})`;

      for (let i = 0; i < tickButtons.length; i += 1) {
        tickButtons[i].classList.toggle('is-active', i === shotIdx);
      }
    }
  }

  function jumpToShot(idx) {
    const clamped = Math.max(0, Math.min(point.shots.length - 1, idx));
    state.t = point.shots[clamped].t_hit + 0.001;
    state.playing = false;
    updatePlayButton();
    updateUI();
    renderer.update(state.t, { paused: true, snapCamera: reducedMotion });
    if (state.soundOn) {
      audio.playEvent({ kind: 'hit', shotType: point.shots[clamped].type, pos: point.shots[clamped].hit_pos });
    }
  }

  // Timeline drag scrubbing (one-thumb friendly!)
  function timeFromClientX(clientX) {
    const rect = timelineEl.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    return frac * point.duration_sec;
  }

  let wasPlayingBeforeScrub = false;
  timelineEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.tick-btn')) return; // let tick tap snap cleanly
    unlockAudioOnFirstTouch();
    hideHint();
    timelineEl.setPointerCapture(e.pointerId);
    state.scrubbing = true;
    wasPlayingBeforeScrub = state.playing;
    state.playing = false;
    updatePlayButton();
    state.t = timeFromClientX(e.clientX);
    updateUI();
    renderer.update(state.t, { paused: true });
  });

  timelineEl.addEventListener('pointermove', (e) => {
    if (!state.scrubbing) return;
    state.t = timeFromClientX(e.clientX);
    updateUI();
    renderer.update(state.t, { paused: true });
  });

  const endScrub = () => {
    if (!state.scrubbing) return;
    state.scrubbing = false;
    if (wasPlayingBeforeScrub && !reducedMotion) {
      state.playing = true;
      state.lastFrameMs = performance.now();
      updatePlayButton();
    }
  };
  timelineEl.addEventListener('pointerup', endScrub);
  timelineEl.addEventListener('pointercancel', endScrub);

  // Stage pointer touch unlocks audio gently on first interaction
  stageEl.addEventListener('pointerdown', () => {
    hideHint();
    unlockAudioOnFirstTouch();
  }, { passive: true });

  // Buttons
  playBtn.addEventListener('click', () => {
    unlockAudioOnFirstTouch();
    hideHint();
    if (state.t >= point.duration_sec - 0.05) state.t = 0;
    state.playing = !state.playing;
    state.lastFrameMs = performance.now();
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

  // Full keyboard control on its own
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.code === 'Space' || e.key === 'k' || e.key === 'K') {
      e.preventDefault();
      unlockAudioOnFirstTouch();
      hideHint();
      if (state.t >= point.duration_sec - 0.05) state.t = 0;
      state.playing = !state.playing;
      state.lastFrameMs = performance.now();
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
    } else {
      state.lastFrameMs = performance.now();
      if (state.playing && state.soundOn) audio.setAmbientPlaying(true);
    }
  });

  window.addEventListener('resize', () => {
    renderer.resize();
    renderer.update(state.t, { paused: !state.playing, snapCamera: true });
  });

  // Main animation loop (halted when tab is hidden or in deterministic film capture mode)
  function triggerEventsBetween(tPrev, tNext) {
    if (!state.soundOn || tNext <= tPrev) return;
    for (const ev of audioEvents) {
      if (ev.t > tPrev && ev.t <= tNext) {
        audio.playEvent(ev);
      }
    }
  }

  function tick(now) {
    state.rafId = requestAnimationFrame(tick);
    if (document.hidden || filmMode) return;
    const dt = state.lastFrameMs ? Math.min(0.05, (now - state.lastFrameMs) / 1000) : 0;
    state.lastFrameMs = now;

    if (state.playing && !state.scrubbing) {
      const prevT = state.t;
      state.t += dt;
      if (state.t >= point.duration_sec) {
        // Brief beat at the end, then loop quietly back to the serve
        if (state.t >= point.duration_sec + 1.1) {
          state.t = 0;
          if (state.soundOn) audio.playEvent(audioEvents[0]);
        }
      } else {
        triggerEventsBetween(prevT, state.t);
      }
      updateUI();
    }
    renderer.update(Math.min(state.t, point.duration_sec), { paused: !state.playing });
  }

  // Deterministic API for frame-by-frame film rendering & automated verification
  window.__ONE_POINT_API__ = {
    point,
    usingFallback,
    setTime(tSec) {
      state.t = Math.max(0, Math.min(point.duration_sec, tSec));
      updateUI();
      renderer.update(state.t, { paused: !state.playing, snapCamera: true });
    },
    setView(mode) {
      setView(mode);
    },
    setPlaying(on) {
      state.playing = Boolean(on);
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
        shotIndex: getShotIndexAtTime(point, state.t),
        usingFallback,
        reducedMotion,
      };
    },
  };

  // Initial render
  updateSoundButton();
  updatePlayButton();
  updateUI();
  renderer.update(state.t, { paused: !state.playing, snapCamera: true });
  state.lastFrameMs = performance.now();
  state.rafId = requestAnimationFrame(tick);
}

main().catch((err) => {
  console.error(err);
  const noteEl = document.getElementById('shot-note');
  if (noteEl) noteEl.textContent = 'Could not load the rally data. Please reload the page.';
});
