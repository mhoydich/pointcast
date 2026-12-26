// Procedural handmade stop-motion textures & crisp Office Noun cardstock cards.
// Zero external image requests — everything painted onto offscreen canvases at boot.
import * as THREE from './vendor/three.module.min.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function toTexture(canvas, { repeatX = 1, repeatY = 1, srgb = true, nearest = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  if (nearest) {
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
  } else {
    tex.anisotropy = 4;
  }
  tex.needsUpdate = true;
  return tex;
}

/** Rich warm walnut or oak wood grain with organic fibers and subtle varnish variation */
export function makeWoodTexture(seed, baseHex, darkHex, streakHex, repeatX = 2, repeatY = 1) {
  const [c, ctx] = makeCanvas(512, 256);
  const rand = mulberry32(seed);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle plank band tonal variation
  for (let p = 0; p < 4; p++) {
    ctx.fillStyle = p % 2 === 0 ? 'rgba(0,0,0,0.04)' : 'rgba(255,235,205,0.03)';
    ctx.fillRect(0, p * 64, 512, 64);
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(0, p * 64, 512, 1);
  }

  // Wavy wood grain fibers
  for (let i = 0; i < 240; i++) {
    const y0 = rand() * 256;
    const amp = 1.5 + rand() * 5.5;
    const freq = 0.008 + rand() * 0.014;
    const phase = rand() * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, y0);
    for (let x = 0; x <= 512; x += 16) {
      ctx.lineTo(x, y0 + Math.sin(x * freq + phase) * amp);
    }
    ctx.strokeStyle = rand() > 0.35 ? darkHex : streakHex;
    ctx.globalAlpha = 0.07 + rand() * 0.14;
    ctx.lineWidth = 0.6 + rand() * 2.2;
    ctx.stroke();
  }

  // Fine tactile pores
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = darkHex;
  for (let i = 0; i < 900; i++) {
    ctx.fillRect(rand() * 512, rand() * 256, 3 + rand() * 9, 1);
  }
  ctx.globalAlpha = 1;
  return toTexture(c, { repeatX, repeatY });
}

/** Tactile linen bookbinding texture for archival office binders */
export function makeLinenTexture(baseHex, labelText, seed = 42) {
  const [c, ctx] = makeCanvas(256, 512);
  const rand = mulberry32(seed);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 512);

  // Woven linen crosshatch
  ctx.strokeStyle = 'rgba(255,248,236,0.06)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 512; y += 3) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  for (let x = 0; x < 256; x += 3) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  // Edge wear vignette
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, 'rgba(0,0,0,0.28)');
  g.addColorStop(0.12, 'rgba(255,245,230,0.06)');
  g.addColorStop(0.88, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);

  // Vintage paper spine label near top
  ctx.fillStyle = '#efe5d0';
  ctx.fillRect(28, 72, 200, 128);
  ctx.strokeStyle = '#9a8b72';
  ctx.lineWidth = 3;
  ctx.strokeRect(34, 78, 188, 116);

  ctx.fillStyle = '#2a241e';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(labelText, 128, 132);
  ctx.fillStyle = '#6c5c49';
  ctx.font = '18px monospace';
  ctx.fillText('2026', 128, 168);

  // Brass finger-pull ring impression near bottom
  ctx.beginPath();
  ctx.arc(128, 412, 22, 0, Math.PI * 2);
  ctx.fillStyle = '#181410';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#c59c48';
  ctx.stroke();

  // Subtle paper dust flecks
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,250,240,0.05)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(rand() * 256, rand() * 512, 2, 2);
  }
  return toTexture(c);
}

