#!/usr/bin/env node
/**
 * Applies the Tone Bloom V2 Spatial 3D (/field/v2/) Office Noun fix:
 * 1. Replaces the standalone glasses SVG card icon with a flat, whole 32x32 official CC0 Office Noun
 *    (Day 278 from https://officenoun.xyz/office-noun.js: coffee mug head, red glasses, blue body, purple tie).
 * 2. Replaces the orange box + two red squares in Room 03 (Office Noun · 3D Isometric Desk) with the exact
 *    same 32x32 official CC0 Noun extruded pixel-for-pixel in 3D space (topological painter's order,
 *    exact unmodified CC0 colors on the front face, shaded extruded pixel walls on all exposed sides).
 * 3. Leaves the rest of the room untouched: sound, cedar desk, 5 desk nodes, and all controls.
 *
 * Usage:
 *   node docs/loom/tone-bloom-office-noun-3d/apply.mjs <input-field-v2.html> <output-field-v2.html>
 */
import fs from 'node:fs';
import path from 'node:path';

export const OFFICE_NOUN_SPEC = Object.freeze({
  day: 278,
  source: 'https://officenoun.xyz/office-noun.js',
  license: 'CC0 (@nouns/assets)',
  description: 'a coffee mug head, red glasses and a purple tie',
  palette: Object.freeze({
    2: '#ffffff',
    7: '#5648ed',
    36: '#000000',
    37: '#f3322c',
    56: '#e8705b',
    76: '#e5e5de',
    111: '#ab36be',
    112: '#adc8cc',
    128: '#eff2fa',
  }),
  parts: Object.freeze([
    {
      filename: 'body-computerblue',
      label: 'blue body',
      data: '0x0015171f093a0701000d0701000d0701000d0701000d0701000d0701000d0701000b07',
    },
    {
      filename: 'accessory-tie-purple-on-white',
      label: 'purple tie',
      data: '0x0015121f0e046f014c026f024c026f024c026f024c026f024c026f024c026f024c026f024c026f024c026f024c026f014c',
    },
    {
      filename: 'head-mug',
      label: 'coffee mug head',
      data: '0x00031b140209000680020001800e0003800400018003000280010001800900018002000380030003800e000280010001802a001602030001020170014c1102014c010201000102014c01020170014c1102014c0302010001020170024c1002014c0202020001020170024c1002014c0202020001020170024c1002014c0302010001020170024c1002014c010201000102014c01020170024c120202000102014c01020170014c1102050001020170014c1102060001020170014c040204380402014c0202080001020170014c040202380402014c02020a0001020170024c0602024c02020400',
    },
    {
      filename: 'glasses-square-red',
      label: 'red glasses',
      data: '0x000b17100703000625010006250300012502020224012501000125020202240525020202240325020202240225020001250202022401250100012502020224022502000125020202240125010001250202022401250300062501000625',
    },
  ]),
});

const CSS_ANCHOR = `    .vp-center {
      position: relative;
      z-index: 2;
      align-self: center;
      width: 54px;
      height: 54px;
      display: grid;
      place-items: center;
      filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.35));
    }`;

const CSS_REPLACEMENT = `    .vp-center {
      position: relative;
      z-index: 2;
      align-self: center;
      width: 54px;
      height: 54px;
      display: grid;
      place-items: center;
      filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.35));
    }
    .room-card[data-room="office-noun"] .vp-center {
      width: 96px;
      height: 96px;
      margin: auto 0 2px;
    }
    .room-card[data-room="office-noun"] .vp-center svg {
      width: 96px;
      height: 96px;
      display: block;
      image-rendering: pixelated;
    }`;

const ROOMS_ANCHOR = `    const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

    const ROOMS = [`;

