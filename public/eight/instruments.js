// Hand-crafted stage renderer for "It takes eight".
// Renders crisp integer-scaled whole Office Nouns, warm matte cotton-paper texture,
// overhead tungsten stage lighting, and letterpress ink + gouache instrument illustrations.
// Zero external dependencies. CC0.
(function (root) {
  "use strict";

  var nounCache = Object.create(null);
  var paperTile = null;
  var paperPattern = null;

  function mulberry32(seed) {
    return function () {
      seed = (seed + 0x6d2b79f5) >>> 0;
      var t = seed;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hexToRgb(hex) {
    var clean = String(hex || "#213b31").replace("#", "");
    if (clean.length === 3) {
      clean = clean[0] + clean[0] + clean[1] + clean[1] + clean[2] + clean[2];
    }
    var n = parseInt(clean, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function lerpColor(hexA, hexB, t) {
    var k = Math.max(0, Math.min(1, t));
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    var r = Math.round(a.r + (b.r - a.r) * k);
    var g = Math.round(a.g + (b.g - a.g) * k);
    var bl = Math.round(a.b + (b.b - a.b) * k);
    return "rgb(" + r + "," + g + "," + bl + ")";
  }

  function rgba(hex, alpha) {
    var c = hexToRgb(hex);
    return "rgba(" + c.r + "," + c.g + "," + c.b + "," + alpha.toFixed(4) + ")";
  }

  // Pre-bake a 256x256 warm cotton-paper grain tile once
  function getPaperTile() {
    if (paperTile) return paperTile;
    if (typeof document === "undefined") return null;
    var size = 256;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");
    var img = ctx.createImageData(size, size);
    var data = img.data;
    var rand = mulberry32(20260808);

    // Subtle laid-paper horizontal cotton fibers + fine warm speckles
    for (var y = 0; y < size; y++) {
      var rowTint = (y % 4 === 0 ? 4 : 0) + (rand() - 0.5) * 8;
      for (var x = 0; x < size; x++) {
        var idx = (y * size + x) * 4;
        var n = (rand() - 0.5) * 42 + rowTint;
        // Slightly warm ivory/umber bias
        var v = Math.max(0, Math.min(255, Math.round(128 + n)));
        data[idx] = Math.min(255, v + 8);
        data[idx + 1] = Math.min(255, v + 3);
        data[idx + 2] = Math.max(0, v - 6);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    // A handful of tiny organic cotton paper flecks
    ctx.fillStyle = "rgba(255, 246, 224, 0.22)";
    for (var i = 0; i < 64; i++) {
      ctx.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 1 + Math.floor(rand() * 3), 1);
    }
    ctx.fillStyle = "rgba(38, 25, 14, 0.16)";
    for (var j = 0; j < 48; j++) {
      ctx.fillRect(Math.floor(rand() * size), Math.floor(rand() * size), 1 + Math.floor(rand() * 2), 1);
    }

    paperTile = c;
    return paperTile;
  }

  function getPaperPattern(ctx) {
    if (paperPattern) return paperPattern;
    var tile = getPaperTile();
    if (!tile) return null;
    paperPattern = ctx.createPattern(tile, "repeat");
    return paperPattern;
  }

  // Decode one whole real Office Noun onto a crisp 32x32 transparent canvas
  function getNounCanvas(partId) {
    if (nounCache[partId]) return nounCache[partId];
    if (typeof document === "undefined") return null;
    var players = root.EIGHT_PLAYERS || [];
    var player = players[partId];
    if (!player || !root.OfficeNoun) return null;

    var noun = root.OfficeNoun.forDay(player.nounDay);
    var c = document.createElement("canvas");
    c.width = 32;
    c.height = 32;
    var ctx = c.getContext("2d");
    ctx.clearRect(0, 0, 32, 32);

    if (noun && noun.grid) {
      for (var y = 0; y < 32; y++) {
        var row = noun.grid[y];
        for (var x = 0; x < 32; ) {
          var color = row[x];
          var end = x + 1;
          while (color && end < 32 && row[end] === color) end++;
          if (color) {
            ctx.fillStyle = color;
            ctx.fillRect(x, y, end - x, 1);
          }
          x = end;
        }
      }
    }

    nounCache[partId] = c;
    return c;
  }

  // Draw a Noun crisp at an exact whole integer pixel scale and integer coordinates
  function drawNounCrisp(ctx, partId, x, y, scale) {
    var nounCanvas = getNounCanvas(partId);
    if (!nounCanvas) return;
    var s = Math.max(1, Math.floor(scale));
    var ix = Math.round(x);
    var iy = Math.round(y);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(nounCanvas, 0, 0, 32, 32, ix, iy, 32 * s, 32 * s);
    ctx.restore();
  }

  // Shared printmaker palette adapted to dark vs ochre stage backgrounds
  function makePalette(player, lit) {
    var darkBg = player.lightText !== false;
    return {
      ink: "#1c1511",
      inkSoft: "rgba(28, 21, 17, 0.55)",
      rim: darkBg ? rgba(player.glow, 0.38 + lit * 0.42) : "rgba(255, 248, 228, 0.55)",
      paper: "#f5eddc",
      paperShade: "#e3d6bc",
      woodLight: "#c98b4d",
      woodMid: "#94572c",
      woodDark: "#5b3119",
      walnut: "#462818",
      ebony: "#231b18",
      brassLight: "#f4d68c",
      brassMid: "#cf9e46",
      brassDark: "#855d1c",
      silver: "#dce1e4",
      glow: player.glow,
      accent: player.accent,
      darkBg: darkBg
    };
  }

  // Helper: subtle hand-inked double stroke (slight printmaker pressure variation)
  function inkStroke(ctx, width, color) {
    ctx.strokeStyle = color || "#1c1511";
    ctx.lineWidth = width;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function fillAndInk(ctx, fillStyle, lineWidth, inkColor) {
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    inkStroke(ctx, lineWidth, inkColor || "#1c1511");
  }

  // Cross-browser rounded rect helper (avoids Safari < 16 ctx.roundRect gap)
  function rrect(ctx, x, y, w, h, r) {
    var rad = Math.max(0, Math.min(r || 0, Math.abs(w) * 0.5, Math.abs(h) * 0.5));
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  // Draw soft watercolor cast shadow on the stage floor
  function drawFloorShadow(ctx, cx, y, rx, ry, lit) {
    ctx.save();
    var grad = ctx.createRadialGradient(cx, y, rx * 0.08, cx, y, rx);
    grad.addColorStop(0, "rgba(18, 12, 8, " + (0.34 - lit * 0.08).toFixed(3) + ")");
    grad.addColorStop(0.65, "rgba(18, 12, 8, " + (0.16 - lit * 0.04).toFixed(3) + ")");
    grad.addColorStop(1, "rgba(18, 12, 8, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 0: BASS — Tall varnished spruce-and-walnut upright double bass on its endpin
  // ---------------------------------------------------------------------------
  function drawBass(ctx, cx, baseY, u, player, energy, timeSec, reducedMotion) {
    var p = makePalette(player, energy);
    var lw = Math.max(1.5, u * 0.016);
    var lean = reducedMotion ? 0 : Math.sin(timeSec * 2.2) * energy * 0.016;

    ctx.save();
    ctx.translate(cx, baseY);
    ctx.rotate(lean);

    // Endpin resting on stage floor
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -u * 0.16);
    inkStroke(ctx, lw * 1.4, p.ink);
    ctx.beginPath();
    ctx.moveTo(-u * 0.02, -u * 0.01);
    ctx.lineTo(u * 0.02, -u * 0.01);
    inkStroke(ctx, lw * 1.5, p.ink);

    // Carved bass body (warm spruce-walnut gradient)
    var bodyGrad = ctx.createLinearGradient(-u * 0.34, -u * 0.9, u * 0.34, -u * 0.18);
    bodyGrad.addColorStop(0, p.woodLight);
    bodyGrad.addColorStop(0.55, p.woodMid);
    bodyGrad.addColorStop(1, p.woodDark);

    ctx.beginPath();
    ctx.moveTo(0, -u * 0.14);
    // Right lower bout -> C-bout -> upper bout -> neck heel
    ctx.bezierCurveTo(u * 0.36, -u * 0.14, u * 0.39, -u * 0.44, u * 0.21, -u * 0.52);
    ctx.bezierCurveTo(u * 0.12, -u * 0.56, u * 0.14, -u * 0.67, u * 0.24, -u * 0.72);
    ctx.bezierCurveTo(u * 0.32, -u * 0.79, u * 0.26, -u * 0.97, u * 0.05, -u * 1.00);
    // Left upper bout -> C-bout -> lower bout
    ctx.lineTo(-u * 0.05, -u * 1.00);
    ctx.bezierCurveTo(-u * 0.26, -u * 0.97, -u * 0.32, -u * 0.79, -u * 0.24, -u * 0.72);
    ctx.bezierCurveTo(-u * 0.14, -u * 0.67, -u * 0.12, -u * 0.56, -u * 0.21, -u * 0.52);
    ctx.bezierCurveTo(-u * 0.39, -u * 0.44, -u * 0.36, -u * 0.14, 0, -u * 0.14);
    ctx.closePath();
    fillAndInk(ctx, bodyGrad, lw * 1.25, p.ink);

    // Warm rim highlight along upper-left spruce edge
    ctx.beginPath();
    ctx.moveTo(-u * 0.19, -u * 0.89);
    ctx.bezierCurveTo(-u * 0.25, -u * 0.78, -u * 0.18, -u * 0.71, -u * 0.12, -u * 0.64);
    inkStroke(ctx, lw * 0.9, p.rim);

    // Subtle vertical spruce woodgrain lines
    ctx.strokeStyle = "rgba(45, 22, 10, 0.16)";
    ctx.lineWidth = Math.max(1, lw * 0.5);
    for (var gx = -2; gx <= 2; gx++) {
      if (gx === 0) continue;
      ctx.beginPath();
      ctx.moveTo(gx * u * 0.075, -u * 0.90);
      ctx.lineTo(gx * u * 0.09, -u * 0.22);
      ctx.stroke();
    }

    // Two carved f-holes
    var drawFHole = function (sign) {
      ctx.save();
      ctx.scale(sign, 1);
      ctx.beginPath();
      ctx.moveTo(u * 0.10, -u * 0.65);
      ctx.bezierCurveTo(u * 0.15, -u * 0.62, u * 0.12, -u * 0.45, u * 0.17, -u * 0.42);
      inkStroke(ctx, lw * 1.15, p.ink);
      ctx.fillStyle = p.ink;
      ctx.beginPath();
      ctx.arc(u * 0.10, -u * 0.65, lw * 1.1, 0, Math.PI * 2);
      ctx.arc(u * 0.17, -u * 0.42, lw * 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawFHole(-1);
    drawFHole(1);

    // Neck & carved scroll
    ctx.beginPath();
    ctx.rect(-u * 0.042, -u * 1.36, u * 0.084, u * 0.38);
    fillAndInk(ctx, p.woodMid, lw, p.ink);

    // Tuning pegs (brass)
    var pegYs = [-u * 1.30, -u * 1.24];
    for (var pi = 0; pi < pegYs.length; pi++) {
      var py = pegYs[pi];
      ctx.beginPath();
      ctx.moveTo(-u * 0.095, py);
      ctx.lineTo(u * 0.095, py);
      inkStroke(ctx, lw * 1.1, p.ink);
      ctx.fillStyle = p.brassLight;
      ctx.beginPath();
      ctx.arc(-u * 0.10, py, u * 0.022, 0, Math.PI * 2);
      ctx.arc(u * 0.10, py, u * 0.022, 0, Math.PI * 2);
      ctx.fill();
      inkStroke(ctx, lw * 0.7, p.ink);
    }

    // Carved scroll top
    ctx.beginPath();
    ctx.arc(0, -u * 1.40, u * 0.055, 0, Math.PI * 2);
    fillAndInk(ctx, p.woodLight, lw, p.ink);
    ctx.beginPath();
    ctx.arc(0, -u * 1.40, u * 0.024, 0.4, Math.PI * 1.75);
    inkStroke(ctx, lw * 0.8, p.ink);

    // Ebony fingerboard
    ctx.beginPath();
    ctx.moveTo(-u * 0.032, -u * 1.21);
    ctx.lineTo(u * 0.032, -u * 1.21);
    ctx.lineTo(u * 0.054, -u * 0.62);
    ctx.lineTo(-u * 0.054, -u * 0.62);
    ctx.closePath();
    fillAndInk(ctx, p.ebony, lw * 0.9, p.ink);

    // Ebony tailpiece
    ctx.beginPath();
    ctx.moveTo(-u * 0.055, -u * 0.42);
    ctx.lineTo(u * 0.055, -u * 0.42);
    ctx.lineTo(u * 0.028, -u * 0.16);
    ctx.lineTo(-u * 0.028, -u * 0.16);
    ctx.closePath();
    fillAndInk(ctx, p.ebony, lw * 0.9, p.ink);

    // Maple bridge
    ctx.beginPath();
    rrect(ctx, -u * 0.082, -u * 0.51, u * 0.164, u * 0.034, lw);
    fillAndInk(ctx, p.paper, lw * 0.9, p.ink);

    // 4 cream strings vibrating softly when plucked
    for (var si = 0; si < 4; si++) {
      var frac = (si - 1.5) / 1.5;
      var topX = frac * u * 0.022;
      var midX = frac * u * 0.044;
      var botX = frac * u * 0.032;
      var vib = reducedMotion ? 0 : Math.sin(timeSec * (28 + si * 7) + si * 1.7) * energy * u * 0.022;
      ctx.beginPath();
      ctx.moveTo(topX, -u * 1.21);
      ctx.quadraticCurveTo(midX + vib, -u * 0.84, midX, -u * 0.50);
      ctx.lineTo(botX, -u * 0.40);
      ctx.strokeStyle = si < 2 ? p.paper : p.brassLight;
      ctx.lineWidth = Math.max(1, lw * (0.55 + (3 - si) * 0.09));
      ctx.stroke();
    }

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 1: BRUSHED DRUMS — Vintage wooden-shell snare on tripod + two sweeping wire brushes
  // ---------------------------------------------------------------------------
  function drawDrums(ctx, cx, baseY, u, player, energy, timeSec, reducedMotion) {
    var p = makePalette(player, energy);
    var lw = Math.max(1.5, u * 0.016);

    ctx.save();
    ctx.translate(cx, baseY);

    // Slender tripod stand legs grounded on stage floor
    ctx.beginPath();
    ctx.moveTo(0, -u * 0.46);
    ctx.lineTo(0, -u * 0.18);
    ctx.moveTo(0, -u * 0.24);
    ctx.lineTo(-u * 0.28, 0);
    ctx.moveTo(0, -u * 0.24);
    ctx.lineTo(u * 0.28, 0);
    ctx.moveTo(0, -u * 0.22);
    ctx.lineTo(0, -u * 0.03);
    inkStroke(ctx, lw * 1.5, p.ink);

    ctx.beginPath();
    ctx.moveTo(0, -u * 0.46);
    ctx.lineTo(0, -u * 0.18);
    ctx.moveTo(0, -u * 0.24);
    ctx.lineTo(-u * 0.27, -u * 0.01);
    ctx.moveTo(0, -u * 0.24);
    ctx.lineTo(u * 0.27, -u * 0.01);
    inkStroke(ctx, lw * 0.75, p.silver);

    // Cradle arms holding the drum
    ctx.beginPath();
    ctx.moveTo(0, -u * 0.44);
    ctx.lineTo(-u * 0.22, -u * 0.54);
    ctx.moveTo(0, -u * 0.44);
    ctx.lineTo(u * 0.22, -u * 0.54);
    inkStroke(ctx, lw * 1.25, p.ink);

    // Slightly tilted vintage snare drum
    ctx.save();
    ctx.translate(0, -u * 0.62);
    ctx.rotate(-0.08);

    var rx = u * 0.38;
    var ry = u * 0.145;
    var shellH = u * 0.22;

    // Warm maple/mahogany wood drum shell
    var shellGrad = ctx.createLinearGradient(-rx, 0, rx, 0);
    shellGrad.addColorStop(0, p.woodDark);
    shellGrad.addColorStop(0.28, p.woodLight);
    shellGrad.addColorStop(0.62, p.woodMid);
    shellGrad.addColorStop(1, p.woodDark);

    ctx.beginPath();
    ctx.ellipse(0, shellH, rx, ry, 0, 0, Math.PI);
    ctx.lineTo(-rx, 0);
    ctx.ellipse(0, 0, rx, ry, 0, Math.PI, 0, true);
    ctx.closePath();
    fillAndInk(ctx, shellGrad, lw * 1.25, p.ink);

    // Bottom hoop accent
    ctx.beginPath();
    ctx.ellipse(0, shellH - u * 0.015, rx, ry, 0, 0.08, Math.PI - 0.08);
    inkStroke(ctx, lw * 1.2, p.brassLight);

    // Tension lugs & rods around the shell
    var lugAngles = [0.22, 0.55, 1.0, 1.57, 2.14, 2.59, 2.92];
    for (var li = 0; li < lugAngles.length; li++) {
      var a = lugAngles[li];
      var lx = Math.cos(a) * rx * 0.94;
      var lyTop = Math.sin(a) * ry * 0.94;
      ctx.beginPath();
      ctx.moveTo(lx, lyTop + u * 0.02);
      ctx.lineTo(lx, lyTop + shellH - u * 0.02);
      inkStroke(ctx, lw * 0.95, p.ink);
      ctx.fillStyle = p.brassLight;
      ctx.beginPath();
      rrect(ctx, lx - u * 0.018, lyTop + shellH * 0.34, u * 0.036, shellH * 0.32, lw * 0.5);
      ctx.fill();
      inkStroke(ctx, lw * 0.65, p.ink);
    }

    // Coated cream drumhead
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    fillAndInk(ctx, p.paper, lw * 1.35, p.ink);

    // Inner metal rim highlight
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.92, ry * 0.88, 0, 0, Math.PI * 2);
    inkStroke(ctx, lw * 0.7, p.paperShade);

    // Soft graphite brush-sweep track on the coated head
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.56, ry * 0.54, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(62, 50, 40, " + (0.14 + energy * 0.2).toFixed(3) + ")";
    ctx.lineWidth = u * 0.04;
    ctx.stroke();

    // Two jazz wire brushes sweeping in opposing figure-8 arcs
    var phase = reducedMotion ? 0.6 : timeSec * 3.4;
    var amp = reducedMotion ? 0.25 : 0.25 + energy * 0.75;

    var drawBrush = function (side) {
      var t = phase + (side > 0 ? Math.PI * 0.65 : 0);
      var tipX = side * u * 0.11 + Math.sin(t) * u * 0.13 * amp;
      var tipY = Math.sin(t * 2) * u * 0.048 * amp;
      var handleX = tipX + side * u * 0.28;
      var handleY = tipY - u * 0.22 - energy * u * 0.03;

      // Wire bristles fan
      ctx.strokeStyle = p.inkSoft;
      ctx.lineWidth = Math.max(0.9, lw * 0.45);
      var baseAngle = Math.atan2(tipY - handleY, tipX - handleX);
      var fanOriginX = tipX - Math.cos(baseAngle) * u * 0.11;
      var fanOriginY = tipY - Math.sin(baseAngle) * u * 0.11;
      for (var w = -3; w <= 3; w++) {
        var ang = baseAngle + w * 0.11;
        ctx.beginPath();
        ctx.moveTo(fanOriginX, fanOriginY);
        ctx.lineTo(fanOriginX + Math.cos(ang) * u * 0.14, fanOriginY + Math.sin(ang) * u * 0.14);
        ctx.stroke();
      }

      // Slim wooden/rubber brush handle
      ctx.beginPath();
      ctx.moveTo(fanOriginX, fanOriginY);
      ctx.lineTo(handleX, handleY);
      inkStroke(ctx, lw * 2.0, p.ink);
      ctx.beginPath();
      ctx.moveTo(fanOriginX, fanOriginY);
      ctx.lineTo(handleX, handleY);
      inkStroke(ctx, lw * 1.05, p.woodLight);
    };

    drawBrush(-1);
    drawBrush(1);

    ctx.restore();
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 2: PIANO LEFT — Rosewood upright lower manual with softly dipping bass keys
  // ---------------------------------------------------------------------------
  function drawPianoLeft(ctx, cx, baseY, u, player, energy, timeSec, reducedMotion) {
    var p = makePalette(player, energy);
    var lw = Math.max(1.5, u * 0.016);

    ctx.save();
    ctx.translate(cx, baseY);

    // Two slender wooden console legs down to stage floor
    ctx.fillStyle = p.walnut;
    ctx.beginPath();
    rrect(ctx, -u * 0.36, -u * 0.48, u * 0.065, u * 0.48, lw * 0.5);
    rrect(ctx, u * 0.295, -u * 0.48, u * 0.065, u * 0.48, lw * 0.5);
    fillAndInk(ctx, p.walnut, lw, p.ink);

    // Subtle brass bass pedal near floor
    ctx.beginPath();
    rrect(ctx, -u * 0.12, -u * 0.06, u * 0.06, u * 0.04, lw * 0.5);
    rrect(ctx, u * 0.06, -u * 0.06, u * 0.06, u * 0.04, lw * 0.5);
    fillAndInk(ctx, p.brassMid, lw * 0.8, p.ink);

    // Rosewood upright upper cabinet back
    var cabGrad = ctx.createLinearGradient(-u * 0.40, -u * 0.92, u * 0.40, -u * 0.44);
    cabGrad.addColorStop(0, p.woodMid);
    cabGrad.addColorStop(0.5, p.walnut);
    cabGrad.addColorStop(1, p.woodDark);
    ctx.beginPath();
    rrect(ctx, -u * 0.40, -u * 0.92, u * 0.80, u * 0.46, lw * 1.4);
    fillAndInk(ctx, cabGrad, lw * 1.25, p.ink);

    // Recessed wood panel molding on upper front
    ctx.beginPath();
    rrect(ctx, -u * 0.33, -u * 0.86, u * 0.66, u * 0.16, lw);
    inkStroke(ctx, lw * 0.8, p.rim);

    // Keybed shelf + side cheek blocks
    ctx.beginPath();
    rrect(ctx, -u * 0.43, -u * 0.64, u * 0.86, u * 0.24, lw * 1.2);
    fillAndInk(ctx, p.woodDark, lw * 1.25, p.ink);

    // 7 bass ivory keys
    var numWhite = 7;
    var kbLeft = -u * 0.36;
    var kbTop = -u * 0.63;
    var kbW = u * 0.72;
    var kbH = u * 0.20;
    var keyW = kbW / numWhite;

    // Gentle rhythmic bass chord press
    var step = Math.floor(timeSec * 1.33) % 4;
    var activeWhite = energy > 0.12
      ? (step === 0 ? [0, 4] : step === 1 ? [1, 4] : step === 2 ? [2, 5] : [0, 3])
      : [];

    for (var i = 0; i < numWhite; i++) {
      var pressed = !reducedMotion && activeWhite.indexOf(i) !== -1;
      var dip = pressed ? u * 0.022 * Math.min(1, energy * 1.2) : 0;
      var kx = kbLeft + i * keyW;
      ctx.beginPath();
      ctx.rect(kx, kbTop + dip, keyW, kbH - dip * 0.35);
      fillAndInk(ctx, pressed ? p.brassLight : p.paper, lw * 0.9, p.ink);
      // Key front lip shadow
      ctx.fillStyle = pressed ? p.woodMid : p.paperShade;
      ctx.fillRect(kx + lw * 0.4, kbTop + kbH - u * 0.028, keyW - lw * 0.8, u * 0.024);
    }

    // Ebony sharp keys (C#, D#, F#, G#, A#)
    var sharps = [0, 1, 3, 4, 5];
    for (var s = 0; s < sharps.length; s++) {
      var idx = sharps[s];
      var sx = kbLeft + (idx + 0.67) * keyW;
      var sw = keyW * 0.64;
      var sh = kbH * 0.58;
      ctx.beginPath();
      rrect(ctx, sx, kbTop, sw, sh, lw * 0.4);
      fillAndInk(ctx, p.ebony, lw * 0.8, p.ink);
      ctx.fillStyle = "rgba(255, 248, 232, 0.22)";
      ctx.fillRect(sx + sw * 0.18, kbTop + sh * 0.12, sw * 0.18, sh * 0.62);
    }

    // Warm red felt strip above keys
    ctx.fillStyle = "#8a2f2a";
    ctx.fillRect(kbLeft, kbTop - u * 0.018, kbW, u * 0.018);

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 3: PIANO RIGHT — Treble upright manual + brass-hinged wood music desk & sheet folio
  // ---------------------------------------------------------------------------
  function drawPianoRight(ctx, cx, baseY, u, player, energy, timeSec, reducedMotion) {
    var p = makePalette(player, energy);
    var lw = Math.max(1.5, u * 0.016);

    ctx.save();
    ctx.translate(cx, baseY);

    // Console legs
    ctx.beginPath();
    rrect(ctx, -u * 0.36, -u * 0.46, u * 0.065, u * 0.46, lw * 0.5);
    rrect(ctx, u * 0.295, -u * 0.46, u * 0.065, u * 0.46, lw * 0.5);
    fillAndInk(ctx, p.walnut, lw, p.ink);

    // Upper walnut cabinet
    ctx.beginPath();
    rrect(ctx, -u * 0.40, -u * 0.88, u * 0.80, u * 0.44, lw * 1.4);
    fillAndInk(ctx, p.walnut, lw * 1.25, p.ink);

    // Open cream sheet-music folio propped on the brass-hinged music desk
    ctx.save();
    ctx.translate(0, -u * 0.72);
    // Wooden music ledge
    ctx.beginPath();
    rrect(ctx, -u * 0.28, -u * 0.02, u * 0.56, u * 0.04, lw * 0.6);
    fillAndInk(ctx, p.brassMid, lw * 0.85, p.ink);

    // Left & right folio pages
    ctx.beginPath();
    ctx.moveTo(0, -u * 0.02);
    ctx.quadraticCurveTo(-u * 0.12, -u * 0.05, -u * 0.25, -u * 0.02);
    ctx.lineTo(-u * 0.23, -u * 0.34);
    ctx.quadraticCurveTo(-u * 0.11, -u * 0.37, 0, -u * 0.32);
    ctx.quadraticCurveTo(u * 0.11, -u * 0.37, u * 0.23, -u * 0.34);
    ctx.lineTo(u * 0.25, -u * 0.02);
    ctx.quadraticCurveTo(u * 0.12, -u * 0.05, 0, -u * 0.02);
    ctx.closePath();
    fillAndInk(ctx, p.paper, lw * 1.1, p.ink);

    // Center fold
    ctx.beginPath();
    ctx.moveTo(0, -u * 0.02);
    ctx.lineTo(0, -u * 0.32);
    inkStroke(ctx, lw * 0.75, p.inkSoft);

    // Tiny hand-inked staves & notes on both pages
    ctx.strokeStyle = "rgba(31, 23, 17, 0.36)";
    ctx.lineWidth = Math.max(0.8, lw * 0.45);
    for (var row = 0; row < 3; row++) {
      var sy = -u * (0.26 - row * 0.08);
      ctx.beginPath();
      ctx.moveTo(-u * 0.19, sy);
      ctx.lineTo(-u * 0.04, sy);
      ctx.moveTo(u * 0.04, sy);
      ctx.lineTo(u * 0.19, sy);
      ctx.stroke();
    }
    // Delicate ink noteheads
    ctx.fillStyle = p.ink;
    var notes = [[-0.14, -0.26], [-0.09, -0.25], [0.09, -0.18], [0.15, -0.17], [-0.12, -0.10]];
    for (var ni = 0; ni < notes.length; ni++) {
      ctx.beginPath();
      ctx.ellipse(notes[ni][0] * u, notes[ni][1] * u, u * 0.015, u * 0.011, -0.35, 0, Math.PI * 2);
      ctx.fill();
    }

    // Small brass sconce glint when playing
    if (energy > 0.15) {
      var glint = (0.35 + energy * 0.65) * (reducedMotion ? 1 : 0.85 + 0.15 * Math.sin(timeSec * 6));
      ctx.fillStyle = rgba("#fff6d6", glint);
      ctx.beginPath();
      ctx.arc(-u * 0.25, -u * 0.36, u * 0.022, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-u * 0.25, -u * 0.41);
      ctx.lineTo(-u * 0.25, -u * 0.31);
      ctx.moveTo(-u * 0.30, -u * 0.36);
      ctx.lineTo(-u * 0.20, -u * 0.36);
      inkStroke(ctx, lw * 0.75, rgba("#fff6d6", glint * 0.9));
    }
    ctx.restore();

    // Keybed
    ctx.beginPath();
    rrect(ctx, -u * 0.43, -u * 0.62, u * 0.86, u * 0.24, lw * 1.2);
    fillAndInk(ctx, p.woodDark, lw * 1.25, p.ink);

    // 7 treble ivory keys
    var numWhite = 7;
    var kbLeft = -u * 0.36;
    var kbTop = -u * 0.61;
    var kbW = u * 0.72;
    var kbH = u * 0.20;
    var keyW = kbW / numWhite;

    var melodyIdx = Math.floor(timeSec * 2.66) % 7;
    var activeTreble = energy > 0.1 ? [melodyIdx, (melodyIdx + 2) % 7] : [];

    for (var i = 0; i < numWhite; i++) {
      var pressed = !reducedMotion && activeTreble.indexOf(i) !== -1;
      var dip = pressed ? u * 0.022 * Math.min(1, energy * 1.2) : 0;
      var kx = kbLeft + i * keyW;
      ctx.beginPath();
      ctx.rect(kx, kbTop + dip, keyW, kbH - dip * 0.35);
      fillAndInk(ctx, pressed ? "#fff8e6" : p.paper, lw * 0.9, p.ink);
      ctx.fillStyle = pressed ? p.brassMid : p.paperShade;
      ctx.fillRect(kx + lw * 0.4, kbTop + kbH - u * 0.028, keyW - lw * 0.8, u * 0.024);
    }

    var sharps = [0, 1, 3, 4, 5];
    for (var s = 0; s < sharps.length; s++) {
      var idx = sharps[s];
      var sx = kbLeft + (idx + 0.67) * keyW;
      var sw = keyW * 0.64;
      var sh = kbH * 0.58;
      ctx.beginPath();
      rrect(ctx, sx, kbTop, sw, sh, lw * 0.4);
      fillAndInk(ctx, p.ebony, lw * 0.8, p.ink);
    }

    ctx.fillStyle = "#8a2f2a";
    ctx.fillRect(kbLeft, kbTop - u * 0.018, kbW, u * 0.018);

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 4: STRINGS — Warm chamber cello on endpin + smoothly gliding wood bow
  // ---------------------------------------------------------------------------
  function drawStrings(ctx, cx, baseY, u, player, energy, timeSec, reducedMotion) {
    var p = makePalette(player, energy);
    var lw = Math.max(1.5, u * 0.016);

    ctx.save();
    ctx.translate(cx, baseY);
    ctx.rotate(0.14);

    // Endpin
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -u * 0.16);
    inkStroke(ctx, lw * 1.35, p.ink);

    // Rich amber-spruce cello body
    var bodyGrad = ctx.createLinearGradient(-u * 0.28, -u * 0.85, u * 0.28, -u * 0.16);
    bodyGrad.addColorStop(0, "#d89248");
    bodyGrad.addColorStop(0.55, "#a65226");
    bodyGrad.addColorStop(1, "#692e14");

    ctx.beginPath();
    ctx.moveTo(0, -u * 0.16);
    ctx.bezierCurveTo(u * 0.30, -u * 0.16, u * 0.32, -u * 0.42, u * 0.16, -u * 0.49);
    ctx.bezierCurveTo(u * 0.09, -u * 0.53, u * 0.10, -u * 0.62, u * 0.19, -u * 0.67);
    ctx.bezierCurveTo(u * 0.26, -u * 0.73, u * 0.21, -u * 0.88, u * 0.04, -u * 0.90);
    ctx.lineTo(-u * 0.04, -u * 0.90);
    ctx.bezierCurveTo(-u * 0.21, -u * 0.88, -u * 0.26, -u * 0.73, -u * 0.19, -u * 0.67);
    ctx.bezierCurveTo(-u * 0.10, -u * 0.62, -u * 0.09, -u * 0.53, -u * 0.16, -u * 0.49);
    ctx.bezierCurveTo(-u * 0.32, -u * 0.42, -u * 0.30, -u * 0.16, 0, -u * 0.16);
    ctx.closePath();
    fillAndInk(ctx, bodyGrad, lw * 1.25, p.ink);

    // Rim highlight
    ctx.beginPath();
    ctx.moveTo(-u * 0.16, -u * 0.80);
    ctx.bezierCurveTo(-u * 0.20, -u * 0.72, -u * 0.14, -u * 0.66, -u * 0.09, -u * 0.59);
    inkStroke(ctx, lw * 0.85, p.rim);

    // F-holes
    for (var side = -1; side <= 1; side += 2) {
      ctx.beginPath();
      ctx.moveTo(side * u * 0.08, -u * 0.60);
      ctx.bezierCurveTo(side * u * 0.12, -u * 0.56, side * u * 0.10, -u * 0.42, side * u * 0.14, -u * 0.40);
      inkStroke(ctx, lw * 1.0, p.ink);
    }

    // Neck, pegs, scroll
    ctx.beginPath();
    ctx.rect(-u * 0.032, -u * 1.20, u * 0.064, u * 0.32);
    fillAndInk(ctx, p.woodMid, lw * 0.95, p.ink);
    ctx.beginPath();
    ctx.moveTo(-u * 0.09, -u * 1.15);
    ctx.lineTo(u * 0.09, -u * 1.15);
    ctx.moveTo(-u * 0.085, -u * 1.10);
    ctx.lineTo(u * 0.085, -u * 1.10);
    inkStroke(ctx, lw * 1.1, p.ink);
    ctx.beginPath();
    ctx.arc(0, -u * 1.23, u * 0.044, 0, Math.PI * 2);
    fillAndInk(ctx, p.woodLight, lw * 0.9, p.ink);

    // Fingerboard, bridge, tailpiece
    ctx.beginPath();
    ctx.moveTo(-u * 0.024, -u * 1.08);
    ctx.lineTo(u * 0.024, -u * 1.08);
    ctx.lineTo(u * 0.042, -u * 0.58);
    ctx.lineTo(-u * 0.042, -u * 0.58);
    ctx.closePath();
    fillAndInk(ctx, p.ebony, lw * 0.8, p.ink);

    ctx.beginPath();
    ctx.moveTo(-u * 0.044, -u * 0.40);
    ctx.lineTo(u * 0.044, -u * 0.40);
    ctx.lineTo(u * 0.022, -u * 0.18);
    ctx.lineTo(-u * 0.022, -u * 0.18);
    ctx.closePath();
    fillAndInk(ctx, p.ebony, lw * 0.8, p.ink);

    ctx.beginPath();
    rrect(ctx, -u * 0.065, -u * 0.48, u * 0.13, u * 0.028, lw * 0.6);
    fillAndInk(ctx, p.paper, lw * 0.8, p.ink);

    // 4 fine strings
    for (var s = 0; s < 4; s++) {
      var sx = ((s - 1.5) / 1.5) * u * 0.028;
      ctx.beginPath();
      ctx.moveTo(sx * 0.7, -u * 1.08);
      ctx.lineTo(sx, -u * 0.40);
      inkStroke(ctx, Math.max(0.8, lw * 0.45), p.paper);
    }

    // Gliding Pernambuco horsehair bow sweeping across the strings
    var bowShift = reducedMotion ? 0 : Math.sin(timeSec * 1.55) * u * 0.19 * (0.25 + energy * 0.75);
    var bowY = -u * 0.53 - energy * u * 0.015;
    ctx.save();
    ctx.translate(bowShift, bowY);
    ctx.rotate(-0.18);
    // White horsehair ribbon
    ctx.beginPath();
    ctx.moveTo(-u * 0.34, u * 0.014);
    ctx.lineTo(u * 0.34, u * 0.014);
    inkStroke(ctx, lw * 0.9, p.paper);
    // Gently arched wood stick
    ctx.beginPath();
    ctx.moveTo(-u * 0.35, u * 0.008);
    ctx.quadraticCurveTo(0, -u * 0.024, u * 0.35, 0);
    inkStroke(ctx, lw * 1.6, p.ink);
    ctx.beginPath();
    ctx.moveTo(-u * 0.35, u * 0.008);
    ctx.quadraticCurveTo(0, -u * 0.024, u * 0.35, 0);
    inkStroke(ctx, lw * 0.9, p.woodLight);
    // Ebony frog
    ctx.beginPath();
    ctx.rect(u * 0.25, -u * 0.004, u * 0.08, u * 0.024);
    fillAndInk(ctx, p.ebony, lw * 0.7, p.ink);
    ctx.restore();

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 5: HORN — Vintage coiled antique-brass horn with piston valves & golden breath rings
  // ---------------------------------------------------------------------------
  function drawHorn(ctx, cx, baseY, u, player, energy, timeSec, reducedMotion) {
    var p = makePalette(player, energy);
    var lw = Math.max(1.5, u * 0.016);

    ctx.save();
    ctx.translate(cx, baseY);

    // Simple dark iron recital rest stand on floor
    ctx.beginPath();
    ctx.moveTo(-u * 0.16, 0);
    ctx.lineTo(0, -u * 0.24);
    ctx.lineTo(u * 0.16, 0);
    ctx.moveTo(0, -u * 0.24);
    ctx.lineTo(0, -u * 0.40);
    inkStroke(ctx, lw * 1.35, p.ink);

    // Coiled brass horn body
    var sway = reducedMotion ? 0 : Math.sin(timeSec * 1.8) * energy * 0.022;
    ctx.save();
    ctx.translate(-u * 0.03, -u * 0.64);
    ctx.rotate(sway);

    var brassGrad = ctx.createLinearGradient(-u * 0.28, -u * 0.28, u * 0.34, u * 0.26);
    brassGrad.addColorStop(0, p.brassLight);
    brassGrad.addColorStop(0.5, p.brassMid);
    brassGrad.addColorStop(1, p.brassDark);

    // Outer circular brass coil
    ctx.beginPath();
    ctx.arc(-u * 0.04, 0, u * 0.24, 0, Math.PI * 2);
    inkStroke(ctx, u * 0.072 + lw * 2, p.ink);
    ctx.beginPath();
    ctx.arc(-u * 0.04, 0, u * 0.24, 0, Math.PI * 2);
    inkStroke(ctx, u * 0.068, brassGrad);

    // Inner secondary coil loop
    ctx.beginPath();
    ctx.arc(-u * 0.04, 0, u * 0.155, 0.2, Math.PI * 1.8);
    inkStroke(ctx, u * 0.044 + lw * 1.8, p.ink);
    ctx.beginPath();
    ctx.arc(-u * 0.04, 0, u * 0.155, 0.2, Math.PI * 1.8);
    inkStroke(ctx, u * 0.040, p.brassLight);

    // Leadpipe & mouthpiece pointing toward the Noun (left)
    ctx.beginPath();
    ctx.moveTo(-u * 0.24, -u * 0.12);
    ctx.quadraticCurveTo(-u * 0.34, -u * 0.22, -u * 0.38, -u * 0.26);
    inkStroke(ctx, u * 0.036 + lw * 1.6, p.ink);
    ctx.beginPath();
    ctx.moveTo(-u * 0.24, -u * 0.12);
    ctx.quadraticCurveTo(-u * 0.34, -u * 0.22, -u * 0.38, -u * 0.26);
    inkStroke(ctx, u * 0.032, p.brassLight);
    // Mouthpiece cup
    ctx.beginPath();
    ctx.arc(-u * 0.39, -u * 0.27, u * 0.028, 0, Math.PI * 2);
    fillAndInk(ctx, p.silver, lw * 0.8, p.ink);

    // Three rotary/piston valves across center
    for (var v = -1; v <= 1; v++) {
      var vx = -u * 0.04 + v * u * 0.068;
      ctx.beginPath();
      rrect(ctx, vx - u * 0.022, -u * 0.08, u * 0.044, u * 0.16, lw * 0.7);
      fillAndInk(ctx, p.brassMid, lw * 0.85, p.ink);
      // Pearl valve cap
      ctx.beginPath();
      ctx.arc(vx, -u * 0.09, u * 0.018, 0, Math.PI * 2);
      fillAndInk(ctx, p.paper, lw * 0.65, p.ink);
    }

    // Wide flared brass bell sweeping down-right
    ctx.beginPath();
    ctx.moveTo(u * 0.13, u * 0.08);
    ctx.quadraticCurveTo(u * 0.26, u * 0.06, u * 0.37, -u * 0.05);
    ctx.quadraticCurveTo(u * 0.42, u * 0.14, u * 0.30, u * 0.27);
    ctx.quadraticCurveTo(u * 0.20, u * 0.18, u * 0.08, u * 0.17);
    ctx.closePath();
    fillAndInk(ctx, brassGrad, lw * 1.2, p.ink);

    // Warm shaded bell throat ellipse
    ctx.beginPath();
    ctx.ellipse(u * 0.34, u * 0.11, u * 0.062, u * 0.155, 0.32, 0, Math.PI * 2);
    fillAndInk(ctx, p.woodDark, lw * 1.0, p.ink);

    // Warm golden glow inside bell when playing
    if (energy > 0.08) {
      ctx.beginPath();
      ctx.ellipse(u * 0.33, u * 0.11, u * 0.038, u * 0.095, 0.32, 0, Math.PI * 2);
      ctx.fillStyle = rgba(p.glow, 0.15 + energy * 0.45);
      ctx.fill();
    }

    // Gentle golden breath-arcs drifting out from the bell mouth
    if (energy > 0.06) {
      for (var r = 0; r < 3; r++) {
        var prog = reducedMotion ? (r + 1) / 3.4 : ((timeSec * 0.75 + r * 0.33) % 1);
        var rad = u * (0.12 + prog * 0.24);
        var alpha = (1 - prog) * energy * 0.55;
        ctx.beginPath();
        ctx.arc(u * 0.36 + prog * u * 0.08, u * 0.11 + prog * u * 0.03, rad, -0.7, 0.9);
        inkStroke(ctx, Math.max(1.2, lw * (1.2 - prog * 0.6)), rgba(p.glow, alpha));
      }
    }

    ctx.restore();
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 6: BELLS — Delicate arched wooden chime frame with 5 graduated brass/silver chimes
  // ---------------------------------------------------------------------------
  function drawBells(ctx, cx, baseY, u, player, energy, timeSec, reducedMotion) {
    var p = makePalette(player, energy);
    var lw = Math.max(1.5, u * 0.016);

    ctx.save();
    ctx.translate(cx, baseY);

    // Wooden footed base plinth on stage floor
    ctx.beginPath();
    rrect(ctx, -u * 0.38, -u * 0.07, u * 0.76, u * 0.07, lw * 0.9);
    fillAndInk(ctx, p.walnut, lw * 1.15, p.ink);

    // Two slender upright posts + graceful arched top beam
    ctx.beginPath();
    rrect(ctx, -u * 0.32, -u * 0.86, u * 0.055, u * 0.80, lw * 0.6);
    rrect(ctx, u * 0.265, -u * 0.86, u * 0.055, u * 0.80, lw * 0.6);
    fillAndInk(ctx, p.woodMid, lw * 1.05, p.ink);

    // Gently arched wooden crossbeam
    ctx.beginPath();
    ctx.moveTo(-u * 0.37, -u * 0.84);
    ctx.quadraticCurveTo(0, -u * 0.98, u * 0.37, -u * 0.84);
    ctx.lineTo(u * 0.35, -u * 0.78);
    ctx.quadraticCurveTo(0, -u * 0.90, -u * 0.35, -u * 0.78);
    ctx.closePath();
    fillAndInk(ctx, p.woodLight, lw * 1.15, p.ink);

    // 5 graduated hanging tubular chimes
    var lengths = [0.58, 0.51, 0.44, 0.38, 0.32];
    var activeBell = Math.floor(timeSec * 2.1) % 5;

    for (var i = 0; i < 5; i++) {
      var bx = (-0.20 + i * 0.10) * u;
      var anchorY = -u * (0.82 + Math.cos((i - 2) * 0.55) * 0.055);
      var len = lengths[i] * u;
      var isStruck = energy > 0.12 && i === activeBell;
      var sway = reducedMotion
        ? 0
        : Math.sin(timeSec * (4.2 + i * 0.7) + i * 1.3) * energy * (isStruck ? 0.055 : 0.022);

      ctx.save();
      ctx.translate(bx, anchorY);
      ctx.rotate(sway);

      // Fine linen cord
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, u * 0.07);
      inkStroke(ctx, lw * 0.7, p.paper);

      // Tubular brass/silver chime
      var tubeGrad = ctx.createLinearGradient(-u * 0.028, 0, u * 0.028, 0);
      var bright = i % 2 === 0 ? p.brassLight : p.silver;
      var mid = i % 2 === 0 ? p.brassMid : "#aeb9c2";
      tubeGrad.addColorStop(0, mid);
      tubeGrad.addColorStop(0.45, bright);
      tubeGrad.addColorStop(1, p.brassDark);

      ctx.beginPath();
      rrect(ctx, -u * 0.026, u * 0.065, u * 0.052, len, lw * 0.7);
      fillAndInk(ctx, tubeGrad, lw * 0.95, p.ink);

      // Starlight ivory glint when struck
      if (energy > 0.14 && (isStruck || (i === (activeBell + 2) % 5 && energy > 0.55))) {
        var gy = u * 0.065 + len * 0.34;
        var gSize = u * (0.042 + energy * 0.028);
        var gAlpha = Math.min(0.95, 0.35 + energy * 0.65);
        ctx.strokeStyle = rgba("#fff8e0", gAlpha);
        ctx.lineWidth = lw * 0.95;
        ctx.beginPath();
        ctx.moveTo(0, gy - gSize);
        ctx.lineTo(0, gy + gSize);
        ctx.moveTo(-gSize * 0.8, gy);
        ctx.lineTo(gSize * 0.8, gy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Small wood-and-felt mallet resting diagonally at the right base
    ctx.save();
    ctx.translate(u * 0.28, -u * 0.07);
    ctx.rotate(-0.28);
    ctx.beginPath();
    ctx.moveTo(-u * 0.16, 0);
    ctx.lineTo(u * 0.12, 0);
    inkStroke(ctx, lw * 1.5, p.ink);
    ctx.beginPath();
    ctx.moveTo(-u * 0.16, 0);
    ctx.lineTo(u * 0.12, 0);
    inkStroke(ctx, lw * 0.8, p.woodLight);
    ctx.beginPath();
    ctx.arc(-u * 0.17, 0, u * 0.036, 0, Math.PI * 2);
    fillAndInk(ctx, p.paper, lw * 0.85, p.ink);
    ctx.restore();

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // 7: VOICES — Open cream choral songbook on wooden stand + rising breath-mist arcs
  // ---------------------------------------------------------------------------
  function drawVoices(ctx, cx, baseY, u, player, energy, timeSec, reducedMotion) {
    var p = makePalette(player, energy);
    var lw = Math.max(1.5, u * 0.016);

    ctx.save();
    ctx.translate(cx, baseY);

    // Slender wooden recital music stand
    ctx.beginPath();
    ctx.moveTo(0, -u * 0.64);
    ctx.lineTo(0, -u * 0.14);
    ctx.moveTo(0, -u * 0.18);
    ctx.lineTo(-u * 0.22, 0);
    ctx.moveTo(0, -u * 0.18);
    ctx.lineTo(u * 0.22, 0);
    ctx.moveTo(0, -u * 0.16);
    ctx.lineTo(0, -u * 0.02);
    inkStroke(ctx, lw * 1.8, p.ink);
    ctx.beginPath();
    ctx.moveTo(0, -u * 0.64);
    ctx.lineTo(0, -u * 0.14);
    inkStroke(ctx, lw * 0.9, p.woodMid);

    // Wooden desk lip
    ctx.beginPath();
    rrect(ctx, -u * 0.34, -u * 0.66, u * 0.68, u * 0.045, lw * 0.7);
    fillAndInk(ctx, p.walnut, lw * 1.0, p.ink);

    // Open choral songbook / folio (two soft cream pages + binding cover)
    ctx.save();
    ctx.translate(0, -u * 0.66);

    // Deep burgundy/walnut book cover backing
    ctx.beginPath();
    ctx.moveTo(-u * 0.32, u * 0.01);
    ctx.lineTo(-u * 0.30, -u * 0.38);
    ctx.lineTo(u * 0.30, -u * 0.38);
    ctx.lineTo(u * 0.32, u * 0.01);
    ctx.closePath();
    fillAndInk(ctx, p.woodDark, lw * 1.1, p.ink);

    // Gently arched open cream pages
    ctx.beginPath();
    ctx.moveTo(0, -u * 0.01);
    ctx.quadraticCurveTo(-u * 0.15, -u * 0.06, -u * 0.29, -u * 0.01);
    ctx.lineTo(-u * 0.27, -u * 0.36);
    ctx.quadraticCurveTo(-u * 0.14, -u * 0.41, 0, -u * 0.34);
    ctx.quadraticCurveTo(u * 0.14, -u * 0.41, u * 0.27, -u * 0.36);
    ctx.lineTo(u * 0.29, -u * 0.01);
    ctx.quadraticCurveTo(u * 0.15, -u * 0.06, 0, -u * 0.01);
    ctx.closePath();
    fillAndInk(ctx, p.paper, lw * 1.1, p.ink);

    // Spine fold & tiny gold ribbon bookmark
    ctx.beginPath();
    ctx.moveTo(0, -u * 0.01);
    ctx.lineTo(0, -u * 0.34);
    inkStroke(ctx, lw * 0.8, p.inkSoft);

    ctx.beginPath();
    ctx.moveTo(0, -u * 0.02);
    ctx.quadraticCurveTo(u * 0.03, u * 0.05, u * 0.01, u * 0.11);
    inkStroke(ctx, lw * 1.0, p.accent);

    // Delicate lyric & stave lines on the pages
    ctx.strokeStyle = "rgba(34, 24, 18, 0.34)";
    ctx.lineWidth = Math.max(0.9, lw * 0.48);
    for (var line = 0; line < 4; line++) {
      var ly = -u * (0.29 - line * 0.065);
      ctx.beginPath();
      ctx.moveTo(-u * 0.22, ly);
      ctx.lineTo(-u * 0.05, ly - u * 0.008);
      ctx.moveTo(u * 0.05, ly - u * 0.008);
      ctx.lineTo(u * 0.22, ly);
      ctx.stroke();
    }

    // Serene painterly concentric breath-arcs & warm candlelight mist rising above the pages
    var mistStrength = 0.22 + energy * 0.78;
    var mistGrad = ctx.createRadialGradient(0, -u * 0.48, u * 0.02, 0, -u * 0.56, u * 0.42);
    mistGrad.addColorStop(0, rgba(p.glow, 0.24 * mistStrength));
    mistGrad.addColorStop(0.6, rgba(p.glow, 0.08 * mistStrength));
    mistGrad.addColorStop(1, rgba(p.glow, 0));
    ctx.fillStyle = mistGrad;
    ctx.beginPath();
    ctx.arc(0, -u * 0.54, u * 0.42, 0, Math.PI * 2);
    ctx.fill();

    for (var b = 0; b < 3; b++) {
      var prog = reducedMotion ? (b + 1) / 3.4 : ((timeSec * 0.42 + b * 0.33) % 1);
      var arcR = u * (0.14 + prog * 0.28);
      var lift = prog * u * 0.22;
      var alpha = (1 - prog) * (0.14 + energy * 0.58);
      ctx.beginPath();
      ctx.arc(0, -u * 0.34 - lift, arcR, Math.PI * 1.18, Math.PI * 1.82);
      inkStroke(ctx, Math.max(1.2, lw * (1.25 - prog * 0.55)), rgba(p.glow, alpha));
    }

    ctx.restore();
    ctx.restore();
  }

  var DRAWERS = [
    drawBass,
    drawDrums,
    drawPianoLeft,
    drawPianoRight,
    drawStrings,
    drawHorn,
    drawBells,
    drawVoices
  ];

  // ---------------------------------------------------------------------------
  // Full-screen 60fps player stage frame
  // ---------------------------------------------------------------------------
  function drawStage(ctx, width, height, dpr, player, state) {
    if (!ctx || !player) return;
    var energy = Math.max(0, Math.min(1, state && typeof state.energy === "number" ? state.energy : 0));
    var timeSec = state && typeof state.timeSec === "number" ? state.timeSec : 0;
    var reducedMotion = Boolean(state && state.reducedMotion);
    var isAuld = Boolean(state && state.isAuld);

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. Matte printed stage wash (blends calmly from bgRest -> bg -> bgLit)
    var baseColor = energy < 0.5
      ? lerpColor(player.bgRest, player.bg, 0.38 + energy * 1.24)
      : lerpColor(player.bg, player.bgLit, (energy - 0.5) * 2);
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, width, height);

    // 2. Warm overhead tungsten stage spotlight pool
    var topY = height * 0.14;
    var spotRadius = Math.max(width, height) * 0.82;
    var spot = ctx.createRadialGradient(width * 0.5, topY, 0, width * 0.5, height * 0.42, spotRadius);
    spot.addColorStop(0, rgba(player.glow, 0.08 + energy * 0.28));
    spot.addColorStop(0.45, rgba(player.glow, 0.03 + energy * 0.12));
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
    vig.addColorStop(1, "rgba(14, 9, 6, " + (0.36 - energy * 0.16).toFixed(3) + ")");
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

    // 4. Compute safe, non-overlapping stage layout for Noun + Instrument
    var syncOpen = Boolean(state && state.syncOpen);
    var joinVisible = Boolean(state && state.joinVisible);
    var dockHeight = state && typeof state.dockHeight === "number" ? state.dockHeight : 0;
    var isShort = height < 460;
    var topSafe = isAuld
      ? (isShort ? Math.max(82, height * 0.22) : Math.max(150, height * 0.22))
      : (isShort ? Math.max(44, height * 0.11) : Math.max(66, height * 0.10));
    var botSafe = isShort
      ? (joinVisible ? 124 : (syncOpen ? 168 : 74))
      : (syncOpen ? Math.max(176, height * 0.26) : (joinVisible ? Math.max(172, height * 0.23) : Math.max(108, height * 0.16)));
    if (dockHeight > 0) {
      botSafe = Math.max(botSafe, dockHeight + 14);
    }
    var availW = Math.max(220, width - 36);
    var availH = Math.max(120, height - topSafe - botSafe);
    var centerY = topSafe + availH * 0.52;

    var sideBySide = width >= 330 || (width >= 290 && availH < 280);
    var nounScale, nounSize, nounX, nounY, instCx, instBaseY, instUnit, baselineY;

    if (sideBySide) {
      // Side-by-side stage portrait: crisp Noun on left, hand-crafted instrument on right,
      // sharing the exact same wooden stage floor baseline with clean separation.
      var maxNounW = Math.min(availW * 0.46, 288);
      var maxNounH = Math.min(availH * (isShort ? 0.68 : 0.58), 288);
      nounScale = Math.max(2, Math.min(9, Math.floor(Math.min(maxNounW, maxNounH) / 32)));
      nounSize = nounScale * 32;

      instUnit = Math.min(nounSize * 0.96, availH * (isShort ? 0.62 : 0.54), availW * 0.44);
      var instHalfW = instUnit * 0.46;
      var gap = Math.max(14, Math.round(nounSize * 0.12));
      var totalW = nounSize + gap + instHalfW * 2;
      var startX = Math.round((width - totalW) * 0.5);

      baselineY = Math.round(centerY + nounSize * 0.46);
      // Ensure tall instruments (Bass scroll -1.44u) stay below topSafe and baseline above botSafe
      var maxBase = Math.round(height - botSafe - 10);
      if (baselineY > maxBase) baselineY = maxBase;
      nounX = startX;
      nounY = baselineY - nounSize;
      instCx = Math.round(nounX + nounSize + gap + instHalfW);
      instBaseY = baselineY;
    } else {
      // Ultra-narrow fallback: Noun above, instrument cleanly below with zero overlap
      // (Double Bass reaches -1.44u above instBaseY, so keep >= 1.58u clearance below baselineY.)
      nounScale = Math.max(2, Math.min(4, Math.floor(Math.min(availW * 0.62, availH * 0.36) / 32)));
      nounSize = nounScale * 32;
      nounX = Math.round((width - nounSize) * 0.5);
      nounY = Math.round(topSafe + availH * 0.03);
      baselineY = nounY + nounSize;
      var remH = Math.max(72, topSafe + availH - baselineY);
      instUnit = Math.min(availW * 0.50, remH / 1.66);
      instCx = Math.round(width * 0.5);
      instBaseY = Math.round(baselineY + instUnit * 1.58);
    }

    // 5. Whisper-thin recital stage floor line + warm pool right behind the players
    var stageLineY = sideBySide ? baselineY + 2 : instBaseY + 2;
    ctx.beginPath();
    ctx.moveTo(Math.max(20, width * 0.08), stageLineY);
    ctx.lineTo(Math.min(width - 20, width * 0.92), stageLineY);
    ctx.strokeStyle = player.lightText === false
      ? "rgba(31, 23, 17, 0.16)"
      : "rgba(246, 236, 220, 0.13)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Warm filament halo softly behind the Noun + Instrument (never over the Noun!)
    var haloCx = sideBySide ? (nounX + nounSize * 0.5 + instCx) * 0.5 : width * 0.5;
    var haloCy = nounY + nounSize * 0.52;
    var haloR = Math.max(nounSize * 1.35, instUnit * 1.35);
    var halo = ctx.createRadialGradient(haloCx, haloCy, nounSize * 0.1, haloCx, haloCy, haloR);
    halo.addColorStop(0, rgba(player.glow, 0.04 + energy * 0.20));
    halo.addColorStop(1, rgba(player.glow, 0));
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(haloCx, haloCy, haloR, 0, Math.PI * 2);
    ctx.fill();

    // Soft grounded floor shadows under Noun and under Instrument
    drawFloorShadow(ctx, nounX + nounSize * 0.5, baselineY + 2, nounSize * 0.42, Math.max(5, nounSize * 0.06), energy);
    drawFloorShadow(ctx, instCx, instBaseY + 2, instUnit * 0.42, Math.max(5, instUnit * 0.06), energy);

    // 6. Draw the hand-crafted instrument cleanly beside the Noun
    var drawer = DRAWERS[player.id];
    if (drawer) {
      drawer(ctx, instCx, instBaseY, instUnit, player, energy, timeSec, reducedMotion);
    }

    // 7. Draw the whole real Noun — flat, square, integer-scaled, nearest-neighbor, NEVER covered!
    drawNounCrisp(ctx, player.id, nounX, nounY, nounScale);

    ctx.restore();
  }

  // Render a crisp integer-scaled Noun directly onto a picker <canvas> element.
  // Supports drawMiniStrip(canvas, player, integerScale) or drawMiniStrip(canvas, player, energy, reducedMotion).
  function drawMiniStrip(canvas, player, scaleOrEnergy) {
    if (!canvas || !player) return;
    var s;
    if (typeof scaleOrEnergy === "number" && scaleOrEnergy >= 2 && Number.isInteger(scaleOrEnergy)) {
      s = scaleOrEnergy;
      var px = 32 * s;
      if (canvas.width !== px || canvas.height !== px) {
        canvas.width = px;
        canvas.height = px;
      }
    } else {
      s = Math.max(1, Math.floor(Math.min(canvas.width || 64, canvas.height || 64) / 32));
    }
    var ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var ox = Math.floor((canvas.width - 32 * s) / 2);
    var oy = canvas.height - 32 * s;
    drawNounCrisp(ctx, player.id, ox, oy, s);
  }

  var api = {
    getNounCanvas: getNounCanvas,
    drawNounCrisp: drawNounCrisp,
    drawStage: drawStage,
    drawMiniStrip: drawMiniStrip,
    getPaperTile: getPaperTile
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.EIGHT_STAGE = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