/** Maple studio ruler with crisp black inch/cm tick marks and brass edge */
export function makeRulerTexture() {
  const [c, ctx] = makeCanvas(1024, 128);
  ctx.fillStyle = '#d4a66a';
  ctx.fillRect(0, 0, 1024, 128);

  // Subtle maple grain
  const rand = mulberry32(991);
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(120,74,30,0.09)' : 'rgba(255,235,200,0.08)';
    ctx.fillRect(0, rand() * 128, 1024, 1 + rand() * 2.5);
  }

  // Brass inlaid top edge
  ctx.fillStyle = '#c49b46';
  ctx.fillRect(0, 0, 1024, 16);
  ctx.fillStyle = 'rgba(255,244,200,0.35)';
  ctx.fillRect(0, 2, 1024, 4);

  // Crisp inch ticks & numbers
  ctx.fillStyle = '#241c14';
  ctx.strokeStyle = '#241c14';
  const inches = 12;
  const pxPerInch = 960 / inches;
  const startX = 32;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  for (let i = 0; i <= inches * 8; i++) {
    const x = startX + (i / 8) * pxPerInch;
    const isInch = i % 8 === 0;
    const isHalf = i % 4 === 0;
    const isQuarter = i % 2 === 0;
    const len = isInch ? 38 : isHalf ? 28 : isQuarter ? 20 : 12;
    ctx.lineWidth = isInch ? 3 : isHalf ? 2.2 : 1.4;
    ctx.beginPath();
    ctx.moveTo(x, 16);
    ctx.lineTo(x, 16 + len);
    ctx.stroke();
    if (isInch && i > 0 && i < inches * 8) {
      ctx.fillText(String(i / 8), x, 80);
    }
  }
  // Center groove shading
  ctx.fillStyle = 'rgba(92,55,22,0.18)';
  ctx.fillRect(0, 94, 1024, 14);
  return toTexture(c);
}

/** Ruled ivory office memo card with handwritten ink notes and warm paper texture */
export function makeMemoTexture(index) {
  const [c, ctx] = makeCanvas(256, 320);
  const rand = mulberry32(3100 + index * 37);
  ctx.fillStyle = '#f1e7d2';
  ctx.fillRect(0, 0, 256, 320);

  // Paper fiber speckles
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(130,108,78,0.06)' : 'rgba(255,255,255,0.12)';
    ctx.fillRect(rand() * 256, rand() * 320, 2, 2);
  }

  // Top header band
  ctx.fillStyle = '#c84b39';
  ctx.fillRect(0, 0, 256, 10);
  ctx.fillStyle = '#332b23';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText('MEMO', 22, 38);
  ctx.font = '13px monospace';
  ctx.fillStyle = '#756654';
  const dates = ['DEC 22', 'DEC 23', 'DEC 24', 'DEC 26', 'DEC 27', 'DEC 28', 'DEC 29', 'DEC 30', 'DEC 31', 'MIDNIGHT'];
  ctx.fillText(dates[index % dates.length], 150, 38);

  // Horizontal blue rules
  ctx.strokeStyle = 'rgba(90,126,162,0.34)';
  ctx.lineWidth = 1.5;
  for (let y = 58; y < 296; y += 24) {
    ctx.beginPath();
    ctx.moveTo(16, y);
    ctx.lineTo(240, y);
    ctx.stroke();
  }
  // Vertical red margin
  ctx.strokeStyle = 'rgba(188,76,62,0.35)';
  ctx.beginPath();
  ctx.moveTo(38, 48);
  ctx.lineTo(38, 304);
  ctx.stroke();

  // Handwritten squiggle lines
  ctx.strokeStyle = '#2d2926';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  const lines = 4 + (index % 4);
  for (let l = 0; l < lines; l++) {
    const y = 74 + l * 24;
    const len = 85 + rand() * 95;
    ctx.beginPath();
    ctx.moveTo(46, y);
    for (let x = 46; x < 46 + len; x += 8) {
      ctx.lineTo(x, y + (rand() - 0.5) * 6);
    }
    ctx.stroke();
  }

  // Occasional subtle coffee ring on memo #5
  if (index === 4 || index === 8) {
    ctx.beginPath();
    ctx.arc(178, 224, 34, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(122,74,38,0.16)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  return toTexture(c);
}

/** Letterpress flip calendar card: DEC 31 2026 or JAN 1 2027 */
export function makeCalendarCardTexture(isNewYear) {
  const [c, ctx] = makeCanvas(512, 600);
  const rand = mulberry32(isNewYear ? 2027 : 2026);
  ctx.fillStyle = isNewYear ? '#f7eedc' : '#ede1c9';
  ctx.fillRect(0, 0, 512, 600);

  // Cotton rag paper grain
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(110,90,62,0.05)' : 'rgba(255,252,245,0.12)';
    ctx.fillRect(rand() * 512, rand() * 600, 2, 2);
  }

  // Twin punch holes at top
  ctx.fillStyle = '#231e19';
  ctx.beginPath();
  ctx.arc(154, 48, 18, 0, Math.PI * 2);
  ctx.arc(358, 48, 18, 0, Math.PI * 2);
  ctx.fill();

  // Warm letterpress border
  ctx.strokeStyle = isNewYear ? '#b9442e' : '#4a3f34';
  ctx.lineWidth = 4;
  ctx.strokeRect(32, 92, 448, 474);

  // Month bar
  ctx.fillStyle = isNewYear ? '#b9442e' : '#2a2520';
  ctx.fillRect(32, 92, 448, 84);
  ctx.fillStyle = '#f6eedc';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(isNewYear ? 'JANUARY' : 'DECEMBER', 256, 150);

  // Big date numeral
  ctx.fillStyle = isNewYear ? '#b9442e' : '#1f1b17';
  ctx.font = 'bold 215px Georgia, serif';
  ctx.fillText(isNewYear ? '1' : '31', 256, 392);

  // Thin hairline divider
  ctx.fillStyle = '#8b7b66';
  ctx.fillRect(116, 434, 280, 3);

  // Year
  ctx.fillStyle = '#2c251e';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.fillText(isNewYear ? '2027' : '2026', 256, 518);

  return toTexture(c);
}