const OFFICE_NOUN_HELPER = `    const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

    // Official CC0 32x32 Office Noun (Day 278 via officenoun.xyz/office-noun.js · @nouns/assets CC0)
    const OFFICE_NOUN_CC0 = (() => {
      const SIZE = 32;
      const PALETTE = ${JSON.stringify(OFFICE_NOUN_SPEC.palette)};
      const PARTS = ${JSON.stringify(OFFICE_NOUN_SPEC.parts.map((p) => p.data))};
      const grid = Array.from({ length: SIZE }, () => new Array(SIZE).fill(null));
      for (const hex of PARTS) {
        const bytes = hex.slice(2).match(/../g).map((h) => parseInt(h, 16));
        const top = bytes[1], right = bytes[2], left = bytes[4];
        let x = left, y = top;
        for (let i = 5; i < bytes.length; i += 2) {
          const len = bytes[i], idx = bytes[i + 1], col = idx ? PALETTE[idx] : null;
          for (let n = 0; n < len; n++) {
            if (col && y >= 0 && y < SIZE && x >= 0 && x < SIZE) grid[y][x] = col;
            x++;
            if (x >= right) { x = left; y++; }
          }
        }
      }
      const shadeHex = (hex, mul, add = 0) => {
        const n = parseInt(hex.slice(1), 16);
        const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * mul + add)));
        const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * mul + add)));
        const b = Math.max(0, Math.min(255, Math.round((n & 255) * mul + add)));
        return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
      };
      const shades = {};
      for (const col of Object.values(PALETTE)) {
        shades[col] = {
          front: col,
          top: shadeHex(col, 1.06, 12),
          left: shadeHex(col, 0.72, 0),
          right: shadeHex(col, 0.80, 0),
          bottom: shadeHex(col, 0.56, 0),
          back: shadeHex(col, 0.68, 0)
        };
      }
      let minC = SIZE, maxC = -1, minR = SIZE, maxR = -1;
      let svgRects = '';
      const rowSegs = Array.from({ length: SIZE }, () => []);
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; ) {
          const col = grid[r][c];
          let end = c + 1;
          while (col && end < SIZE && grid[r][end] === col) end++;
          if (col) svgRects += \`<rect x="\${c}" y="\${r}" width="\${end - c}" height="1" fill="\${col}"/>\`;
          c = end;
        }
        // Build contiguous filled segments per row with pre-merged same-color front/top/bottom runs
        for (let c = 0; c < SIZE; ) {
          if (!grid[r][c]) { c++; continue; }
          const start = c;
          while (c < SIZE && grid[r][c]) c++;
          const end = c; // exclusive
          if (start < minC) minC = start;
          if (end - 1 > maxC) maxC = end - 1;
          if (r < minR) minR = r;
          if (r > maxR) maxR = r;
          const frontRuns = [], topRuns = [], botRuns = [];
          for (let x = start; x < end; ) {
            const col = grid[r][x];
            let xe = x + 1;
            while (xe < end && grid[r][xe] === col) xe++;
            let padUp = false, padDn = false;
            for (let k = x; k < xe; k++) {
              if (r > 0 && grid[r - 1][k]) padUp = true;
              if (r < SIZE - 1 && grid[r + 1][k]) padDn = true;
            }
            frontRuns.push({ x0: x, x1: xe, sh: shades[col], padUp, padDn });
            x = xe;
          }
          for (let x = start; x < end; ) {
            const col = grid[r][x];
            if (r > 0 && grid[r - 1][x]) { x++; continue; }
            let xe = x + 1;
            while (xe < end && grid[r][xe] === col && !(r > 0 && grid[r - 1][xe])) xe++;
            topRuns.push({ x0: x, x1: xe, col: shades[col].top });
            x = xe;
          }
          for (let x = start; x < end; ) {
            const col = grid[r][x];
            if (r < SIZE - 1 && grid[r + 1][x]) { x++; continue; }
            let xe = x + 1;
            while (xe < end && grid[r][xe] === col && !(r < SIZE - 1 && grid[r + 1][xe])) xe++;
            botRuns.push({ x0: x, x1: xe, col: shades[col].bottom });
            x = xe;
          }
          rowSegs[r].push({
            start, end,
            leftCol: shades[grid[r][start]].left,
            rightCol: shades[grid[r][end - 1]].right,
            frontRuns, topRuns, botRuns
          });
        }
      }
      const cardSvg = \`<svg viewBox="0 0 32 32" width="96" height="96" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Office Noun: coffee mug head, red glasses, blue body, purple tie">\${svgRects}</svg>\`;
      const V = (SIZE + 1) * (SIZE + 1);
      return {
        size: SIZE, day: ${OFFICE_NOUN_SPEC.day}, grid, rowSegs, minC, maxC, minR, maxR, cardSvg,
        pfX: new Float32Array(V), pfY: new Float32Array(V),
        pbX: new Float32Array(V), pbY: new Float32Array(V),
        rowOrder: new Int8Array(SIZE)
      };
    })();

    const ROOMS = [`;

