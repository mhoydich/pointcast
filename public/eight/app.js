// Application controller for "It takes eight".
// Coordinates the 8-part picker, full-screen stage canvas, Web Audio engine,
// wall-clock sync & nudge tray, Auld Lang Syne cross-phone lyrics, QR share sheet,
// keyboard navigation, wake lock, and tab visibility lifecycle. CC0.
(function () {
  "use strict";

  var PLAYERS = window.EIGHT_PLAYERS || [];
  var CLOCK = window.EIGHT_CLOCK;
  var SCORE = window.EIGHT_SCORE;
  var STAGE = window.EIGHT_STAGE;

  // DOM references
  var pickerEl = document.getElementById("picker");
  var bandListEl = document.getElementById("band-list");
  var nyNoticeEl = document.getElementById("ny-notice");
  var btnPickerQr = document.getElementById("btn-picker-qr");

  var stageViewEl = document.getElementById("stage-view");
  var stageCanvas = document.getElementById("stage-canvas");
  var stageCtx = stageCanvas ? stageCanvas.getContext("2d") : null;
  var stageLabelEl = document.getElementById("stage-label");
  var stageStatusEl = document.getElementById("stage-status");
  var lyricBarEl = document.getElementById("lyric-bar");
  var joinOverlayEl = document.getElementById("join-overlay");
  var btnJoin = document.getElementById("btn-join");

  var syncTrayEl = document.getElementById("sync-tray");
  var beatDotsEl = document.getElementById("beat-dots");
  var beatDots = beatDotsEl ? Array.prototype.slice.call(beatDotsEl.querySelectorAll(".beat-dot")) : [];
  var clockStatusEl = document.getElementById("clock-status");
  var nudgeEarlierBtn = document.getElementById("nudge-earlier");
  var nudgeLaterBtn = document.getElementById("nudge-later");
  var nudgeResetBtn = document.getElementById("nudge-reset");
  var nudgeValEl = document.getElementById("nudge-val");

  var moreTrayEl = document.getElementById("more-tray");
  var btnMore = document.getElementById("btn-more");
  var btnMute = document.getElementById("btn-mute");
  var btnPractice = document.getElementById("btn-practice");
  var btnSync = document.getElementById("btn-sync");
  var btnQr = document.getElementById("btn-qr");
  var btnSwitch = document.getElementById("btn-switch");

  var qrModalEl = document.getElementById("qr-modal");
  var qrCanvas = document.getElementById("qr-canvas");
  var qrUrlEl = document.getElementById("qr-url");
  var btnCopyLink = document.getElementById("btn-copy-link");
  var btnCloseQr = document.getElementById("btn-close-qr");

  var themeColorMeta = document.querySelector('meta[name="theme-color"]');

  var reducedMotionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reducedMotion = reducedMotionQuery ? reducedMotionQuery.matches : false;
  if (reducedMotionQuery) {
    var onMotionChange = function (e) { reducedMotion = e.matches; };
    if (reducedMotionQuery.addEventListener) reducedMotionQuery.addEventListener("change", onMotionChange);
    else if (reducedMotionQuery.addListener) reducedMotionQuery.addListener(onMotionChange);
  }

  // Application state
  var state = {
    view: "picker", // "picker" | "stage"
    partId: null,
    audioStarted: false,
    muted: false,
    practice: false,
    syncOpen: false,
    moreOpen: false,
    qrOpen: false,
    lastFocusBeforeQr: null,
    rafId: null,
    lastFrameMs: 0,
    hiddenAt: 0,
    quietTimer: null,
    wakeLock: null,
    stageW: 0,
    stageH: 0,
    stageDpr: 1,
    pickerScale: 2,
    smoothed: [0, 0, 0, 0, 0, 0, 0, 0],
    lastLitWritten: [-1, -1, -1, -1, -1, -1, -1, -1],
    lastLyricKey: "",
    lastBeatDot: -1
  };

  var bandButtons = [];
  var bandNounCanvases = [];

  // ---------------------------------------------------------------------------
  // Defensive wrappers around window.EIGHT_ENGINE (handles any optional audio setup)
  // ---------------------------------------------------------------------------
  function getEngine() {
    return window.EIGHT_ENGINE || null;
  }

  var FULL_VOLUME = 0.88;

  function hasWebAudio() {
    return Boolean(window.AudioContext || window.webkitAudioContext);
  }

  // Say the sound's on only when it is. A phone can refuse to start it, or a call can take it away.
  function checkSound() {
    if (document.hidden || state.view !== "stage" || state.partId === null) return;
    var on = engineIsAudioRunning();
    if (on === state.audioStarted) return;
    state.audioStarted = on;
    updateControlButtons();
    scheduleQuietHud();
  }

  function startFromTap(partId) {
    state.audioStarted = true;
    engineStart(partId).then(checkSound, checkSound);
    setTimeout(checkSound, 900);
  }

  function engineStart(partId) {
    var eng = getEngine();
    if (!eng || !hasWebAudio()) return Promise.resolve(false);
    try {
      var opts = { practice: state.practice, muted: state.muted, volume: FULL_VOLUME };
      var res = null;
      if (typeof eng.start === "function") {
        res = eng.start(partId, opts);
      } else if (typeof eng.startPart === "function") {
        res = eng.startPart(partId, opts);
      } else if (typeof eng.play === "function") {
        res = eng.play(partId, opts);
      }
      // If a phone call stops the sound and it can't start again by itself, bring back the button.
      var ctx = typeof eng.getContext === "function" ? eng.getContext() : null;
      if (ctx) {
        ctx.onstatechange = function () {
          checkSound();
        };
      }
      if (typeof eng.setPractice === "function") eng.setPractice(state.practice);
      if (typeof eng.setMuted === "function") eng.setMuted(state.muted);
      else if (typeof eng.setVolume === "function") eng.setVolume(state.muted ? 0 : FULL_VOLUME);
      if (res && typeof res.then === "function") {
        return res.then(function () { return engineIsAudioRunning(); }, function () { return false; });
      }
      return Promise.resolve(engineIsAudioRunning());
    } catch (_) {
      return Promise.resolve(false);
    }
  }

  function engineSetPart(partId) {
    var eng = getEngine();
    if (!eng || !hasWebAudio()) return;
    try {
      if (typeof eng.setPart === "function") eng.setPart(partId);
      else if (typeof eng.start === "function") eng.start(partId, { practice: state.practice, muted: state.muted, volume: FULL_VOLUME });
    } catch (_) { /* ignore */ }
  }

  function engineStop() {
    var eng = getEngine();
    if (!eng) return;
    try {
      if (typeof eng.stop === "function") eng.stop();
    } catch (_) { /* ignore */ }
  }

  function engineSetMuted(muted) {
    var eng = getEngine();
    if (!eng) return;
    try {
      if (typeof eng.setMuted === "function") eng.setMuted(muted);
      else if (typeof eng.setVolume === "function") eng.setVolume(muted ? 0 : FULL_VOLUME);
      else if (typeof eng.mute === "function") eng.mute(muted);
    } catch (_) { /* ignore */ }
  }

  function engineSetPractice(practice) {
    var eng = getEngine();
    if (!eng) return;
    try {
      if (typeof eng.setPractice === "function") eng.setPractice(practice);
    } catch (_) { /* ignore */ }
  }

  function engineSuspendHidden() {
    var eng = getEngine();
    if (!eng) return;
    try {
      if (typeof eng.suspendForHidden === "function") eng.suspendForHidden();
      else if (typeof eng.suspend === "function") eng.suspend();
    } catch (_) { /* ignore */ }
  }

  function engineResumeVisible() {
    var eng = getEngine();
    if (!eng) return;
    try {
      if (typeof eng.resumeFromVisible === "function") eng.resumeFromVisible();
      else if (typeof eng.resume === "function") eng.resume();
    } catch (_) { /* ignore */ }
  }

  function engineNotifyTiming() {
    var eng = getEngine();
    if (!eng) return;
    try {
      if (typeof eng.resync === "function") eng.resync();
      else if (typeof eng.onClockChange === "function") eng.onClockChange();
    } catch (_) { /* ignore */ }
  }

  function engineIsAudioRunning() {
    var eng = getEngine();
    if (!eng) return false;
    try {
      if (typeof eng.getContext === "function") {
        var ctx = eng.getContext();
        if (ctx) return ctx.state === "running";
      }
      if (typeof eng.isRunning === "function") return Boolean(eng.isRunning());
    } catch (_) { /* ignore */ }
    return state.audioStarted;
  }

  // ---------------------------------------------------------------------------
  // Share URL & QR Sheet
  // ---------------------------------------------------------------------------
  function getShareUrl() {
    try {
      var loc = window.location;
      if (loc.hostname === "pointcast.xyz" || loc.hostname === "www.pointcast.xyz") {
        return "https://pointcast.xyz/eight/";
      }
      if (loc.protocol === "http:" || loc.protocol === "https:") {
        var cleanPath = loc.pathname.replace(/index\.html$/, "");
        return loc.origin + cleanPath;
      }
    } catch (_) { /* ignore */ }
    return "https://pointcast.xyz/eight/";
  }

  function openQrModal(triggerEl) {
    state.lastFocusBeforeQr = triggerEl || document.activeElement;
    state.qrOpen = true;
    clearQuietHud();

    var url = getShareUrl();
    if (qrUrlEl) qrUrlEl.textContent = url;
    if (qrCanvas && window.DUCKS_QR && typeof window.DUCKS_QR.render === "function") {
      try {
        window.DUCKS_QR.render(qrCanvas, url, "#1f1a16", "#f4efe4");
      } catch (_) { /* ignore */ }
    }

    if (btnCopyLink) btnCopyLink.textContent = "Copy link";
    if (qrModalEl) qrModalEl.hidden = false;
    if (btnQr) btnQr.setAttribute("aria-expanded", "true");
    if (btnCloseQr) btnCloseQr.focus();
  }

  function closeQrModal() {
    if (!state.qrOpen) return;
    state.qrOpen = false;
    if (qrModalEl) qrModalEl.hidden = true;
    if (btnQr) btnQr.setAttribute("aria-expanded", "false");
    if (state.lastFocusBeforeQr && typeof state.lastFocusBeforeQr.focus === "function") {
      try { state.lastFocusBeforeQr.focus(); } catch (_) { /* ignore */ }
    }
    scheduleQuietHud();
  }

  function copyShareLink() {
    var url = getShareUrl();
    var markCopied = function () {
      if (!btnCopyLink) return;
      btnCopyLink.textContent = "Copied";
      setTimeout(function () {
        if (btnCopyLink) btnCopyLink.textContent = "Copy link";
      }, 1800);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(url).then(markCopied, function () {
        fallbackCopy(url, markCopied);
      });
    } else {
      fallbackCopy(url, markCopied);
    }
  }

  function fallbackCopy(text, done) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      if (done) done();
    } catch (_) { /* ignore */ }
  }

  // ---------------------------------------------------------------------------
  // Screen Wake Lock
  // ---------------------------------------------------------------------------
  function requestWakeLock() {
    if (!navigator.wakeLock || typeof navigator.wakeLock.request !== "function") {
      state.mayDoze = true;
      return;
    }
    if (document.hidden || state.view !== "stage" || state.wakeLock) return;
    navigator.wakeLock.request("screen").then(function (lock) {
      state.wakeLock = lock;
      state.mayDoze = false;
      lock.addEventListener("release", function () {
        if (state.wakeLock === lock) state.wakeLock = null;
        setTimeout(requestWakeLock, 1500); // only does anything if you're still looking at it
      });
    }).catch(function () {
      state.mayDoze = true;
      updateControlButtons();
    });
  }

  function releaseWakeLock() {
    if (!state.wakeLock) return;
    var lock = state.wakeLock;
    state.wakeLock = null;
    try { lock.release(); } catch (_) { /* ignore */ }
  }

  // ---------------------------------------------------------------------------
  // Picker setup & integer-scaled Nouns
  // ---------------------------------------------------------------------------
  function computePickerScale() {
    var w = window.innerWidth || 390;
    if (w >= 1320) return 4; // 128x128
    if (w >= 900) return 3;  // 96x96
    return 2;                // 64x64
  }

  function renderPickerNouns() {
    if (!STAGE) return;
    var scale = computePickerScale();
    state.pickerScale = scale;
    for (var i = 0; i < PLAYERS.length; i++) {
      if (bandNounCanvases[i]) {
        STAGE.drawMiniStrip(bandNounCanvases[i], PLAYERS[i], scale);
      }
    }
  }

  function buildPicker() {
    if (!bandListEl) return;
    bandListEl.textContent = "";
    bandButtons = [];
    bandNounCanvases = [];

    for (var i = 0; i < PLAYERS.length; i++) {
      (function (player) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "band-strip";
        btn.setAttribute("role", "listitem");
        btn.dataset.part = String(player.id);
        btn.setAttribute("aria-label", player.number + ", " + player.name + " — " + player.hint);

        btn.style.setProperty("--bg", player.bg);
        btn.style.setProperty("--bg-rest", player.bgRest);
        btn.style.setProperty("--bg-lit", player.bgLit);
        btn.style.setProperty("--ink", player.ink);
        btn.style.setProperty("--muted-ink", player.mutedInk);
        btn.style.setProperty("--glow", player.glow);
        btn.style.setProperty("--lit", "0");

        var nounCanvas = document.createElement("canvas");
        nounCanvas.className = "band-noun";
        nounCanvas.setAttribute("aria-hidden", "true");

        var copy = document.createElement("span");
        copy.className = "band-copy";
        var nameEl = document.createElement("span");
        nameEl.className = "band-name";
        nameEl.textContent = player.name;
        var hintEl = document.createElement("span");
        hintEl.className = "band-hint";
        hintEl.textContent = player.hint;
        copy.appendChild(nameEl);
        copy.appendChild(hintEl);

        var meta = document.createElement("span");
        meta.className = "band-meta";
        var numEl = document.createElement("span");
        numEl.className = "band-num";
        numEl.textContent = String(player.number);
        var lampEl = document.createElement("span");
        lampEl.className = "band-lamp";
        lampEl.setAttribute("aria-hidden", "true");
        meta.appendChild(numEl);
        meta.appendChild(lampEl);

        btn.appendChild(nounCanvas);
        btn.appendChild(copy);
        btn.appendChild(meta);

        btn.addEventListener("click", function () {
          enterStage(player.id, { fromGesture: true });
        });

        bandListEl.appendChild(btn);
        bandButtons.push(btn);
        bandNounCanvases.push(nounCanvas);
      })(PLAYERS[i]);
    }

    renderPickerNouns();
  }

  // ---------------------------------------------------------------------------
  // Stage View, Theme, Controls, & URL Sync
  // ---------------------------------------------------------------------------
  function applyStageTheme(player) {
    if (!stageViewEl || !player) return;
    var darkBg = player.lightText !== false;
    stageViewEl.style.setProperty("--stage-bg", player.bg);
    stageViewEl.style.setProperty("--stage-ink", player.ink);
    stageViewEl.style.setProperty("--stage-muted", player.mutedInk);
    stageViewEl.style.setProperty("--stage-glow", darkBg ? player.glow : "#fff8df");
    stageViewEl.style.setProperty(
      "--stage-border",
      darkBg ? "rgba(246, 238, 224, 0.28)" : "rgba(31, 23, 17, 0.34)"
    );
    stageViewEl.style.setProperty("--stage-btn-bg", darkBg ? player.bgRest : "#b27727");
    stageViewEl.style.setProperty("--stage-tray-bg", darkBg ? player.bgRest : "#aa7021");
    stageViewEl.style.setProperty("--stage-btn-active-bg", darkBg ? player.ink : "#1f1711");
    stageViewEl.style.setProperty("--stage-btn-active-ink", darkBg ? "#1f1a16" : "#f6eee0");

    if (themeColorMeta) themeColorMeta.setAttribute("content", player.bg);
  }

  function resizeStageCanvas() {
    if (!stageCanvas) return;
    var w = window.innerWidth || 390;
    var h = window.innerHeight || 844;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.stageW = w;
    state.stageH = h;
    state.stageDpr = dpr;
    var pw = Math.round(w * dpr);
    var ph = Math.round(h * dpr);
    if (stageCanvas.width !== pw || stageCanvas.height !== ph) {
      stageCanvas.width = pw;
      stageCanvas.height = ph;
    }
  }

  function updateUrlPart(partId) {
    if (!window.history || typeof window.history.replaceState !== "function") return;
    try {
      var url = new URL(window.location.href);
      url.searchParams.delete("p");
      url.searchParams.delete("player");
      if (partId === null || partId === undefined) {
        url.searchParams.delete("part");
      } else {
        url.searchParams.set("part", String(partId + 1));
      }
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) { /* ignore file:// or restricted origins */ }
  }

  function updateStageCaption() {
    var player = PLAYERS[state.partId];
    if (!player) return;
    if (stageLabelEl) {
      stageLabelEl.innerHTML = "";
      var em = document.createElement("em");
      em.textContent = player.number + " of 8";
      stageLabelEl.appendChild(em);
      stageLabelEl.appendChild(document.createTextNode(" · " + player.name));
    }

    if (stageStatusEl) {
      var parts = [];
      if (!hasWebAudio()) {
        parts.push("Audio unavailable");
      } else if (!state.audioStarted) {
        parts.push("Silent until tap");
      } else if (state.muted) {
        parts.push("Muted");
      } else if (state.practice) {
        parts.push("Next door on");
      } else if (CLOCK && CLOCK.getStatus().synced) {
        parts.push("Synced");
      }
      if (state.mayDoze && state.audioStarted) parts.push("Turn off auto-lock");
      stageStatusEl.textContent = parts.join(" · ");
    }
  }

  function updateControlButtons() {
    if (btnMute) {
      btnMute.textContent = state.muted ? "Muted" : "Sound on";
      btnMute.setAttribute("aria-pressed", state.muted ? "true" : "false");
    }
    if (btnPractice) {
      btnPractice.setAttribute("aria-pressed", state.practice ? "true" : "false");
    }
    if (btnSync) {
      btnSync.setAttribute("aria-expanded", state.syncOpen ? "true" : "false");
      btnSync.classList.toggle("is-active", state.syncOpen);
    }
    if (btnMore) {
      btnMore.setAttribute("aria-expanded", state.moreOpen ? "true" : "false");
      btnMore.classList.toggle("is-active", state.moreOpen);
    }
    if (syncTrayEl) {
      syncTrayEl.hidden = !state.syncOpen;
    }
    if (moreTrayEl) {
      moreTrayEl.hidden = !state.moreOpen;
    }
    if (joinOverlayEl) {
      joinOverlayEl.hidden = state.audioStarted;
    }
    updateStageCaption();
  }

  function updateClockReadout() {
    if (!CLOCK) return;
    var info = CLOCK.getStatus();
    if (clockStatusEl) {
      clockStatusEl.textContent = info.status || "phone clock";
    }
    if (nudgeValEl) {
      var n = info.nudgeMs || 0;
      nudgeValEl.textContent = (n > 0 ? "+" : "") + n + " ms";
    }
    updateStageCaption();
  }

  function clearQuietHud() {
    if (state.quietTimer) {
      clearTimeout(state.quietTimer);
      state.quietTimer = null;
    }
    if (stageViewEl) stageViewEl.classList.remove("is-quiet");
  }

  function scheduleQuietHud() {
    clearQuietHud();
    if (
      state.view !== "stage" ||
      !state.audioStarted ||
      state.muted ||
      state.syncOpen ||
      state.moreOpen ||
      state.qrOpen
    ) {
      return;
    }
    state.quietTimer = setTimeout(function () {
      if (
        state.view === "stage" &&
        state.audioStarted &&
        !state.muted &&
        !state.syncOpen &&
        !state.qrOpen
      ) {
        stageViewEl.classList.add("is-quiet");
      }
    }, 6000);
  }

  function enterStage(partId, opts) {
    var options = opts || {};
    var idx = Math.max(0, Math.min(PLAYERS.length - 1, Math.floor(partId)));
    var player = PLAYERS[idx];
    if (!player) return;

    var switchingInStage = state.view === "stage";
    state.view = "stage";
    state.partId = idx;
    state.lastLyricKey = "";
    state.lastBeatDot = -1;

    applyStageTheme(player);
    if (pickerEl) pickerEl.hidden = true;
    if (stageViewEl) stageViewEl.hidden = false;
    document.body.classList.add("on-stage");

    resizeStageCanvas();
    updateUrlPart(idx);
    requestWakeLock();

    if (options.fromGesture) {
      state.muted = false;
      if (switchingInStage && state.audioStarted) {
        engineSetPart(idx);
        engineSetMuted(false);
      } else {
        startFromTap(idx);
      }
    } else if (options.tryAutoplay) {
      state.audioStarted = false;
      engineStart(idx).then(function (running) {
        if (state.view === "stage" && state.partId === idx) {
          state.audioStarted = Boolean(running);
          updateControlButtons();
          scheduleQuietHud();
        }
      });
    } else if (!switchingInStage) {
      state.audioStarted = false;
    } else if (state.audioStarted) {
      engineSetPart(idx);
    }

    updateControlButtons();
    scheduleQuietHud();
    ensureLoop();
  }

  function joinFromOverlay() {
    if (state.partId === null) return;
    state.muted = false;
    startFromTap(state.partId);
    updateControlButtons();
    scheduleQuietHud();
  }

  function exitStage() {
    var previousPart = state.partId;
    clearQuietHud();
    closeQrModal();
    engineStop();
    releaseWakeLock();

    state.view = "picker";
    state.partId = null;
    state.audioStarted = false;
    state.syncOpen = false;
    state.moreOpen = false;
    state.lastLyricKey = "";

    if (stageViewEl) stageViewEl.hidden = true;
    if (pickerEl) pickerEl.hidden = false;
    document.body.classList.remove("on-stage");
    if (themeColorMeta) themeColorMeta.setAttribute("content", "#f4efe4");

    updateUrlPart(null);
    updateControlButtons();
    renderPickerNouns();

    if (previousPart !== null && bandButtons[previousPart]) {
      try { bandButtons[previousPart].focus(); } catch (_) { /* ignore */ }
    }
    ensureLoop();
  }

  function toggleMute() {
    if (state.view !== "stage") return;
    if (!state.audioStarted) {
      joinFromOverlay();
      return;
    }
    state.muted = !state.muted;
    engineSetMuted(state.muted);
    updateControlButtons();
    scheduleQuietHud();
  }

  function togglePractice() {
    state.practice = !state.practice;
    engineSetPractice(state.practice);
    updateControlButtons();
    scheduleQuietHud();
  }

  function toggleSyncTray() {
    state.syncOpen = !state.syncOpen;
    if (state.syncOpen) state.moreOpen = false;
    updateControlButtons();
    updateClockReadout();
    scheduleQuietHud();
  }

  function toggleMoreTray() {
    state.moreOpen = !state.moreOpen;
    if (state.moreOpen) state.syncOpen = false;
    updateControlButtons();
    scheduleQuietHud();
  }

  function applyNudge(deltaMs) {
    if (!CLOCK) return;
    CLOCK.nudge(deltaMs);
    engineNotifyTiming();
    updateClockReadout();
    scheduleQuietHud();
  }

  function resetNudge() {
    if (!CLOCK) return;
    CLOCK.setNudge(0);
    engineNotifyTiming();
    updateClockReadout();
    scheduleQuietHud();
  }

  // ---------------------------------------------------------------------------
  // Auld Lang Syne cross-phone lyric rendering
  // ---------------------------------------------------------------------------
  function renderLyricBar(lyric, isAuld) {
    if (!lyricBarEl) return;
    if (!isAuld || !lyric || !lyric.words || !lyric.words.length) {
      if (!lyricBarEl.hidden) {
        lyricBarEl.hidden = true;
        lyricBarEl.textContent = "";
        state.lastLyricKey = "";
      }
      return;
    }

    var key =
      lyric.line +
      "|" +
      lyric.activeWordIdx +
      "|" +
      lyric.partWordStart +
      "-" +
      lyric.partWordEnd +
      "|" +
      state.partId;
    if (key === state.lastLyricKey && !lyricBarEl.hidden) return;
    state.lastLyricKey = key;

    lyricBarEl.hidden = false;
    lyricBarEl.textContent = "";

    var wrap = document.createElement("span");
    wrap.className = "lyric-line";
    for (var i = 0; i < lyric.words.length; i++) {
      var span = document.createElement("span");
      var cls = "lyric-word";
      var isMine = i >= lyric.partWordStart && i <= lyric.partWordEnd;
      if (isMine) cls += " is-mine";
      if (i === lyric.activeWordIdx) cls += " is-active";
      span.className = cls;
      span.textContent = lyric.words[i];
      wrap.appendChild(span);
      if (i < lyric.words.length - 1) {
        wrap.appendChild(document.createTextNode(" "));
      }
    }
    lyricBarEl.appendChild(wrap);
  }

  // ---------------------------------------------------------------------------
  // 60fps Animation Loop
  // ---------------------------------------------------------------------------
  function getActivityArray(songId, posMs) {
    if (SCORE && typeof SCORE.getActivityAt === "function") {
      return SCORE.getActivityAt(songId, posMs);
    }
    // Gentle deterministic fallback if score.js is absent
    var t = posMs / 1000;
    var out = [];
    for (var i = 0; i < 8; i++) {
      out.push(0.25 + 0.35 * Math.max(0, Math.sin(t * 0.9 - i * 0.7)));
    }
    return out;
  }

  function stepFrame(nowRaf) {
    state.rafId = null;
    if (document.hidden) return;

    var dt = state.lastFrameMs ? Math.min(0.1, Math.max(0.001, (nowRaf - state.lastFrameMs) / 1000)) : 0.016;
    state.lastFrameMs = nowRaf;

    var pos = CLOCK
      ? CLOCK.getSongPos()
      : { songId: "original", posMs: Date.now() % 96000, bar: 0, beatInBar: 0, beatFrac: 0 };
    var isAuld = pos.songId === "auld";
    var targetAct = getActivityArray(pos.songId, pos.posMs);

    // Smooth tungsten filament envelope for every player
    var atkRate = reducedMotion ? 4.5 : 14.0;
    var relRate = reducedMotion ? 3.2 : 6.2;
    for (var i = 0; i < 8; i++) {
      var tgt = targetAct[i] || 0;
      var rate = tgt > state.smoothed[i] ? atkRate : relRate;
      var alpha = 1 - Math.exp(-dt * rate);
      state.smoothed[i] += (tgt - state.smoothed[i]) * alpha;
    }

    if (state.view === "picker") {
      if (nyNoticeEl) nyNoticeEl.hidden = !isAuld;
      for (var j = 0; j < bandButtons.length; j++) {
        var lit = state.smoothed[j];
        if (Math.abs(lit - state.lastLitWritten[j]) > 0.004) {
          bandButtons[j].style.setProperty("--lit", lit.toFixed(3));
          state.lastLitWritten[j] = lit;
        }
      }
    } else if (state.view === "stage" && state.partId !== null) {
      var player = PLAYERS[state.partId];
      var eng = getEngine();
      var liveEnergy = state.smoothed[state.partId];
      if (eng && typeof eng.getEnergy === "function" && state.audioStarted && !state.muted) {
        try {
          var measured = eng.getEnergy(state.partId);
          if (typeof measured === "number" && Number.isFinite(measured)) {
            liveEnergy = Math.max(liveEnergy, measured);
          }
        } catch (_) { /* ignore */ }
      }
      if (state.muted) {
        liveEnergy *= 0.72;
      }

      var lyric = isAuld && SCORE && typeof SCORE.getLyricAt === "function"
        ? SCORE.getLyricAt(pos.songId, pos.posMs, state.partId)
        : null;
      renderLyricBar(lyric, isAuld);

      if (STAGE && stageCtx) {
        var dockEl = stageViewEl ? stageViewEl.querySelector(".stage-dock") : null;
        STAGE.drawStage(stageCtx, state.stageW, state.stageH, state.stageDpr, player, {
          energy: liveEnergy,
          timeSec: nowRaf / 1000,
          reducedMotion: reducedMotion,
          lyric: lyric,
          beatFrac: pos.beatFrac,
          bar: pos.bar,
          isAuld: isAuld,
          syncOpen: state.syncOpen || state.moreOpen,
          joinVisible: !state.audioStarted,
          dockHeight: dockEl ? dockEl.offsetHeight : 0
        });
      }

      if (state.syncOpen && beatDots.length === 4) {
        var activeDot = pos.beatInBar % 4;
        if (activeDot !== state.lastBeatDot) {
          state.lastBeatDot = activeDot;
          for (var d = 0; d < 4; d++) {
            beatDots[d].classList.toggle("is-on", d === activeDot);
          }
        }
      }
    }

    state.rafId = window.requestAnimationFrame(stepFrame);
  }

  function ensureLoop() {
    if (document.hidden || state.rafId !== null) return;
    state.lastFrameMs = 0;
    state.rafId = window.requestAnimationFrame(stepFrame);
  }

  function stopLoop() {
    if (state.rafId !== null) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  // ---------------------------------------------------------------------------
  // URL Parameter Parsing
  // ---------------------------------------------------------------------------
  function resolvePartParam(raw) {
    if (raw === null || raw === undefined || raw === "") return null;
    var trimmed = String(raw).trim();
    var num = Number(trimmed);
    if (Number.isInteger(num) && num >= 1 && num <= PLAYERS.length) {
      return num - 1;
    }
    var lower = trimmed.toLowerCase();
    for (var i = 0; i < PLAYERS.length; i++) {
      if (
        PLAYERS[i].key.toLowerCase() === lower ||
        PLAYERS[i].name.toLowerCase() === lower ||
        PLAYERS[i].shortName.toLowerCase() === lower
      ) {
        return i;
      }
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  // Events & Keyboard Shortcuts
  // ---------------------------------------------------------------------------
  function bindEvents() {
    if (btnPickerQr) btnPickerQr.addEventListener("click", function () { openQrModal(btnPickerQr); });
    if (btnQr) btnQr.addEventListener("click", function () { openQrModal(btnQr); });
    if (btnCloseQr) btnCloseQr.addEventListener("click", closeQrModal);
    if (btnCopyLink) btnCopyLink.addEventListener("click", copyShareLink);

    if (qrModalEl) {
      qrModalEl.addEventListener("click", function (e) {
        if (e.target === qrModalEl) closeQrModal();
      });
    }

    if (btnJoin) btnJoin.addEventListener("click", joinFromOverlay);
    if (btnMore) btnMore.addEventListener("click", toggleMoreTray);
    if (btnMute) btnMute.addEventListener("click", toggleMute);
    if (btnPractice) btnPractice.addEventListener("click", togglePractice);
    if (btnSync) btnSync.addEventListener("click", toggleSyncTray);
    if (btnSwitch) btnSwitch.addEventListener("click", exitStage);

    if (nudgeEarlierBtn) nudgeEarlierBtn.addEventListener("click", function () { applyNudge(-10); });
    if (nudgeLaterBtn) nudgeLaterBtn.addEventListener("click", function () { applyNudge(10); });
    if (nudgeResetBtn) nudgeResetBtn.addEventListener("click", resetNudge);

    // Tapping the stage canvas wakes the quiet HUD (or joins in if silent on URL entry)
    if (stageViewEl) {
      stageViewEl.addEventListener("pointermove", scheduleQuietHud, { passive: true });
      stageViewEl.addEventListener("pointerdown", function (e) {
        if (!state.audioStarted && e.target === stageCanvas) return; // the click below does it: with a finger, sound can only start when the finger comes up
        if (e.target === stageCanvas && (state.moreOpen || state.syncOpen)) {
          state.moreOpen = false;
          state.syncOpen = false;
          updateControlButtons();
        }
        scheduleQuietHud();
      });
      stageViewEl.addEventListener("click", function (e) {
        requestWakeLock();
        if (!state.audioStarted && e.target === stageCanvas) joinFromOverlay();
      });
      stageViewEl.addEventListener("focusin", scheduleQuietHud);
    }

    // Resize handler: keep crisp integer Noun scales on picker & crisp DPR canvas on stage
    window.addEventListener("resize", function () {
      if (state.view === "stage") {
        resizeStageCanvas();
      } else if (computePickerScale() !== state.pickerScale) {
        renderPickerNouns();
      }
    });

    // Tab visibility lifecycle
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        state.hiddenAt = Date.now();
        stopLoop();
        releaseWakeLock();
        engineSuspendHidden();
      } else {
        engineResumeVisible();
        if (state.view === "stage") {
          resizeStageCanvas();
          requestWakeLock();
          // Some phones won't start the sound again without a touch. Then ask for one.
          setTimeout(checkSound, 800);
        }
        if (state.hiddenAt && Date.now() - state.hiddenAt > 60000 && CLOCK) {
          CLOCK.syncClock();
        }
        ensureLoop();
      }
    });

    // Full keyboard controls for picker & stage
    document.addEventListener("keydown", function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var key = e.key;

      if (state.qrOpen) {
        if (key === "Escape") {
          e.preventDefault();
          closeQrModal();
        } else if (key === "Tab") {
          var focusables = [btnCopyLink, btnCloseQr].filter(function (el) { return el && !el.disabled; });
          if (focusables.length > 0) {
            e.preventDefault();
            var curIdx = focusables.indexOf(document.activeElement);
            var nextIdx = e.shiftKey
              ? (curIdx <= 0 ? focusables.length - 1 : curIdx - 1)
              : (curIdx + 1) % focusables.length;
            focusables[nextIdx].focus();
          }
        }
        return;
      }

      // Direct number keys 1..8 pick or switch players
      if (key >= "1" && key <= "8") {
        e.preventDefault();
        enterStage(Number(key) - 1, { fromGesture: true });
        return;
      }

      if (state.view === "picker") {
        var idx = bandButtons.indexOf(document.activeElement);
        if (idx >= 0) {
          if (key === "ArrowDown" || key === "ArrowRight") {
            e.preventDefault();
            bandButtons[(idx + 1) % bandButtons.length].focus();
          } else if (key === "ArrowUp" || key === "ArrowLeft") {
            e.preventDefault();
            bandButtons[(idx - 1 + bandButtons.length) % bandButtons.length].focus();
          }
        }
        return;
      }

      // Stage view shortcuts
      scheduleQuietHud();
      if (key === " " || key === "m" || key === "M") {
        // Don't hijack Space when a specific non-mute button is focused
        if (key === " " && document.activeElement && document.activeElement.tagName === "BUTTON" && document.activeElement !== btnMute) {
          return;
        }
        e.preventDefault();
        toggleMute();
      } else if (key === "p" || key === "P") {
        e.preventDefault();
        togglePractice();
      } else if (key === "[") {
        e.preventDefault();
        applyNudge(-10);
      } else if (key === "]") {
        e.preventDefault();
        applyNudge(10);
      } else if (key === "0") {
        e.preventDefault();
        resetNudge();
      } else if (key === "l" || key === "L") {
        e.preventDefault();
        toggleSyncTray();
      } else if (key === "q" || key === "Q") {
        e.preventDefault();
        openQrModal(btnMore || btnQr);
      } else if (key === "Escape") {
        e.preventDefault();
        if (state.syncOpen) {
          toggleSyncTray();
        } else if (state.moreOpen) {
          toggleMoreTray();
        } else {
          exitStage();
        }
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------------------
  function init() {
    buildPicker();
    bindEvents();

    if (CLOCK) {
      CLOCK.onChange(function () {
        updateClockReadout();
        engineNotifyTiming();
      });
      updateClockReadout();
      // Start non-blocking server Date-header clock sync immediately. On bad wifi the first one can fail, so keep an eye on it.
      var tries = 0;
      (function keepTime() {
        var asked = CLOCK.getStatus().synced ? Promise.resolve() : CLOCK.syncClock();
        asked.then(function () {
          tries += 1;
          setTimeout(keepTime, !CLOCK.getStatus().synced && tries < 12 ? 5000 : 30000);
        });
      })();
    }

    var params = new URLSearchParams(window.location.search);
    if (params.get("practice") === "1") {
      state.practice = true;
    }

    var initialPart = resolvePartParam(
      params.get("part") || params.get("p") || params.get("player")
    );
    if (initialPart !== null) {
      enterStage(initialPart, {
        fromGesture: false,
        tryAutoplay: params.get("autoplay") === "1"
      });
    } else {
      ensureLoop();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