/** Hand-hammered concentric brass gong texture */
export function makeGongTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  const cx = 256;
  const cy = 256;
  const rand = mulberry32(88000);

  const grad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 256);
  grad.addColorStop(0.0, '#f3d485');
  grad.addColorStop(0.18, '#cfa042');
  grad.addColorStop(0.32, '#8b6322');
  grad.addColorStop(0.45, '#cfa248');
  grad.addColorStop(0.75, '#a87d2e');
  grad.addColorStop(0.92, '#5e4216');
  grad.addColorStop(1.0, '#3a280e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Concentric lathe turning grooves
  for (let r = 10; r < 254; r += 2.4) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(255,236,175,0.12)' : 'rgba(42,26,8,0.16)';
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  // Hand-hammered dimples around outer ring
  for (let ring = 0; ring < 4; ring++) {
    const rad = 118 + ring * 30;
    const count = 24 + ring * 8;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.2;
      const x = cx + Math.cos(a) * rad + (rand() - 0.5) * 4;
      const y = cy + Math.sin(a) * rad + (rand() - 0.5) * 4;
      const dGrad = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, 11);
      dGrad.addColorStop(0, 'rgba(255,240,190,0.22)');
      dGrad.addColorStop(1, 'rgba(35,20,6,0.18)');
      ctx.fillStyle = dGrad;
      ctx.beginPath();
      ctx.arc(x, y, 11, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return toTexture(c);
}

/** Soft painterly night-town horizon seen outside the office window */
export function makeNightTownTexture() {
  const [c, ctx] = makeCanvas(1024, 512);
  const rand = mulberry32(123126);
  const closingWindows = [];

  // Deep winter indigo sky gradient with soft warm horizon mist
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0.0, '#070b14');
  sky.addColorStop(0.38, '#10192b');
  sky.addColorStop(0.68, '#1b273c');
  sky.addColorStop(0.86, '#283142');
  sky.addColorStop(1.0, '#161b26');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle watercolor mist glow near horizon
  const glow = ctx.createRadialGradient(540, 390, 20, 540, 390, 420);
  glow.addColorStop(0, 'rgba(232,168,94,0.18)');
  glow.addColorStop(0.5, 'rgba(130,154,196,0.09)');
  glow.addColorStop(1, 'rgba(16,22,36,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 512);

  // Quiet stars & pale crescent moon
  for (let i = 0; i < 85; i++) {
    const sx = rand() * 1024;
    const sy = rand() * 210;
    const sr = 0.6 + rand() * 1.4;
    ctx.fillStyle = `rgba(238,242,255,${0.18 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  // Soft moon halo
  const moonHalo = ctx.createRadialGradient(210, 105, 8, 210, 105, 95);
  moonHalo.addColorStop(0, 'rgba(235,240,255,0.28)');
  moonHalo.addColorStop(0.4, 'rgba(180,200,235,0.09)');
  moonHalo.addColorStop(1, 'rgba(16,24,42,0)');
  ctx.fillStyle = moonHalo;
  ctx.fillRect(100, 0, 220, 220);
  ctx.fillStyle = '#ece8d9';
  ctx.beginPath();
  ctx.arc(210, 105, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0c1322';
  ctx.beginPath();
  ctx.arc(217, 101, 14, 0, Math.PI * 2);
  ctx.fill();

  // Distant soft ridge / hillside buildings (far layer)
  ctx.fillStyle = '#121927';
  let x = 0;
  while (x < 1024) {
    const bw = 28 + rand() * 58;
    const bh = 90 + rand() * 115;
    ctx.fillRect(x, 420 - bh, bw + 2, bh + 92);
    x += bw;
  }

  // Midground quiet town silhouettes + warm amber apartment windows
  x = -10;
  while (x < 1030) {
    const bw = 42 + rand() * 72;
    const bh = 85 + rand() * 140;
    const top = 445 - bh;
    ctx.fillStyle = '#0c111c';
    ctx.fillRect(x, top, bw, bh + 80);

    // Occasional pitched roof or water tower silhouette
    if (rand() > 0.65) {
      ctx.beginPath();
      ctx.moveTo(x - 3, top);
      ctx.lineTo(x + bw * 0.5, top - 16 - rand() * 14);
      ctx.lineTo(x + bw + 3, top);
      ctx.fill();
    }

    // Warm lit apartment windows (soft painterly bokeh squares)
    // Windows in the gong-backdrop building zone (px 520..840) are returned as live 3D quads
    // so they can switch off one at a time after midnight as if the building is going home!
    const cols = Math.max(2, Math.floor((bw - 14) / 14));
    const rows = Math.max(2, Math.floor((bh - 18) / 20));
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        if (rand() < 0.24) {
          const wx = x + 9 + col * 14;
          const wy = top + 12 + r * 20;
          const warm = rand() > 0.22;
          if (wx >= 510 && wx <= 840) {
            closingWindows.push({
              // Map canvas (wx, wy) on 1024x512 -> world (x, y) on 11.2x5.2 plane centered at (0.2, 1.05)
              worldX: 0.2 + ((wx + 3) / 1024 - 0.5) * 11.2,
              worldY: 1.05 + (0.5 - (wy + 4) / 512) * 5.2,
              warm,
              orderKey: rand(),
            });
            continue;
          }
          const wg = ctx.createRadialGradient(wx + 3, wy + 4, 1, wx + 3, wy + 4, 12);
          wg.addColorStop(0, warm ? 'rgba(255,214,138,0.88)' : 'rgba(182,216,245,0.62)');
          wg.addColorStop(0.45, warm ? 'rgba(244,174,82,0.22)' : 'rgba(120,165,210,0.14)');
          wg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = wg;
          ctx.fillRect(wx - 9, wy - 8, 24, 24);
          ctx.fillStyle = warm ? '#ffdc9b' : '#cde4f7';
          ctx.fillRect(wx, wy, 6, 8);
        }
      }
    }
    x += bw - 4;
  }

  // Soft misty veil across lower town
  const mist = ctx.createLinearGradient(0, 340, 0, 512);
  mist.addColorStop(0, 'rgba(22,30,46,0)');
  mist.addColorStop(0.65, 'rgba(24,32,48,0.52)');
  mist.addColorStop(1, 'rgba(14,18,28,0.88)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 340, 1024, 172);

  // Order the closing windows organically so they click off one at a time after midnight!
  closingWindows.sort((a, b) => a.orderKey - b.orderKey);
  return { texture: toTexture(c), closingWindows };
}

/** Soft glowing bokeh apartment window quad texture for controllable building lights */
export function makeWindowGlowTexture(warm = true) {
  const [c, ctx] = makeCanvas(64, 64);
  const wg = ctx.createRadialGradient(32, 32, 3, 32, 32, 30);
  wg.addColorStop(0, warm ? 'rgba(255,216,144,0.92)' : 'rgba(186,218,246,0.72)');
  wg.addColorStop(0.42, warm ? 'rgba(244,174,82,0.26)' : 'rgba(120,165,210,0.16)');
  wg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = warm ? '#ffdc9b' : '#cde4f7';
  ctx.fillRect(24, 21, 16, 22);
  return toTexture(c);
}

/**
 * Whole, real Office Noun printed onto a flat square heavy cardstock card.
 * Strictly obeys RULES.md:
 * - Uses OfficeNoun.forDay(day).grid (clean 32x32, no background)
 * - Scaled by whole number (10x -> 320x320)
 * - Nearest-neighbor filtering, flat and square, never cropped or covered.
 */
export function makeNounCardTexture(day) {
  const noun = globalThis.OfficeNoun.forDay(day);
  if (!noun || !noun.grid) {
    throw new Error(`OfficeNoun.forDay(${day}) did not produce a 32x32 grid`);
  }

  // 32x32 grid * 10px integer scale = 320x320 art inside a 360x360 square cardstock card (20px warm paper border)
  const scale = 10;
  const border = 20;
  const size = 32 * scale + border * 2; // 360x360 square!
  const [c, ctx] = makeCanvas(size, size);
  ctx.imageSmoothingEnabled = false;

  // Warm heavy matte cream cardstock background
  ctx.fillStyle = '#f2e8d4';
  ctx.fillRect(0, 0, size, size);

  // Subtle tactile cardstock border frame (stays outside the 32x32 Noun!)
  ctx.strokeStyle = 'rgba(92,76,56,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, size - 16, size - 16);

  // Crisp integer-scaled 32x32 Noun — every pixel exact, uncropped, uncovered
  for (let y = 0; y < 32; y++) {
    const row = noun.grid[y];
    for (let x = 0; x < 32; x++) {
      const hex = row[x];
      if (hex) {
        ctx.fillStyle = hex;
        ctx.fillRect(border + x * scale, border + y * scale, scale, scale);
      }
    }
  }

  return {
    texture: toTexture(c, { nearest: true }),
    noun,
  };
}

/** Tactile matte plaster wall with faint warm nocturnal vignette */
export function makeWallTexture() {
  const [c, ctx] = makeCanvas(512, 512);
  const rand = mulberry32(7771);
  ctx.fillStyle = '#1b2230';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,244,226,0.025)' : 'rgba(6,10,18,0.04)';
    const w = 2 + rand() * 8;
    ctx.fillRect(rand() * 512, rand() * 512, w, w);
  }
  return toTexture(c, { repeatX: 3, repeatY: 2 });
}

/** Matte speckled stoneware ceramic texture for the coffee mug */
export function makeCeramicTexture() {
  const [c, ctx] = makeCanvas(256, 256);
  const rand = mulberry32(4410);
  ctx.fillStyle = '#e7dcc8';
  ctx.fillRect(0, 0, 256, 256);
  // Subtle warm kiln band near rim & base
  ctx.fillStyle = '#c5b193';
  ctx.fillRect(0, 0, 256, 16);
  ctx.fillRect(0, 224, 256, 32);
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = rand() > 0.3 ? 'rgba(92,70,48,0.22)' : 'rgba(42,30,20,0.34)';
    ctx.beginPath();
    ctx.arc(rand() * 256, rand() * 256, 0.7 + rand() * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  return toTexture(c);
}

/** Embossed vintage leather ledger cover texture with warm gold border */
export function makeLedgerCoverTexture() {
  const [c, ctx] = makeCanvas(512, 320);
  const rand = mulberry32(1996);
  ctx.fillStyle = '#25313e';
  ctx.fillRect(0, 0, 512, 320);

  for (let i = 0; i < 3600; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,244,225,0.03)' : 'rgba(6,10,16,0.06)';
    ctx.fillRect(rand() * 512, rand() * 320, 2 + rand() * 3, 2 + rand() * 2);
  }

  ctx.fillStyle = '#47221e';
  ctx.fillRect(0, 0, 54, 320);
  ctx.fillStyle = 'rgba(208,166,82,0.55)';
  ctx.fillRect(54, 0, 3, 320);

  ctx.strokeStyle = 'rgba(209,166,82,0.52)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(72, 24, 414, 272);
  ctx.strokeStyle = 'rgba(209,166,82,0.28)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(80, 32, 398, 256);

  ctx.fillStyle = 'rgba(220,180,98,0.68)';
  ctx.font = '20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('GENERAL LEDGER', 278, 148);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = 'rgba(220,180,98,0.45)';
  ctx.fillText('No. 88  ·  2026', 278, 178);

  return toTexture(c);
}

/** Soft circular radial glow sprite for floating dust motes */
export function makeDustSpriteTexture() {
  const [c, ctx] = makeCanvas(64, 64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
  g.addColorStop(0.0, 'rgba(255,235,190,1.0)');
  g.addColorStop(0.35, 'rgba(255,220,155,0.55)');
  g.addColorStop(1.0, 'rgba(255,210,140,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return toTexture(c);
}

/** Smoothly feathered vertical alpha gradient for the banker's lamp volumetric dust beam */
export function makeLightConeTexture() {
  const [c, ctx] = makeCanvas(64, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, 'rgba(255,214,136,0.0)');
  g.addColorStop(0.12, 'rgba(255,214,136,0.32)');
  g.addColorStop(0.58, 'rgba(255,204,118,0.10)');
  g.addColorStop(1.0, 'rgba(255,196,105,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 256);
  return toTexture(c);
}