const OLD_GLYPH = `        glyph: \`<svg viewBox="0 0 48 48" fill="none" stroke="#fbf7ee" stroke-width="1.8"><rect x="9" y="15" width="12" height="10" rx="2"/><rect x="27" y="15" width="12" height="10" rx="2"/><path d="M21 20h6M8 35h32"/></svg>\``;
const NEW_GLYPH = `        glyph: OFFICE_NOUN_CC0.cardSvg`;

const OLD_CHARACTER = `        // 3D Extruded Head Cube (Front + Top + Side)
        const h = 0.44, y0 = -0.22 + bob;
        drawPoly3D([[-h,y0-h,0.2],[h,y0-h,0.2],[h,y0+h,0.2],[-h,y0+h,0.2]], 'rgba(226,158,86,0.88)', 'rgba(255,248,232,0.55)', 1.4);
        drawPoly3D([[-h,y0-h,-0.25],[h,y0-h,-0.25],[h,y0-h,0.2],[-h,y0-h,0.2]], 'rgba(246,192,126,0.75)', 'rgba(255,248,232,0.4)', 1.2);
        // 3D Crimson Enamel Twin-Square Frame
        drawPoly3D([[-0.46,y0-0.14,0.26],[-0.06,y0-0.14,0.26],[-0.06,y0+0.14,0.26],[-0.46,y0+0.14,0.26]], 'rgba(196,74,52,0.92)', '#fff8ec', 1.6);
        drawPoly3D([[0.06,y0-0.14,0.26],[0.46,y0-0.14,0.26],[0.46,y0+0.14,0.26],[0.06,y0+0.14,0.26]], 'rgba(196,74,52,0.92)', '#fff8ec', 1.6);`;

