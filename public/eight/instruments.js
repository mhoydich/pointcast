// Stage renderer for "It takes eight".
// Whole, crisp, integer-scaled real Office Nouns paired with antique copperplate
// ink-and-wash instrument catalog plates (cut out cleanly onto each player's plain
// matte printed color), lit by warm tungsten stage light when each part plays.
// Zero external dependencies. CC0.
(function (root) {
  "use strict";

  var PLAYERS = root.EIGHT_PLAYERS || [];
  var PLATE_FILES = [
    "plates/01-bass.webp",
    "plates/02-drums.webp",
    "plates/03-piano-left.webp",
    "plates/04-piano-right.webp",
    "plates/05-strings.webp",
    "plates/06-horn.webp",
    "plates/07-bells.webp",
    "plates/08-voices.webp"
  ];

  // Visual height weights so each instrument feels naturally proportioned to its Noun
  var PLATE_HEIGHT_BIAS = [1.06, 0.96, 0.92, 0.94, 1.04, 0.88, 0.98, 1.02];

  // ---------------------------------------------------------------------------
  // Pre-baked 32x32 whole Office Nouns (transparent background, never cropped)
  // ---------------------------------------------------------------------------
  var nounCanvases = [];
  var paperTile = null;
  var plateImages = [];
  var platesPromise = null;

  function buildNounCanvas(nounDay) {
    if (typeof document === "undefined" || !root.OfficeNoun) return null;
    var noun = root.OfficeNoun.forDay(nounDay);
    if (!noun || !noun.grid) return null;
    var c = document.createElement("canvas");
    c.width = 32;
    c.height = 32;
    var g = c.getContext("2d");
    g.clearRect(0, 0, 32, 32);
    for (var y = 0; y < 32; y++) {
      var row = noun.grid[y];
      if (!row) continue;
      for (var x = 0; x < 32; x++) {
        var col = row[x];
        if (col) {
          g.fillStyle = col;
          g.fillRect(x, y, 1, 1);
        }
      }
    }
    return c;
  }

  function getNounCanvas(partId) {
    if (partId < 0 || partId >= PLAYERS.length) return null;
    if (!nounCanvases[partId]) {
      nounCanvases[partId] = buildNounCanvas(PLAYERS[partId].nounDay);
    }
    return nounCanvases[partId];
  }

  // Integer-scaled, nearest-neighbor Noun draw (never fractional, never smoothed)
  function drawNounCrisp(ctx, partId, x, y, targetSize) {
    var src = getNounCanvas(partId);
    if (!src) return 0;
    var scale = Math.max(1, Math.floor(targetSize / 32));
    var size = scale * 32;
    var dx = Math.round(x);
    var dy = Math.round(y);
    var prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(src, 0, 0, 32, 32, dx, dy, size, size);
    ctx.imageSmoothingEnabled = prevSmooth;
    return size;
  }

  // ---------------------------------------------------------------------------
  // Engraved catalog plate loader (preloaded cleanly, with Promise for renders)
  // ---------------------------------------------------------------------------
  function initPlates() {
    if (platesPromise || typeof Image === "undefined") return platesPromise;
    var loaders = [];
    for (var i = 0; i < PLATE_FILES.length; i++) {
      (function (idx) {
        var img = new Image();
        img.decoding = "async";
        var rec = { img: img, ready: false, failed: false, width: 0, height: 0 };
        plateImages[idx] = rec;
        loaders.push(new Promise(function (resolve) {
          img.onload = function () {
            rec.ready = true;
            rec.width = img.naturalWidth || img.width || 512;
            rec.height = img.naturalHeight || img.height || 512;
            resolve(rec);
          };
          img.onerror = function () {
            rec.failed = true;
            resolve(rec);
          };
          img.src = PLATE_FILES[idx];
        }));
      })(i);
    }
    platesPromise = Promise.all(loaders);
    return platesPromise;
  }

  function getPlate(partId) {
    initPlates();
    return plateImages[partId] || null;
  }

  function whenPlatesReady() {
    return initPlates() || Promise.resolve([]);
  }

  // Kick off eager preload on script load so plates are warm before first tap
  if (typeof window !== "undefined") {
    initPlates();
  }

  // ---------------------------------------------------------------------------
  // Pre-baked 256x256 warm cotton-paper grain tile
  // ---------------------------------------------------------------------------
  function getPaperTile() {
    if (paperTile || typeof document === "undefined") return paperTile;
    var size = 256;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var g = c.getContext("2d");
    var img = g.createImageData(size, size);
    var d = img.data;
    var s = 26122026;
    for (var i = 0; i < d.length; i += 4) {
      s = (s * 1664525 + 1013904223) >>> 0;
      var n1 = (s >>> 24) & 255;
      s = (s * 1664525 + 1013904223) >>> 0;
      var n2 = (s >>> 24) & 255;
      var v = (n1 + n2) >> 1;
      d[i] = Math.min(255, v + 8);
      d[i + 1] = Math.min(255, v + 2);
      d[i + 2] = Math.max(0, v - 10);
      d[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    // Subtle laid-paper horizontal fiber whispers
    g.fillStyle = "rgba(255, 250, 238, 0.14)";
    for (var y = 3; y < size; y += 8) {
      g.fillRect(0, y, size, 1);
    }
    paperTile = c;
    return paperTile;
  }

  var paperPatterns = new WeakMap();
  function getPaperPattern(ctx) {
    var tile = getPaperTile();
    if (!tile) return null;
    var pat = paperPatterns.get(ctx);
    if (!pat) {
      pat = ctx.createPattern(tile, "repeat");
      paperPatterns.set(ctx, pat);
    }
    return pat;
  }

  // ---------------------------------------------------------------------------
  // Color helpers
  // ---------------------------------------------------------------------------
  function hexToRgb(hex) {
    var h = String(hex || "#213b31").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function lerpColor(hexA, hexB, t) {
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    var k = Math.max(0, Math.min(1, t));
    var r = Math.round(a.r + (b.r - a.r) * k);
    var g = Math.round(a.g + (b.g - a.g) * k);
    var bl = Math.round(a.b + (b.b - a.b) * k);
    return "rgb(" + r + "," + g + "," + bl + ")";
  }

  function rgba(hex, alpha) {
    var c = hexToRgb(hex);
    return "rgba(" + c.r + "," + c.g + "," + c.b + "," + Math.max(0, Math.min(1, alpha)).toFixed(3) + ")";
  }

  // ---------------------------------------------------------------------------
  // Draw cut-out engraved catalog plate cleanly with live warm stage light
  // ---------------------------------------------------------------------------
  function drawPlate(ctx, partId, cx, baseY, maxW, maxH, player, energy, timeSec, reducedMotion) {
    var rec = getPlate(partId);
    if (!rec || !rec.ready || !rec.width || !rec.height) return;

    var bias = PLATE_HEIGHT_BIAS[partId] || 1.0;
    var aspect = rec.width / rec.height;
    var targetH = maxH * bias;
    var targetW = targetH * aspect;
    if (targetW > maxW) {
      targetW = maxW;
      targetH = targetW / aspect;
    }
    if (targetH > maxH) {
      targetH = maxH;
      targetW = targetH * aspect;
    }

    // Subtle organic lamp-lit breath on play (zero cartoon wobble; still under reduced motion)
    var breathScale = reducedMotion ? 1.0 : (1.0 + energy * 0.016);
    var drawW = targetW * breathScale;
    var drawH = targetH * breathScale;
    var dx = Math.round(cx - drawW * 0.5);
    var dy = Math.round(baseY - drawH);

    // Soft grounded shadow right under the base of the instrument
    var shadowRx = Math.max(24, drawW * 0.36);
    var shadowRy = Math.max(5, drawH * 0.038);
    var sh = ctx.createRadialGradient(cx, baseY + 2, 1, cx, baseY + 2, shadowRx);
    sh.addColorStop(0, "rgba(12, 8, 5, " + (0.34 - energy * 0.08).toFixed(3) + ")");
    sh.addColorStop(1, "rgba(12, 8, 5, 0)");
    ctx.save();
    ctx.translate(cx, baseY + 2);
    ctx.scale(1, shadowRy / shadowRx);
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 0, shadowRx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Warm tungsten backlight halo behind the engraved plate as it plays
    if (energy > 0.04) {
      var glowR = Math.max(drawW, drawH) * 0.68;
      var glowCy = baseY - drawH * 0.52;
      var glow = ctx.createRadialGradient(cx, glowCy, glowR * 0.08, cx, glowCy, glowR);
      glow.addColorStop(0, rgba(player.glow, 0.05 + energy * 0.24));
      glow.addColorStop(0.55, rgba(player.glow, energy * 0.09));
      glow.addColorStop(1, rgba(player.glow, 0));
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, glowCy, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw the cut-out engraved ink-and-wash plate crisp and full-tone
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    // Subtle lamp-dimming when resting -> full luminous warmth when playing
    if (energy < 0.99) {
      ctx.globalAlpha = 0.86 + energy * 0.14;
    }
    ctx.drawImage(rec.img, dx, dy, Math.round(drawW), Math.round(drawH));
    ctx.restore();

    // Delicate warm light sheen catching the top edge of wood/brass when strongly lit
    if (energy > 0.25 && !reducedMotion) {
      var pulse = 0.85 + 0.15 * Math.sin(timeSec * 3.1 + partId);
      var sheenR = Math.max(drawW, drawH) * 0.48;
      var sheen = ctx.createRadialGradient(cx, dy + drawH * 0.28, 2, cx, dy + drawH * 0.36, sheenR);
      sheen.addColorStop(0, rgba(player.glow, (energy - 0.25) * 0.16 * pulse));
      sheen.addColorStop(1, rgba(player.glow, 0));
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = sheen;
      ctx.beginPath();
      ctx.arc(cx, dy + drawH * 0.36, sheenR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // ---------------------------------------------------------------------------
  // Main full-screen stage draw (60fps)
  // Portrait phones stack Noun + engraved plate vertically so BOTH are ~1.5x
  // larger and unmistakable across a table; landscape/laptop pairs side-by-side.
  // ---------------------------------------------------------------------------
  function drawStage(ctx, width, height, dpr, player, state) {
    if (!ctx || !player || width <= 0 || height <= 0) return;

    var energy = state && typeof state.energy === "number" ? Math.max(0, Math.min(1, state.energy)) : 0;
    var timeSec = state && typeof state.timeSec === "number" ? state.timeSec : 0;
    var reducedMotion = Boolean(state && state.reducedMotion);
    var isAuld = Boolean(state && state.isAuld);
    var syncOpen = Boolean(state && state.syncOpen);
    var joinVisible = Boolean(state && state.joinVisible);
    var dockHeight = state && typeof state.dockHeight === "number" ? state.dockHeight : 0;
    var compactPanel = Boolean(state && state.compactPanel);

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Matte printed stage wash (blends calmly from bgRest -> bg -> bgLit)
    var baseColor = energy < 0.5
      ? lerpColor(player.bgRest, player.bg, 0.36 + energy * 1.28)
      : lerpColor(player.bg, player.bgLit, (energy - 0.5) * 2);
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, width, height);

    // 2. Warm overhead tungsten stage spotlight pool (brightens clearly when playing!)
    var topY = height * 0.10;
    var spotRadius = Math.max(width, height) * 0.86;
    var spot = ctx.createRadialGradient(width * 0.5, topY, 0, width * 0.5, height * 0.40, spotRadius);
    spot.addColorStop(0, rgba(player.glow, 0.06 + energy * 0.34));
    spot.addColorStop(0.45, rgba(player.glow, 0.02 + energy * 0.14));
    spot.addColorStop(1, rgba(player.glow, 0));
    ctx.fillStyle = spot;
    ctx.fillRect(0, 0, width, height);

    // Soft outer room vignette so the player feels lit inside a quiet evening room
    var vig = ctx.createRadialGradient(
      width * 0.5,
      height * 0.46,
      Math.min(width, height) * 0.22,
      width * 0.5,
      height * 0.5,
      Math.max(width, height) * 0.78
    );
    vig.addColorStop(0, "rgba(14, 9, 6, 0)");
    vig.addColorStop(1, "rgba(14, 9, 6, " + (0.38 - energy * 0.20).toFixed(3) + ")");
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);

    // 3. Matte cotton-paper grain overlay (~3.8% opacity)
    var pat = getPaperPattern(ctx);
    if (pat) {
      ctx.save();
      ctx.globalAlpha = player.lightText === false ? 0.045 : 0.038;
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    // 4. Compute generous, non-overlapping stage layout for Noun + Engraved Plate
    var isShort = height < 460;
    var isPortrait = height > width * 1.15;

    var topSafe = compactPanel
      ? Math.max(42, height * 0.10)
      : (isAuld
        ? (isShort ? Math.max(76, height * 0.21) : Math.max(132, height * 0.17))
        : (isShort ? Math.max(42, height * 0.11) : Math.max(58, height * 0.08)));

    var botSafe = compactPanel
      ? Math.max(66, height * 0.15)
      : (isShort
        ? (joinVisible ? 120 : (syncOpen ? 160 : 68))
        : (syncOpen ? Math.max(176, height * 0.24) : (joinVisible ? Math.max(160, height * 0.20) : Math.max(84, height * 0.11))));

    if (!compactPanel && dockHeight > 0) {
      botSafe = Math.max(botSafe, dockHeight + 14);
    }

    var sidePad = Math.max(18, Math.round(width * 0.06));
    var availW = Math.max(180, width - sidePad * 2);
    var availH = Math.max(120, height - topSafe - botSafe);

    // Portrait phones stack Noun above Engraved Plate so BOTH are ~1.5x larger!
    // Landscape phones, tablets, and desktops place them side-by-side on one recital floor.
    var stackVertical = isPortrait && !(width >= 290 && availH < 300);

    var nounScale, nounSize, nounX, nounY, plateCx, plateBaseY, plateMaxW, plateMaxH, stageLineY;

    if (stackVertical) {
      // Generous portrait layout: big whole pixel Noun on top, big catalog plate below
      var gap = Math.max(18, Math.round(availH * 0.044));
      var nounBudgetH = availH * 0.39;
      var nounBudgetW = Math.min(availW * 0.72, 288);
      nounScale = Math.max(2, Math.min(9, Math.floor(Math.min(nounBudgetW, nounBudgetH) / 32)));
      nounSize = nounScale * 32;

      plateMaxH = Math.max(110, availH - nounSize - gap);
      plateMaxW = Math.min(availW * 0.90, plateMaxH * 1.18);

      // Measure actual rendered plate height so wide plates (Horn, Pianos) stay balanced
      var rec = getPlate(player.id);
      var actualPlateH = plateMaxH;
      if (rec && rec.ready && rec.width && rec.height) {
        var pAspect = rec.width / rec.height;
        var pH = plateMaxH * (PLATE_HEIGHT_BIAS[player.id] || 1.0);
        var pW = pH * pAspect;
        if (pW > plateMaxW) { pW = plateMaxW; pH = pW / pAspect; }
        if (pH > plateMaxH) { pH = plateMaxH; }
        actualPlateH = pH;
      }

      var totalStackH = nounSize + gap + actualPlateH;
      var topYPos = Math.round(topSafe + (availH - totalStackH) * 0.48);

      nounX = Math.round((width - nounSize) * 0.5);
      nounY = topYPos;
      plateCx = Math.round(width * 0.5);
      plateBaseY = Math.round(nounY + nounSize + gap + actualPlateH);
      stageLineY = plateBaseY + 2;
    } else {
      // Side-by-side portrait: crisp large Noun on left, large engraved catalog plate on right
      var maxNounW = Math.min(availW * 0.44, 288);
      var maxNounH = Math.min(availH * (isShort ? 0.74 : 0.66), 288);
      nounScale = Math.max(2, Math.min(9, Math.floor(Math.min(maxNounW, maxNounH) / 32)));
      nounSize = nounScale * 32;

      plateMaxH = Math.min(availH * (isShort ? 0.86 : 0.82), Math.max(nounSize * 1.38, 220));
      plateMaxW = Math.min(availW * 0.50, plateMaxH * 1.15);

      var sideGap = Math.max(20, Math.round(nounSize * 0.16));
      var groupW = nounSize + sideGap + plateMaxW;
      var startX = Math.round((width - groupW) * 0.5);

      var centerY = topSafe + availH * 0.52;
      var baselineY = Math.round(centerY + Math.max(nounSize, plateMaxH) * 0.42);
      var maxBase = Math.round(height - botSafe - 8);
      if (baselineY > maxBase) baselineY = maxBase;

      nounX = startX;
      nounY = baselineY - nounSize;
      plateCx = Math.round(nounX + nounSize + sideGap + plateMaxW * 0.5);
      plateBaseY = baselineY;
      stageLineY = baselineY + 2;
    }

    // 5. Whisper-thin recital floor line
    ctx.beginPath();
    ctx.moveTo(Math.max(20, width * 0.08), stageLineY);
    ctx.lineTo(Math.min(width - 20, width * 0.92), stageLineY);
    ctx.strokeStyle = player.lightText === false
      ? "rgba(31, 23, 17, 0.15)"
      : "rgba(246, 236, 220, 0.13)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // 6. Warm filament halo behind the Noun (never over the Noun!)
    var nounCx = nounX + nounSize * 0.5;
    var nounCy = nounY + nounSize * 0.52;
    var haloR = nounSize * 0.95;
    var halo = ctx.createRadialGradient(nounCx, nounCy, nounSize * 0.12, nounCx, nounCy, haloR);
    halo.addColorStop(0, rgba(player.glow, 0.04 + energy * 0.24));
    halo.addColorStop(1, rgba(player.glow, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(nounCx, nounCy, haloR, 0, Math.PI * 2);
    ctx.fill();

    // 7. Ground shadow directly beneath the Noun
    var nShRx = nounSize * 0.36;
    var nShRy = Math.max(4, nounSize * 0.052);
    var nShY = nounY + nounSize + 2;
    var nSh = ctx.createRadialGradient(nounCx, nShY, 1, nounCx, nShY, nShRx);
    nSh.addColorStop(0, "rgba(12, 8, 5, " + (0.30 - energy * 0.07).toFixed(3) + ")");
    nSh.addColorStop(1, "rgba(12, 8, 5, 0)");
    ctx.save();
    ctx.translate(nounCx, nShY);
    ctx.scale(1, nShRy / nShRx);
    ctx.fillStyle = nSh;
    ctx.beginPath();
    ctx.arc(0, 0, nShRx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 8. Draw whole crisp integer-scaled Office Noun (never cropped, never covered)
    var liftY = reducedMotion ? 0 : Math.round(-energy * 3);
    drawNounCrisp(ctx, player.id, nounX, nounY + liftY, nounSize);

    // 9. Draw engraved copperplate ink-and-wash instrument plate cleanly beside/below
    drawPlate(ctx, player.id, plateCx, plateBaseY, plateMaxW, plateMaxH, player, energy, timeSec, reducedMotion);

    ctx.restore();
  }

  function drawMiniStrip(canvas, player, energy, reducedMotion) {
    if (!canvas || !player) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var w = canvas.width;
    var h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    var scale = Math.max(1, Math.floor(Math.min(w, h) / 32));
    var size = scale * 32;
    var x = Math.round((w - size) * 0.5);
    var y = Math.round((h - size) * 0.5) + (reducedMotion ? 0 : Math.round(-(energy || 0) * 1.5));
    drawNounCrisp(ctx, player.id, x, y, size);
  }

  var api = {
    getNounCanvas: getNounCanvas,
    drawNounCrisp: drawNounCrisp,
    drawStage: drawStage,
    drawMiniStrip: drawMiniStrip,
    getPaperTile: getPaperTile,
    getPlate: getPlate,
    whenPlatesReady: whenPlatesReady,
    PLATE_FILES: PLATE_FILES
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.EIGHT_STAGE = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
