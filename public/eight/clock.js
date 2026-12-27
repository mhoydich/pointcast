// High-precision wall-clock sync for "It takes eight".
// No pairing, no rooms, no WebSockets. Every phone reads the same clock,
// corrects gross clock drift via server Date-header edge bracketing, and
// lets the listener nudge by 10 ms at a time to line up within < 15 ms.
// Zero cookies, zero tracking. CC0.
(function (root) {
  "use strict";

  var CYCLE_MS = 96000;
  var BEAT_MS = 750; // 80 BPM -> 128 beats = 32 bars = 96.000 s exact

  var params = typeof location !== "undefined" ? new URLSearchParams(location.search) : new URLSearchParams();
  var forceAuld = params.get("auld") === "1" || params.get("newyear") === "1" || params.get("ny") === "1";
  var fixedMsParam = params.get("ms");
  var fixedMs = fixedMsParam !== null && fixedMsParam !== "" && Number.isFinite(Number(fixedMsParam))
    ? Number(fixedMsParam) : null;
  // ?skew=120000 simulates a phone whose local clock is 2 minutes wrong before server sync corrects it.
  var skewParam = params.get("skew");
  var simulatedSkewMs = skewParam !== null && skewParam !== "" && Number.isFinite(Number(skewParam))
    ? Number(skewParam) : 0;
  var disableSync = params.get("nosync") === "1";

  // Anchor monotonic performance.now() to wall-clock Date.now() for sub-ms smoothness
  var perfNow = (typeof performance !== "undefined" && typeof performance.now === "function")
    ? function () { return performance.now(); }
    : function () { return Date.now(); };

  var epochAnchor = Date.now() + simulatedSkewMs - perfNow();
  var serverCorrectionMs = 0;
  var nudgeMs = 0;
  var syncState = {
    status: "phone clock",
    synced: false,
    offsetMs: 0,
    uncertaintyMs: null,
    probes: 0,
    simulatedSkewMs: simulatedSkewMs
  };
  var listeners = [];

  // Raw (possibly skewed) phone clock in ms
  function rawPhoneNow() {
    var t = epochAnchor + perfNow();
    // Re-anchor only if the device slept / jumped by > 800 ms
    var wall = Date.now() + simulatedSkewMs;
    if (Math.abs(wall - t) > 800) {
      epochAnchor = wall - perfNow();
      // If the phone just set its own clock right, by about as much as we were correcting it, it doesn't need us now.
      if (Math.abs(serverCorrectionMs) > 800 && Math.abs(wall - t - serverCorrectionMs) < 1500) serverCorrectionMs = 0;
      // Either way, measure again.
      if (syncState.synced) {
        syncState.synced = false;
        setTimeout(function () { notify(); syncClock(); }, 0);
      }
      return wall;
    }
    return t;
  }

  function now() {
    if (fixedMs !== null) return fixedMs - nudgeMs;
    return rawPhoneNow() + serverCorrectionMs - nudgeMs;
  }

  function setNudge(ms) {
    var clamped = Math.max(-500, Math.min(500, Math.round(ms / 10) * 10));
    nudgeMs = clamped;
    notify();
    return nudgeMs;
  }

  function nudge(deltaMs) {
    return setNudge(nudgeMs + deltaMs);
  }

  function getNudge() {
    return nudgeMs;
  }

  function formatCorrection(ms) {
    var abs = Math.abs(ms);
    var sign = ms >= 0 ? "+" : "-";
    if (abs >= 59500) {
      var totalSecs = Math.round(abs / 1000);
      var mins = Math.floor(totalSecs / 60);
      var secs = totalSecs % 60;
      return sign + mins + "m " + (secs < 10 ? "0" : "") + secs + "s";
    }
    if (abs >= 2000) {
      return sign + (abs / 1000).toFixed(1) + " s";
    }
    return sign + Math.round(abs) + " ms";
  }

  function notify() {
    var info = getStatus();
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](info); } catch (_) { /* ignore */ }
    }
  }

  function onChange(fn) {
    listeners.push(fn);
    return function () {
      var idx = listeners.indexOf(fn);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }

  function getStatus() {
    return {
      status: syncState.status,
      synced: syncState.synced,
      serverCorrectionMs: serverCorrectionMs,
      nudgeMs: nudgeMs,
      uncertaintyMs: syncState.uncertaintyMs,
      probes: syncState.probes,
      simulatedSkewMs: simulatedSkewMs
    };
  }

  // Two-phase Date-header edge bracketing against our own origin.
  // Phase 1: fast coarse probe to discover the server's second phase.
  // Phase 2: tight burst right across the predicted whole-second rollover so
  // the [lo, hi] interval collapses to ~15-40 ms even if the phone clock is minutes off.
  async function syncClock() {
    if (disableSync || fixedMs !== null) return getStatus();
    if (typeof location === "undefined" || location.protocol === "file:") return getStatus();
    if (typeof navigator !== "undefined" && navigator.onLine === false) return getStatus();

    var urlBase = location.pathname || "/";
    var probe = async function (tag) {
      var a = rawPhoneNow();
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 1500) : null;
      try {
        var res = await fetch(urlBase + "?clock=" + Math.round(a) + "-" + tag, {
          method: "HEAD",
          cache: "no-store",
          signal: ctrl ? ctrl.signal : undefined
        });
        var b = rawPhoneNow();
        var rtt = b - a;
        var dateStr = res.headers.get("date");
        var parsed = dateStr ? Date.parse(dateStr) : NaN;
        if (!Number.isFinite(parsed) || rtt > 900) return null;
        var age = (Number(res.headers.get("age")) || 0) * 1000;
        var s = parsed + age;
        return { a: a, b: b, mid: (a + b) / 2, rtt: rtt, s: s };
      } catch (_) {
        return null;
      } finally {
        if (timer) clearTimeout(timer);
      }
    };

    var wait = function (ms) {
      return new Promise(function (resolve) { setTimeout(resolve, Math.max(0, ms)); });
    };

    var samples = [];
    var bestEdge = null;

    var record = function (p, prev) {
      if (!p) return;
      samples.push(p);
      if (prev && p.s === prev.s + 1000) {
        var gap = p.mid - prev.mid;
        if (gap > 0 && gap < 500) {
          var est = p.s - (prev.mid + p.mid) / 2;
          var width = gap + (prev.rtt + p.rtt) / 2;
          if (!bestEdge || width < bestEdge.width) {
            bestEdge = { est: est, width: width };
          }
        }
      }
    };

    var computeBounds = function () {
      var lo = -Infinity;
      var hi = Infinity;
      for (var idx = 0; idx < samples.length; idx++) {
        var sp = samples[idx];
        lo = Math.max(lo, sp.s - sp.b);
        hi = Math.min(hi, sp.s + 1000 - sp.a);
      }
      return { lo: lo, hi: hi };
    };

    // Initial probe
    var first = await probe("c0");
    if (!first) return getStatus();
    record(first, null);

    // Phase 1: sweep ~100ms steps until we cross a server second boundary (max 11 probes -> <= 1.2s)
    var prev = first;
    var crossedAt = null;
    for (var i = 1; i <= 11; i++) {
      await wait(95);
      var p = await probe("c" + i);
      if (p) {
        record(p, prev);
        if (p.s > prev.s) {
          crossedAt = p;
          break;
        }
        prev = p;
      }
    }

    // Phase 2: now we know when the next server second ticks!
    // Wait until ~140ms before the next predicted tick, then burst every 22ms across the edge.
    var p1Bounds = computeBounds();
    var p1Width = p1Bounds.lo <= p1Bounds.hi ? (p1Bounds.hi - p1Bounds.lo) : (bestEdge ? bestEdge.width : 999);
    var p1Est = bestEdge ? bestEdge.est : (p1Bounds.lo <= p1Bounds.hi ? (p1Bounds.lo + p1Bounds.hi) / 2 : null);

    if (crossedAt && p1Est !== null && p1Width > 40) {
      var nextServerTickServerMs = crossedAt.s + 1000;
      var predictedPhoneMs = nextServerTickServerMs - p1Est;
      var sleepMs = predictedPhoneMs - rawPhoneNow() - 130;
      if (sleepMs > 20 && sleepMs < 980) {
        await wait(sleepMs);
      }
      var prevB = null;
      for (var j = 0; j < 13; j++) {
        var pb = await probe("b" + j);
        if (pb) {
          record(pb, prevB);
          if (prevB && pb.s === prevB.s + 1000) {
            // One extra confirmation probe right after the tick
            await wait(16);
            var conf = await probe("bf");
            record(conf, pb);
            break;
          }
          prevB = pb;
        }
        await wait(20);
      }
    }

    if (samples.length < 2) return getStatus();

    // Exact interval intersection: for every probe, s <= t_srv + offset < s + 1000, a <= t_srv <= b
    var bounds = computeBounds();
    var lo = bounds.lo;
    var hi = bounds.hi;

    var offset = null;
    var uncertainty = null;
    if (lo <= hi && hi - lo < 450) {
      offset = (lo + hi) / 2;
      uncertainty = Math.round((hi - lo) / 2);
    } else if (bestEdge) {
      offset = bestEdge.est;
      uncertainty = Math.round(bestEdge.width / 2);
    }

    if (offset === null || !Number.isFinite(offset)) return getStatus();

    syncState.probes = samples.length;
    syncState.uncertaintyMs = uncertainty;
    syncState.offsetMs = Math.round(offset);
    syncState.synced = true;

    // Only shift the clock if 0 ms is clearly outside the uncertainty band!
    // This prevents a noisy wide bracket from shifting a healthy NTP phone,
    // while still snapping any genuinely skewed phone (e.g. 2 minutes off) down to ~5-15 ms.
    var unc = uncertainty !== null ? uncertainty : 60;
    var zeroOutsideBracket = (lo <= hi) ? (lo > 35 || hi < -35) : (Math.abs(offset) > unc + 40);
    if (zeroOutsideBracket && (Math.abs(offset) > Math.max(75, unc + 35) || (unc <= 20 && Math.abs(offset) > 35))) {
      serverCorrectionMs = Math.round(offset);
      syncState.status = "clock shifted " + formatCorrection(serverCorrectionMs);
    } else {
      serverCorrectionMs = 0;
      syncState.status = "clock matched";
    }

    notify();
    return getStatus();
  }

  function isAuldLangSyne(ms) {
    if (forceAuld) return true;
    var t = ms !== undefined ? ms : now();
    // Small fixed ?ms= values (e.g. ?ms=52000) are relative song-position previews, not Jan 1 1970.
    if (fixedMs !== null && Math.abs(fixedMs) < 1e11) return false;
    var d = new Date(t);
    var month = d.getMonth(); // 0 = Jan, 11 = Dec
    var day = d.getDate();
    var hour = d.getHours();
    return (month === 11 && day === 31 && hour >= 12) || (month === 0 && day === 1);
  }

  function getSongPos(ms) {
    var t = ms !== undefined ? ms : now();
    var posMs = ((t % CYCLE_MS) + CYCLE_MS) % CYCLE_MS;
    var cycleIndex = Math.floor(t / CYCLE_MS);
    var exactBeat = posMs / BEAT_MS;
    var beatIndex = Math.floor(exactBeat);
    var bar = Math.floor(beatIndex / 4);
    var beatInBar = beatIndex % 4;
    var beatFrac = exactBeat - beatIndex;
    return {
      songId: isAuldLangSyne(t) ? "auld" : "original",
      nowMs: t,
      posMs: posMs,
      cycleIndex: cycleIndex,
      cycleStartMs: cycleIndex * CYCLE_MS,
      exactBeat: exactBeat,
      beatIndex: beatIndex,
      bar: bar,
      beatInBar: beatInBar,
      beatFrac: beatFrac,
      durationMs: CYCLE_MS
    };
  }

  var api = {
    now: now,
    rawPhoneNow: rawPhoneNow,
    syncClock: syncClock,
    nudge: nudge,
    setNudge: setNudge,
    getNudge: getNudge,
    getStatus: getStatus,
    onChange: onChange,
    isAuldLangSyne: isAuldLangSyne,
    getSongPos: getSongPos,
    CYCLE_MS: CYCLE_MS,
    BEAT_MS: BEAT_MS
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.EIGHT_CLOCK = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