const NEW_CHARACTER = `        // Pixel-for-Pixel 3D Extruded Whole Office Noun (32x32 official CC0 parts, Day 278)
        (() => {
          const N = OFFICE_NOUN_CC0;
          const px = 0.035;
          const yTop = -1.00 + bob;
          const zFront = -0.12;
          const zBack = 0.12;
          const yaw = state.camX * 0.36;
          const pitch = state.camY * 0.28;
          const cx = Math.cos(yaw), sx = Math.sin(yaw);
          const cy = Math.cos(pitch), sy = Math.sin(pitch);
          const fov = Math.min(W, H) * 0.92;
          const halfW = W * 0.5, halfH = H * 0.5;
          // Exact camera eye in world space (inverse of project3D)
          const eyeX = -3.2 * cy * sx;
          const eyeY = -3.2 * sy;
          const eyeZ = -3.2 * cy * cx;
          const cxCol = eyeX / px + 16;
          const cyRow = (eyeY - yTop) / px;

          const pfX = N.pfX, pfY = N.pfY, pbX = N.pbX, pbY = N.pbY;
          const stride = N.size + 1;
          for (let r = N.minR; r <= N.maxR + 1; r++) {
            const wy = yTop + r * px;
            const wyCy = wy * cy, wySy = wy * sy;
            const rowBase = r * stride;
            for (let c = N.minC; c <= N.maxC + 1; c++) {
              const wx = (c - 16) * px;
              const wxCx = wx * cx, wxSx = wx * sx;
              const rxF = wxCx - zFront * sx;
              const rz1F = wxSx + zFront * cx;
              const rzF = wySy + rz1F * cy + 3.2;
              const sF = fov / rzF;
              const vi = rowBase + c;
              pfX[vi] = halfW + rxF * sF;
              pfY[vi] = halfH + (wyCy - rz1F * sy) * sF;
              const rxB = wxCx - zBack * sx;
              const rz1B = wxSx + zBack * cx;
              const rzB = wySy + rz1B * cy + 3.2;
              const sB = fov / rzB;
              pbX[vi] = halfW + rxB * sB;
              pbY[vi] = halfH + (wyCy - rz1B * sy) * sB;
            }
          }

          // Exact topological painter's order along Y (farthest from camera eye first)
          const rowOrder = N.rowOrder;
          let rowCount = 0;
          const splitR = Math.max(N.minR - 1, Math.min(N.maxR, Math.floor(cyRow)));
          for (let r = N.minR; r <= splitR; r++) rowOrder[rowCount++] = r;
          for (let r = N.maxR; r > splitR; r--) rowOrder[rowCount++] = r;

          const fillQuad = (x0, y0, x1, y1, x2, y2, x3, y3, col) => {
            fx.fillStyle = col;
            fx.beginPath();
            fx.moveTo(x0, y0);
            fx.lineTo(x1, y1);
            fx.lineTo(x2, y2);
            fx.lineTo(x3, y3);
            fx.closePath();
            fx.fill();
          };

          const drawFront = eyeZ < zFront;
          const drawBack = eyeZ > zBack;
          const drawSeg = (seg, r, rTop, rBot, rowPadDown) => {
            if (drawBack) {
              for (let i = 0; i < seg.frontRuns.length; i++) {
                const run = seg.frontRuns[i];
                const v00 = rTop + run.x0, v10 = rTop + run.x1, v01 = rBot + run.x0, v11 = rBot + run.x1;
                fillQuad(pbX[v00], pbY[v00], pbX[v10], pbY[v10], pbX[v11], pbY[v11], pbX[v01], pbY[v01], run.sh.back);
              }
            }
            if (cxCol < seg.start) {
              const v0 = rTop + seg.start, v1 = rBot + seg.start;
              fillQuad(pfX[v0], pfY[v0], pbX[v0], pbY[v0], pbX[v1], pbY[v1], pfX[v1], pfY[v1], seg.leftCol);
            } else if (cxCol > seg.end) {
              const v0 = rTop + seg.end, v1 = rBot + seg.end;
              fillQuad(pfX[v0], pfY[v0], pbX[v0], pbY[v0], pbX[v1], pbY[v1], pfX[v1], pfY[v1], seg.rightCol);
            }
            if (cyRow < r && seg.topRuns.length) {
              for (let i = 0; i < seg.topRuns.length; i++) {
                const tr = seg.topRuns[i];
                const v0 = rTop + tr.x0, v1 = rTop + tr.x1;
                fillQuad(pfX[v0], pfY[v0], pfX[v1], pfY[v1], pbX[v1], pbY[v1], pbX[v0], pbY[v0], tr.col);
              }
            } else if (cyRow > r + 1 && seg.botRuns.length) {
              for (let i = 0; i < seg.botRuns.length; i++) {
                const br = seg.botRuns[i];
                const v0 = rBot + br.x0, v1 = rBot + br.x1;
                fillQuad(pfX[v0], pfY[v0], pfX[v1], pfY[v1], pbX[v1], pbY[v1], pbX[v0], pbY[v0], br.col);
              }
            }
            if (drawFront) {
              const runs = seg.frontRuns;
              for (let i = 0; i < runs.length; i++) {
                const run = runs[i];
                const v00 = rTop + run.x0, v10 = rTop + run.x1, v01 = rBot + run.x0, v11 = rBot + run.x1;
                let x00 = pfX[v00], y00 = pfY[v00], x10 = pfX[v10], y10 = pfY[v10];
                let x11 = pfX[v11], y11 = pfY[v11], x01 = pfX[v01], y01 = pfY[v01];
                // Pad strictly toward adjacent runs drawn later (zero seams, crisp outer silhouette)
                if (i < runs.length - 1) {
                  const dx = x10 - x00, dy = y10 - y00, inv = 0.55 / (Math.hypot(dx, dy) || 1);
                  x10 += dx * inv; y10 += dy * inv; x11 += dx * inv; y11 += dy * inv;
                }
                if (rowPadDown && run.padDn) {
                  const dx = x01 - x00, dy = y01 - y00, inv = 0.55 / (Math.hypot(dx, dy) || 1);
                  x01 += dx * inv; y01 += dy * inv; x11 += dx * inv; y11 += dy * inv;
                } else if (!rowPadDown && run.padUp) {
                  const dx = x00 - x01, dy = y00 - y01, inv = 0.55 / (Math.hypot(dx, dy) || 1);
                  x00 += dx * inv; y00 += dy * inv; x10 += dx * inv; y10 += dy * inv;
                }
                fillQuad(x00, y00, x10, y10, x11, y11, x01, y01, run.sh.front);
              }
            }
          };

          for (let ri = 0; ri < rowCount; ri++) {
            const r = rowOrder[ri];
            const segs = N.rowSegs[r];
            if (!segs.length) continue;
            const rTop = r * stride, rBot = (r + 1) * stride;
            const rowPadDown = r <= splitR;
            // Topological X order across segments on row r: left-of-eye ascending, right-of-eye descending, center last
            let centerSeg = null;
            for (let i = 0; i < segs.length; i++) {
              const s = segs[i];
              if (s.end <= cxCol) drawSeg(s, r, rTop, rBot, rowPadDown);
              else if (s.start <= cxCol && cxCol < s.end) centerSeg = s;
            }
            for (let i = segs.length - 1; i >= 0; i--) {
              const s = segs[i];
              if (s.start > cxCol) drawSeg(s, r, rTop, rBot, rowPadDown);
            }
            if (centerSeg) drawSeg(centerSeg, r, rTop, rBot, rowPadDown);
          }
        })();`;

export function applyOfficeNoun3D(html) {
  if (html.includes('const OFFICE_NOUN_CC0 = (() => {')) {
    return html; // already applied
  }
  const replacements = [
    ['CSS .vp-center', CSS_ANCHOR, CSS_REPLACEMENT],
    ['OFFICE_NOUN_CC0 helper', ROOMS_ANCHOR, OFFICE_NOUN_HELPER],
    ['Office Noun card glyph', OLD_GLYPH, NEW_GLYPH],
    ['Office Noun 3D character', OLD_CHARACTER, NEW_CHARACTER],
  ];
  let out = html;
  for (const [label, target, repl] of replacements) {
    const idx = out.indexOf(target);
    if (idx === -1) throw new Error(`Anchor not found: ${label}`);
    if (out.indexOf(target, idx + 1) !== -1) throw new Error(`Anchor matched more than once: ${label}`);
    out = out.slice(0, idx) + repl + out.slice(idx + target.length);
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [, , inFile, outFile] = process.argv;
  if (!inFile || !outFile) {
    console.error('Usage: node apply.mjs <input-field-v2.html> <output-field-v2.html>');
    process.exit(1);
  }
  const src = fs.readFileSync(inFile, 'utf8');
  const patched = applyOfficeNoun3D(src);
  fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
  fs.writeFileSync(outFile, patched, 'utf8');
  console.log(`Patched ${inFile} -> ${outFile} (${Buffer.byteLength(src)} -> ${Buffer.byteLength(patched)} bytes)`);
}
