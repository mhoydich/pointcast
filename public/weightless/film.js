/* weightless, for someone. pointcast.xyz/for/
 * The first part is Tone Bloom's Field Edition, by Antigravity (docs/loom/tone-bloom-office-noun-3d, PR 2387): the mist, the sound engine,
 * the rooms and the Noun. Changed here: the mist takes a night-to-morning grade, the desk orbs light when they sound, and the Noun can travel.
 * The second part, from "weightless, for someone" down, turns a name into the tune and runs the film. The Noun is CC0. */
(() => {
'use strict';
function refreshShareBox() {}
function showWhisper() {}
    const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

    // Official CC0 32x32 Office Noun (Day 278 via officenoun.xyz/office-noun.js · @nouns/assets CC0)
    const nounFrom = (PALETTE, PARTS) => {
      const SIZE = 32;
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
          if (col) svgRects += `<rect x="${c}" y="${r}" width="${end - c}" height="1" fill="${col}"/>`;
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
      const cardSvg = `<svg viewBox="0 0 32 32" width="96" height="96" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Office Noun: coffee mug head, red glasses, blue body, purple tie">${svgRects}</svg>`;
      const V = (SIZE + 1) * (SIZE + 1);
      return {
        size: SIZE, day: 278, grid, rowSegs, minC, maxC, minR, maxR, cardSvg,
        pfX: new Float32Array(V), pfY: new Float32Array(V),
        pbX: new Float32Array(V), pbY: new Float32Array(V),
        rowOrder: new Int8Array(SIZE)
      };
    };
    const OFFICE_NOUN_CC0 = nounFrom({"2":"#ffffff","7":"#5648ed","36":"#000000","37":"#f3322c","56":"#e8705b","76":"#e5e5de","111":"#ab36be","112":"#adc8cc","128":"#eff2fa"}, ["0x0015171f093a0701000d0701000d0701000d0701000d0701000d0701000d0701000b07","0x0015121f0e046f014c026f024c026f024c026f024c026f024c026f024c026f024c026f024c026f024c026f024c026f014c","0x00031b140209000680020001800e0003800400018003000280010001800900018002000380030003800e000280010001802a001602030001020170014c1102014c010201000102014c01020170014c1102014c0302010001020170024c1002014c0202020001020170024c1002014c0202020001020170024c1002014c0302010001020170024c1002014c010201000102014c01020170024c120202000102014c01020170014c1102050001020170014c1102060001020170014c040204380402014c0202080001020170014c040202380402014c02020a0001020170024c0602024c02020400","0x000b17100703000625010006250300012502020224012501000125020202240525020202240325020202240225020001250202022401250100012502020224022502000125020202240125010001250202022401250300062501000625"]);
    const ROOMS = [
      {
        id: 'crickets', num: '11', flight: 2, name: 'Night Crickets', tag3d: '3D Night Drift',
        tagline: 'Lights drift in the dark. Tap anywhere for a soft, ringing note.',
        actionLabel: 'Drift', duration: 195, keyLabel: 'D Maj9', voice: 'cricket',
        scale: [50,52,54,57,59,61,62,64,66,69,71,74],
        chords: [[50,57,61,64],[59,66,69,73],[55,62,66,69],[50,57,62,66]],
        cA: [0.04,0.09,0.08], cB: [0.14,0.28,0.22], cC: [0.86,0.92,0.44],
        cardGrad: 'linear-gradient(135deg,#0c1814,#254738)', accent: '#dce872',
        glyph: `<svg viewBox="0 0 48 48" fill="none" stroke="#f3f9d6" stroke-width="1.6"><circle cx="16" cy="20" r="3" fill="#f3f9d6"/><circle cx="32" cy="14" r="2" fill="#f3f9d6"/><circle cx="28" cy="30" r="2.5" fill="#f3f9d6"/><path d="M16 20l16-6-4 16z" stroke-opacity="0.4"/></svg>`
      },
      {
        id: 'bells', num: '07', flight: 1, name: 'Bell Play', tag3d: '3D Pendulum Arc',
        tagline: 'Eight depth-staged metallic lookout bells swinging through volumetric pine mist.',
        actionLabel: 'Peal', duration: 180, keyLabel: 'G Lydian', voice: 'bell',
        scale: [55,57,59,61,62,64,66,67,71,74],
        chords: [[55,62,66,71],[57,64,69,73],[59,66,71,74],[55,62,67,71]],
        cA: [0.12,0.18,0.18], cB: [0.36,0.48,0.46], cC: [0.94,0.78,0.48],
        cardGrad: 'linear-gradient(135deg,#213231,#506e6a)', accent: '#e8c47e',
        glyph: `<svg viewBox="0 0 48 48" fill="none" stroke="#f7f4ec" stroke-width="1.6"><path d="M8 10h32M24 10v10"/><path d="M16 34h16l-3-14H19z"/></svg>`
      },
      {
        id: 'campfire', num: '09', flight: 2, name: 'Campfire', tag3d: '3D Ember Field',
        tagline: 'Stoke the fire for a warm note and a crackle over drifting 3D embers.',
        actionLabel: 'Stoke', duration: 165, keyLabel: 'G Maj9', voice: 'ember',
        scale: [55,57,59,62,64,66,67,69,71,74,76],
        chords: [[55,62,66,69],[60,67,71,74],[52,59,64,67],[55,62,67,71]],
        cA: [0.10,0.06,0.05], cB: [0.58,0.22,0.10], cC: [1.00,0.74,0.32],
        cardGrad: 'linear-gradient(135deg,#24120d,#9a3e1c)', accent: '#ff9d42',
        glyph: `<svg viewBox="0 0 48 48" fill="none" stroke="#fff3df" stroke-width="1.6"><path d="M24 8c7 8 10 14 10 21a10 10 0 1 1-20 0c0-7 3-13 10-21z"/></svg>`
      },
      {
        id: 'bowls', num: '02', flight: 1, name: 'Singing Bowls', tag3d: '3D Cymatics',
        tagline: 'Seven suspended bronze tori projecting living standing-wave interference.',
        actionLabel: 'Bath', duration: 210, keyLabel: 'F Lydian', voice: 'bowl',
        scale: [48,53,55,57,60,62,64,65,67,69,72],
        chords: [[48,55,60,64],[53,60,64,67],[50,57,62,65],[53,60,64,69]],
        cA: [0.16,0.11,0.07], cB: [0.58,0.39,0.20], cC: [0.98,0.86,0.58],
        cardGrad: 'linear-gradient(135deg,#332214,#8a6030)', accent: '#f3c674',
        glyph: `<svg viewBox="0 0 48 48" fill="none" stroke="#fff6e2" stroke-width="1.6"><circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="10" stroke-dasharray="3 3"/><circle cx="24" cy="24" r="4"/></svg>`
      },
      {
        id: 'office-noun', num: '03', flight: 1, name: 'Office Noun', tag3d: '3D Isometric Desk',
        tagline: 'Extruded 3D desk companion, floating glass keys, pine skylight, and 5pm clock out.',
        actionLabel: 'Clock Out', duration: 150, keyLabel: 'C Maj9', voice: 'press',
        scale: [48,50,52,55,57,60,62,64,67,71,72],
        chords: [[48,55,59,62],[53,60,64,67],[57,64,67,71],[48,55,60,64]],
        cA: [0.09,0.16,0.13], cB: [0.24,0.42,0.35], cC: [0.89,0.56,0.28],
        cardGrad: 'linear-gradient(135deg,#182b23,#3d6352)', accent: '#e69d4c',
        glyph: OFFICE_NOUN_CC0.cardSvg
      },
      {
        id: 'sunbreak', num: '08', flight: 1, name: 'Sunbreak', tag3d: '3D Solar Prism',
        tagline: 'Refracting 3D glass prism octahedron floating over liquid sunlit Pacific waves.',
        actionLabel: 'Sunburst', duration: 200, keyLabel: 'F Lydian', voice: 'sunbreak',
        scale: [53,55,57,59,60,62,64,65,67,69,72,76],
        chords: [[53,60,64,67],[55,62,67,71],[57,64,67,72],[53,60,64,69]],
        cA: [0.22,0.34,0.44], cB: [0.88,0.56,0.32], cC: [1.00,0.88,0.58],
        cardGrad: 'linear-gradient(135deg,#35657d,#d98643)', accent: '#ffd47a',
        glyph: `<svg viewBox="0 0 48 48" fill="none" stroke="#fffaf0" stroke-width="1.6"><polygon points="24,6 40,24 24,42 8,24"/><line x1="8" y1="24" x2="40" y2="24"/></svg>`
      },
      {
        id: 'rain', num: '01', flight: 1, name: 'Cedar Rain', tag3d: '3D Rain & Caustics',
        tagline: 'Volumetric pine mist, refractive glass droplets, and mirrored deck rings.',
        actionLabel: 'Thunder', duration: 180, keyLabel: 'D Maj9', voice: 'raindrop',
        scale: [50,52,54,57,59,61,62,64,66,69,71,74],
        chords: [[50,57,61,64],[55,62,66,69],[59,66,69,73],[57,64,69,74]],
        cA: [0.06,0.14,0.13], cB: [0.22,0.44,0.40], cC: [0.95,0.74,0.44],
        cardGrad: 'linear-gradient(135deg,#122421,#2c524b)', accent: '#7cd0b5'
      },
      {
        id: 'nouns-money', num: '04', flight: 1, name: 'Nouns Money', tag3d: '3D Foil Monolith',
        tagline: 'Rotating holographic copper-foil banknote monolith & kinetic serial stamps.',
        actionLabel: 'Mint', duration: 140, keyLabel: 'G Pent', voice: 'press',
        scale: [55,57,59,62,64,67,69,71,74,76,79],
        chords: [[55,62,67,71],[60,67,71,74],[57,64,69,74],[55,62,66,71]],
        cA: [0.06,0.16,0.11], cB: [0.18,0.44,0.31], cC: [0.90,0.68,0.34],
        cardGrad: 'linear-gradient(135deg,#102c1e,#2b6446)', accent: '#6fd09b'
      },
      {
        id: 'subway', num: '05', flight: 1, name: 'Subway Sounds', tag3d: '3D Tunnel Warp',
        tagline: 'Rushing 3D vanishing-point ceramic arches, golden speed ribbons, and door chimes.',
        actionLabel: 'Chime', duration: 165, keyLabel: 'Eb Maj9', voice: 'rail',
        scale: [51,53,55,58,60,62,63,65,67,70,72],
        chords: [[51,58,62,65],[56,63,67,70],[58,65,70,74],[51,58,63,67]],
        cA: [0.08,0.10,0.13], cB: [0.22,0.28,0.36], cC: [0.92,0.62,0.30],
        cardGrad: 'linear-gradient(135deg,#181f27,#415163)', accent: '#e89d4e'
      },
      {
        id: 'kitchen', num: '06', flight: 1, name: 'Kitchen Sounds', tag3d: '3D Sunlit Gallery',
        tagline: 'Orbiting copper, glass, and stoneware spheres bathed in volumetric morning sun.',
        actionLabel: 'Breakfast', duration: 150, keyLabel: 'A Maj9', voice: 'kitchen',
        scale: [57,59,61,64,66,68,69,71,73,76],
        chords: [[57,64,68,71],[62,69,73,76],[64,71,76,78],[57,64,69,73]],
        cA: [0.26,0.14,0.09], cB: [0.68,0.41,0.24], cC: [0.99,0.88,0.68],
        cardGrad: 'linear-gradient(135deg,#5a2c1b,#b46738)', accent: '#f6ba7a'
      },
      {
        id: 'ferry', num: '10', flight: 2, name: 'Ferry Crossing', tag3d: '3D Puget Horizon',
        tagline: 'Sound a low foghorn across misty Puget Sound swells and floating light.',
        actionLabel: 'Foghorn', duration: 180, keyLabel: 'Eb Maj9', voice: 'foghorn',
        scale: [51,53,55,58,60,62,63,65,67,70,72],
        chords: [[51,58,62,65],[56,63,67,70],[53,60,65,67],[51,58,63,67]],
        cA: [0.08,0.16,0.20], cB: [0.24,0.44,0.50], cC: [0.85,0.92,0.92],
        cardGrad: 'linear-gradient(135deg,#13272f,#3e6e7a)', accent: '#8cd1de'
      },
      {
        id: 'record-shop', num: '12', flight: 2, name: 'Record Shop', tag3d: '3D Vinyl Platter',
        tagline: 'Flip the 3D obsidian record for a warm jazz chord and a little hiss.',
        actionLabel: 'Flip Side', duration: 170, keyLabel: 'F Maj9', voice: 'vinyl',
        scale: [53,55,57,60,62,64,65,67,69,72,74],
        chords: [[53,60,64,67],[50,57,60,64],[55,62,65,69],[53,60,64,69]],
        cA: [0.12,0.09,0.07], cB: [0.42,0.27,0.18], cC: [0.92,0.74,0.48],
        cardGrad: 'linear-gradient(135deg,#221914,#6a452e)', accent: '#ebb063'
      }
    ];
    const PACES = {
      float:  { label: 'Float',  autoMs: 4200, dragMs: 145, mult: 0.72 },
      flow:   { label: 'Flow',   autoMs: 2700, dragMs: 100, mult: 1.00 },
      bright: { label: 'Bright', autoMs: 1800, dragMs: 72,  mult: 1.32 },
      spark:  { label: 'Spark',  autoMs: 1150, dragMs: 50,  mult: 1.60 }
    };

    const glCanvas = document.getElementById('glStage');
    const fxCanvas = document.getElementById('fxStage');
    const fx = fxCanvas.getContext('2d');

    const VERT_SRC = `#version 300 es
      in vec2 aPos;
      out vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const FRAG_SRC = `#version 300 es
      precision highp float;
      in vec2 vUv;
      out vec4 fragColor;

      uniform vec2 uRes;
      uniform float uTime;
      uniform float uEnergy;
      uniform vec3 uBands;    // low, mid, high
      uniform vec3 uColA;     // deep base
      uniform vec3 uColB;     // atmospheric mid
      uniform vec3 uColC;     // radiant highlight
      uniform vec2 uCam;      // parallax yaw/pitch
      uniform vec2 uTouch;    // last touch uv
      uniform float uPulse;   // touch ripple energy
      uniform float uCalm;
        uniform vec3 uGrade; uniform float uOver;    // 1.0 if reduced motion

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.04 + vec2(1.7, 9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float aspect = uRes.x / max(1.0, uRes.y);
        vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
        p += uCam * 0.14;

        float t = uTime * (uCalm > 0.5 ? 0.08 : 0.34);

        // Domain-warped organic liquid atmosphere
        vec2 q = vec2(
          fbm(p * 1.45 + vec2(t * 0.32, -t * 0.18)),
          fbm(p * 1.45 + vec2(-t * 0.22, t * 0.28) + 4.2)
        );
        vec2 r = vec2(
          fbm(p * 2.1 + 2.4 * q + vec2(1.7, 9.2) + t * 0.18),
          fbm(p * 2.1 + 2.4 * q + vec2(8.3, 2.8) - t * 0.14)
        );
        float f = fbm(p * 1.65 + 2.2 * r);

        // Subtle refractive caustic veins modulated by mid/high bands
        float caustics = pow(clamp(1.0 - abs(sin((p.x * 4.5 + r.x * 3.8 + t) * 1.5) * cos((p.y * 4.2 + r.y * 3.6 - t * 0.8) * 1.5)), 0.0, 1.0), 4.0);

        // Rich multi-stop atmospheric blend
        vec3 col = mix(uColA, uColB, smoothstep(0.16, 0.82, f + uv.y * 0.28));
        col = mix(col, uColC, smoothstep(0.56, 0.98, length(q) * 0.88 + uBands.x * 0.22));
        col += uColC * caustics * (0.12 + uBands.y * 0.34 + uBands.z * 0.22);

        // Volumetric sun/light core breathing with bass energy
        vec2 lightPos = vec2(sin(t * 0.4) * 0.22, 0.12 + cos(t * 0.3) * 0.08) - uCam * 0.18;
        float distLight = length(p - lightPos);
        float glow = exp(-distLight * (2.3 - uBands.x * 0.7)) * (0.48 + uEnergy * 0.42);
        col += uColC * glow;

        // Interactive touch caustic shockwave on GPU
        vec2 tp = (uTouch - 0.5) * vec2(aspect, 1.0);
        float td = length(p - tp);
        float ring = exp(-abs(td - (1.0 - uPulse) * 0.85) * 18.0) * uPulse;
        col += mix(uColC, vec3(1.0, 0.98, 0.92), 0.5) * ring * 0.55;

        // Filmic ACES-like gentle tone curve + subtle vignette + organic film grain
        float vig = 1.0 - smoothstep(0.55, 1.48, length(p));
        col *= (0.72 + 0.28 * vig);
        col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
        float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.028;
        col += grain;

        vec3 night = clamp(col, 0.0, 1.0) * uGrade; vec3 lit = mix(2.0 * night * col, 1.0 - 2.0 * (1.0 - night) * (1.0 - col), step(0.5, night));
        col = mix(night, lit, uOver) * (1.0 - 0.30 * smoothstep(0.45, 1.25, length(p)));
        fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }
    `;

    class SpatialWebGL {
      constructor(canvas) {
        this.canvas = canvas;
        this.gl = null;
        this.prog = null;
        this.u = {};
        this.ok = false;
        try {
          const gl = canvas.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
          if (!gl) return;
          const vs = this._compile(gl, gl.VERTEX_SHADER, VERT_SRC);
          const fs = this._compile(gl, gl.FRAGMENT_SHADER, window.REEL ? FRAG_SRC.replace('fract(uTime) * 100.0) - 0.5) * 0.028', '0.0) - 0.5) * 0.008') : FRAG_SRC);
          const prog = gl.createProgram();
          gl.attachShader(prog, vs);
          gl.attachShader(prog, fs);
          gl.linkProgram(prog);
          if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, 'aPos');
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          ['uRes','uTime','uEnergy','uBands','uColA','uColB','uColC','uCam','uTouch','uPulse','uCalm'].forEach((name) => {
            this.u[name] = gl.getUniformLocation(prog, name);
          });
          this.gl = gl;
          this.prog = prog;
          this.ok = true;
        } catch (_) {}
      }

      _compile(gl, type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        return s;
      }

      resize(w, h, dpr) {
        // Render shader at crisp capped resolution for silky 60fps on mobile phones
        const scale = Math.min(dpr, 1.5);
        this.canvas.width = Math.max(1, Math.floor(w * scale));
        this.canvas.height = Math.max(1, Math.floor(h * scale));
        if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      }

      render(params) {
        if (!this.ok || !this.gl) return;
        const gl = this.gl;
        gl.uniform2f(this.u.uRes, this.canvas.width, this.canvas.height);
        gl.uniform1f(this.u.uTime, params.t);
        gl.uniform1f(this.u.uEnergy, params.energy);
        gl.uniform3f(this.u.uBands, params.low, params.mid, params.high);
        gl.uniform3fv(this.u.uColA, params.colA);
        gl.uniform3fv(this.u.uColB, params.colB);
        gl.uniform3fv(this.u.uColC, params.colC);
        gl.uniform2f(this.u.uCam, params.camX, params.camY);
        gl.uniform2f(this.u.uTouch, params.touchX, 1.0 - params.touchY);
        gl.uniform1f(this.u.uPulse, params.pulse);
        gl.uniform1f(this.u.uCalm, params.calm ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    }

    const gpu = new SpatialWebGL(glCanvas);

    /* =========================================================================
       4. PURE WEB AUDIO ENGINE (STUDIO REVERB + PING-PONG DELAY + ALL VOICES)
       ========================================================================= */
    class SpatialAudio {
      constructor() {
        this.ctx = null; this.bus = null; this.master = null; this.analyser = null;
        this.timeBuf = null; this.freqBuf = null; this.rev = null; this.del = null;
        this.noiseBuf = null; this.amb = null; this.hold = null;
        this.ready = false; this.muted = false; this.volume = 0.78;
        this.energy = 0; this.bands = { low: 0, mid: 0, high: 0 };
      }

      unlock() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        if (!this.ctx) {
          this.ctx = new AC();
          this.bus = this.ctx.createGain(); this.bus.gain.value = 0.85;
          const warm = this.ctx.createBiquadFilter(); warm.type = 'lowshelf'; warm.frequency.value = 170; warm.gain.value = 2.5;
          const comp = this.ctx.createDynamicsCompressor(); comp.threshold.value = -15; comp.ratio.value = 3.2;
          this.analyser = this.ctx.createAnalyser(); this.analyser.fftSize = 256; this.analyser.smoothingTimeConstant = 0.82;
          this.timeBuf = new Uint8Array(this.analyser.frequencyBinCount);
          this.freqBuf = new Uint8Array(this.analyser.frequencyBinCount);
          this.master = this.ctx.createGain(); this.master.gain.value = this.muted ? 0 : this.volume;

          this.bus.connect(warm); warm.connect(comp); comp.connect(this.analyser);
          this.analyser.connect(this.master); this.master.connect(this.ctx.destination);

          // 3.6s Stereo Hall Reverb
          const conv = this.ctx.createConvolver();
          const sr = this.ctx.sampleRate, len = Math.floor(sr * 3.6);
          const ir = this.ctx.createBuffer(2, len, sr);
          for (let ch = 0; ch < 2; ch++) {
            const d = ir.getChannelData(ch); let lp = 0;
            for (let i = 0; i < len; i++) {
              const t = i / len;
              lp += ((Math.random() * 2 - 1) - lp) * (0.18 + 0.34 * (1 - t));
              d[i] = lp * Math.pow(1 - t, 2.5) * (1 - Math.exp(-i / (sr * 0.015)));
            }
          }
          conv.buffer = ir;
          this.rev = this.ctx.createGain(); this.rev.gain.value = 0.56;
          this.rev.connect(conv); conv.connect(this.bus);

          // Ping-Pong Delay
          this.del = this.ctx.createGain(); this.del.gain.value = 0.24;
          const dL = this.ctx.createDelay(1), dR = this.ctx.createDelay(1);
          dL.delayTime.value = 0.32; dR.delayTime.value = 0.48;
          const fL = this.ctx.createGain(); fL.gain.value = 0.3;
          const fR = this.ctx.createGain(); fR.gain.value = 0.28;
          const pL = this.ctx.createStereoPanner(); pL.pan.value = -0.6;
          const pR = this.ctx.createStereoPanner(); pR.pan.value = 0.6;
          const lpf = this.ctx.createBiquadFilter(); lpf.type = 'lowpass'; lpf.frequency.value = 2300;
          this.del.connect(dL); dL.connect(lpf); lpf.connect(pL); pL.connect(this.bus);
          lpf.connect(fL); fL.connect(dR); dR.connect(pR); pR.connect(this.bus); dR.connect(fR); fR.connect(dL);

          // Pink noise buffer
          const nlen = Math.floor(sr * 3);
          this.noiseBuf = this.ctx.createBuffer(2, nlen, sr);
          for (let ch = 0; ch < 2; ch++) {
            const d = this.noiseBuf.getChannelData(ch); let b0=0,b1=0,b2=0;
            for (let i = 0; i < nlen; i++) {
              const w = Math.random()*2-1;
              b0=0.997*b0+w*0.029; b1=0.985*b1+w*0.032; b2=0.95*b2+w*0.048;
              d[i] = (b0+b1+b2+w*0.09)*0.85;
            }
          }
          this.ready = true;
        }
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        try {
          const s = this.ctx.createBufferSource(); s.buffer = this.ctx.createBuffer(1, 1, 22050);
          s.connect(this.ctx.destination); s.start(0);
        } catch (_) {}
        return true;
      }

      setMuted(m) { this.muted = !!m; if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.05); }
      setVolume(v) { this.volume = Math.max(0, Math.min(1, v)); if (this.master && !this.muted) this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05); }
      fadeHidden(h) { if (this.master && !this.muted) this.master.gain.setTargetAtTime(h ? 0 : this.volume, this.ctx.currentTime, 0.12); }

      sample() {
        if (!this.analyser || !this.ready || this.muted || this.ctx.state !== 'running') {
          this.energy *= 0.88; this.bands.low *= 0.88; this.bands.mid *= 0.88; this.bands.high *= 0.88;
          return this.energy;
        }
        this.analyser.getByteTimeDomainData(this.timeBuf);
        this.analyser.getByteFrequencyData(this.freqBuf);
        let s = 0;
        for (let i = 0; i < this.timeBuf.length; i++) { const v = (this.timeBuf[i]-128)/128; s += v*v; }
        this.energy = this.energy * 0.76 + Math.min(1, Math.sqrt(s / this.timeBuf.length) * 4.4) * 0.24;
        const avg = (a, b) => { let t=0; for (let i=a; i<b && i<this.freqBuf.length; i++) t += this.freqBuf[i]; return t / Math.max(1, (b-a)*255); };
        this.bands.low = this.bands.low*0.8 + avg(1,6)*0.2;
        this.bands.mid = this.bands.mid*0.8 + avg(6,28)*0.2;
        this.bands.high = this.bands.high*0.8 + avg(28,72)*0.2;
        return this.energy;
      }

      stopAmbient() {
        if (!this.amb || !this.ctx) return;
        const a = this.amb; this.amb = null;
        try {
          a.g.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.16);
          setTimeout(() => { try { a.src.stop(); } catch (_) {} }, 600);
        } catch (_) {}
      }

      startAmbient(roomId) {
        this.stopAmbient();
        if (!this.ready || !this.ctx) return;
        const cfgs = {
          rain: { type: 'bandpass', freq: 1180, q: 0.55, vol: 0.13 },
          'office-noun': { type: 'bandpass', freq: 520, q: 1.5, vol: 0.045 },
          subway: { type: 'lowpass', freq: 270, q: 0.8, vol: 0.10 },
          kitchen: { type: 'bandpass', freq: 1900, q: 2.2, vol: 0.032 },
          campfire: { type: 'lowpass', freq: 380, q: 0.9, vol: 0.11 },
          ferry: { type: 'lowpass', freq: 520, q: 0.8, vol: 0.11 },
          crickets: { type: 'bandpass', freq: 3400, q: 3.0, vol: 0.026 },
          'record-shop': { type: 'highpass', freq: 2600, q: 0.8, vol: 0.022 }
        };
        const cfg = cfgs[roomId];
        if (!cfg) return;
        const now = this.ctx.currentTime;
        const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
        const f = this.ctx.createBiquadFilter(); f.type = cfg.type; f.frequency.value = cfg.freq; f.Q.value = cfg.q;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(cfg.vol, now + 1.0);
        src.connect(f); f.connect(g); g.connect(this.bus); src.start(now);
        this.amb = { src, f, g };
      }

      play(type, midi, { pan = 0, vel = 0.65, bright = 0.65 } = {}) {
        if (!this.ready || this.muted) return;
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        const now = this.ctx.currentTime, freq = mtof(midi);
        const panner = this.ctx.createStereoPanner(); panner.pan.value = Math.max(-0.85, Math.min(0.85, pan));
        panner.connect(this.bus);
        const rt = this.ctx.createGain(); rt.gain.value = (type==='bowl'||type==='bell'||type==='foghorn') ? 0.92 : 0.60;
        panner.connect(rt); rt.connect(this.rev);
        const dt = this.ctx.createGain(); dt.gain.value = 0.26; panner.connect(dt); dt.connect(this.del);

        if (type === 'bowl' || type === 'bell') {
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(vel * 0.24, now + (type==='bowl'?0.05:0.006));
          g.gain.exponentialRampToValueAtTime(0.0001, now + 5.2);
          const parts = type==='bowl' ? [[1,0.58],[1.004,0.52],[2.756,0.16],[5.404,0.05]] : [[1,0.52],[2,0.26],[2.756,0.18],[4.07,0.09]];
          parts.forEach(([r,a], idx) => {
            const o = this.ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq * r;
            const pg = this.ctx.createGain(); pg.gain.setValueAtTime(a, now); pg.gain.exponentialRampToValueAtTime(0.0005, now + 4.8/(idx+1));
            o.connect(pg); pg.connect(g); o.start(now); o.stop(now + 5.3);
          });
          g.connect(panner);
        } else if (type === 'foghorn') {
          const g = this.ctx.createGain(); const lp = this.ctx.createBiquadFilter();
          lp.type='lowpass'; lp.frequency.setValueAtTime(340+bright*650, now); lp.frequency.exponentialRampToValueAtTime(220, now+3.6);
          g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(vel*0.19, now+0.4); g.gain.exponentialRampToValueAtTime(0.0001, now+3.8);
          [0.5, 1, 1.004].forEach((m, i) => {
            const o = this.ctx.createOscillator(); o.type = i===0 ? 'sawtooth' : 'triangle'; o.frequency.value = freq*m;
            const og = this.ctx.createGain(); og.gain.value = i===0 ? 0.34 : 0.42;
            o.connect(og); og.connect(lp); o.start(now); o.stop(now+3.9);
          });
          lp.connect(g); g.connect(panner);
        } else if (type === 'press' || type === 'rail' || type === 'ember') {
          const pop = this.ctx.createBufferSource(); pop.buffer = this.noiseBuf;
          const pf = this.ctx.createBiquadFilter(); pf.type='bandpass'; pf.frequency.value = type==='rail' ? 760 : 2100; pf.Q.value = 2.8;
          const pg = this.ctx.createGain(); pg.gain.setValueAtTime(vel*0.28, now); pg.gain.exponentialRampToValueAtTime(0.0001, now+0.055);
          pop.connect(pf); pf.connect(pg); pg.connect(panner); pop.start(now); pop.stop(now+0.07);

          const g = this.ctx.createGain();
          g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(vel*0.23, now+0.012); g.gain.exponentialRampToValueAtTime(0.0001, now+2.4);
          const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
          o1.type='triangle'; o2.type='sine'; o1.frequency.value=freq; o2.frequency.value=freq*2.002;
          const g2 = this.ctx.createGain(); g2.gain.value = 0.24;
          o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(panner);
          o1.start(now); o2.start(now); o1.stop(now+2.5); o2.stop(now+2.5);
        } else {
          // Warm glass/felt/harp/vinyl harmonic voice
          const g = this.ctx.createGain(); const lp = this.ctx.createBiquadFilter();
          lp.type='lowpass'; lp.frequency.setValueAtTime(900+bright*2600, now); lp.frequency.exponentialRampToValueAtTime(380, now+2.5);
          g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(vel*0.26, now+0.01); g.gain.exponentialRampToValueAtTime(0.0001, now+3.0);
          const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
          o1.type='triangle'; o2.type='sine';
          const mult = type==='raindrop' ? 2 : 1;
          o1.frequency.setValueAtTime(freq * (type==='raindrop'?1.2:1), now);
          if (type==='raindrop') o1.frequency.exponentialRampToValueAtTime(freq*2, now+0.04);
          o2.frequency.value = freq * 2.001 * mult * 0.5;
          const g2 = this.ctx.createGain(); g2.gain.value = 0.22;
          o1.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(g); g.connect(panner);
          o1.start(now); o2.start(now); o1.stop(now+3.1); o2.stop(now+3.1);
        }
      }

      chord(type, midis, vel = 0.48, spread = 0.08) {
        midis.forEach((m, i) => {
          const pan = ((i / Math.max(1, midis.length - 1)) - 0.5) * 1.15;
          setTimeout(() => this.play(type, m, { pan, vel, bright: 0.72 }), i * spread * 1000);
        });
      }

      startHold(midi, pan) {
        if (!this.ready || this.muted) return;
        this.stopHold();
        const now = this.ctx.currentTime, f = mtof(midi);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(0.16, now + 0.85);
        const p = this.ctx.createStereoPanner(); p.pan.value = Math.max(-0.8, Math.min(0.8, pan));
        const oscs = [0.5, 1, 1.004, 1.5].map((m, idx) => {
          const o = this.ctx.createOscillator(); o.type = idx===3?'triangle':'sine'; o.frequency.value = f*m;
          const og = this.ctx.createGain(); og.gain.value = idx===1?0.5:0.28;
          o.connect(og); og.connect(g); o.start(now); return o;
        });
        g.connect(p); p.connect(this.bus); p.connect(this.rev);
        this.hold = { oscs, g };
      }

      stopHold() {
        if (!this.hold || !this.ctx) return;
        const h = this.hold; this.hold = null;
        const now = this.ctx.currentTime;
        h.g.gain.cancelScheduledValues(now); h.g.gain.setValueAtTime(Math.max(0.001, h.g.gain.value), now);
        h.g.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
        h.oscs.forEach((o) => { try { o.stop(now + 0.85); } catch (_) {} });
      }
    }

    const audio = new SpatialAudio();

    /* =========================================================================
       5. TRUE 3D PERSPECTIVE CAMERA & SCULPTURE ENGINE
       ========================================================================= */
    const NOTE_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
    function midiToNoteName(m) {
      const n = Math.round(m);
      return `${NOTE_NAMES[((n % 12) + 12) % 12]}${Math.floor(n / 12) - 1}`;
    }

    const state = {
      inRoom: false,
      roomIdx: 7, // Start homepage ambient shader on Sunbreak warm dawn
      pace: 'flow',
      playing: true,
      autoConduct: true,
      openPlay: false,
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      parallax: true,
      elapsed: 0,
      finaleShown: false,
      dedication: '',
      touchCount: 0,
      seeds: [],
      chordStep: 0,
      lastAutoTs: 0,
      lastDragTs: 0,
      lastActivityTs: performance.now(),
      pointerDown: false,
      holdActive: false,
      holdX: 0.5,
      holdY: 0.5,
      holdStartedAt: 0,
      camTargetX: 0, camTargetY: 0,
      camX: 0, camY: 0,
      touchX: 0.5, touchY: 0.5,
      touchPulse: 0,
      curColA: [...ROOMS[0].cA], curColB: [...ROOMS[0].cB], curColC: [...ROOMS[0].cC],
      particles3D: [],
      rings3D: [],
      noteLabels: [],
      vinylSide: 'A',
      vinylAngle: 0,
      officeNod: 0,
      bells: Array.from({ length: 8 }, (_, i) => ({ ang: 0, vel: 0, glow: 0, z: -0.6 + (i / 7) * 1.4 }))
    };

    let W = window.innerWidth, H = window.innerHeight, DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      gpu.resize(W, H, DPR);
      fxCanvas.width = Math.floor(W * DPR);
      fxCanvas.height = Math.floor(H * DPR);
      fx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    window.addEventListener('resize', resize);
    resize();

    // Seed ambient 3D particles
    for (let i = 0; i < 65; i++) {
      state.particles3D.push({
        x: (Math.random() - 0.5) * 3.2,
        y: (Math.random() - 0.5) * 2.2,
        z: 0.4 + Math.random() * 3.6,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -(0.08 + Math.random() * 0.24),
        vz: (Math.random() - 0.5) * 0.18,
        r: 1.5 + Math.random() * 3.5,
        phase: Math.random() * 6.28
      });
    }

    // 3D Projection Helper (True Perspective + Camera Parallax Rotation)
    function project3D(x, y, z) {
      const yaw = state.camX * 0.36;
      const pitch = state.camY * 0.28;
      // Rotate Y (yaw)
      const cx = Math.cos(yaw), sx = Math.sin(yaw);
      const rx = x * cx - z * sx;
      const rz1 = x * sx + z * cx;
      // Rotate X (pitch)
      const cy = Math.cos(pitch), sy = Math.sin(pitch);
      const ry = y * cy - rz1 * sy;
      const rz = y * sy + rz1 * cy + 3.2;
      if (rz <= 0.2) return null;
      const fov = Math.min(W, H) * 0.92;
      const scale = fov / rz;
      return { x: W * 0.5 + rx * scale, y: H * 0.5 + ry * scale, s: scale, z: rz };
    }

    function drawPoly3D(pts3, fill, stroke, lineW = 1.4) {
      const pts = pts3.map((p) => project3D(p[0], p[1], p[2])).filter(Boolean);
      if (pts.length < 3) return;
      fx.beginPath();
      pts.forEach((p, i) => (i === 0 ? fx.moveTo(p.x, p.y) : fx.lineTo(p.x, p.y)));
      fx.closePath();
      if (fill) { fx.fillStyle = fill; fx.fill(); }
      if (stroke) { fx.strokeStyle = stroke; fx.lineWidth = lineW; fx.stroke(); }
    }

    function currentRoom() { return ROOMS[state.roomIdx]; }

    function triggerAt(nx, ny, { isUser = true, vel = 0.72, forceMidi = null } = {}) {
      const room = currentRoom();
      state.touchX = nx; state.touchY = ny; state.touchPulse = 1.0;
      const scale = room.scale;
      const midi = forceMidi || scale[Math.min(scale.length - 1, Math.floor((nx * 0.72 + (1 - ny) * 0.28) * scale.length))];
      const pan = (nx - 0.5) * 1.5;
      const bright = Math.max(0.15, Math.min(1, 1 - ny * 0.85));
      audio.play(room.voice, midi, { pan, vel, bright });

      // Spawn 3D spatial ripple ring in world coordinates
      const wx = (nx - 0.5) * 2.4;
      const wy = (ny - 0.5) * 1.5;
      state.rings3D.push({ x: wx, y: wy, z: (Math.random() - 0.5) * 0.7, r: 0.06, maxR: 0.78 + vel * 0.35, age: 0, maxAge: 2.6, col: room.accent });
      if (state.rings3D.length > 26) state.rings3D.shift();

      if (room.id === 'office-noun') state.officeNod = 1;
      if (room.id === 'bells') {
        const bi = Math.min(7, Math.max(0, Math.floor(nx * 8)));
        state.bells[bi].vel += (Math.random() > 0.5 ? 1 : -1) * 3.4;
        state.bells[bi].glow = 1;
      }

      if (isUser) {
        if (navigator.vibrate) try { navigator.vibrate(7); } catch (_) {}
        state.touchCount++;
        state.lastActivityTs = performance.now();
        state.seeds.push({ nx, ny, midi });
        if (state.seeds.length > 8) state.seeds.shift();
        state.noteLabels.push({ x: nx * W, y: ny * H - 10, text: midiToNoteName(midi), age: 0, maxAge: 1.35 });
        if (state.noteLabels.length > 10) state.noteLabels.shift();
        if (state.touchCount >= 2 && typeof gestureCoach !== 'undefined' && gestureCoach) {
          gestureCoach.classList.remove('visible');
        }
        refreshShareBox();
      }
      return midi;
    }

    function triggerAction(isUser = true) {
      const room = currentRoom();
      const chord = room.chords[state.chordStep % room.chords.length];
      state.chordStep++;
      audio.chord(room.voice, chord, 0.50, 0.08);
      state.touchPulse = 1.0;
      if (room.id === 'record-shop') state.vinylSide = state.vinylSide === 'A' ? 'B' : 'A';
      if (room.id === 'office-noun') state.officeNod = 1;
      if (room.id === 'bells') state.bells.forEach((b, i) => setTimeout(() => { b.vel += (i%2?1:-1)*2.6; b.glow = 1; }, i*60));
      state.rings3D.push({ x: 0, y: 0, z: 0, r: 0.1, maxR: 1.55, age: 0, maxAge: 3.0, col: room.accent });
      if (isUser) showWhisper(room.id === 'record-shop' ? `Record Shop · Side ${state.vinylSide}` : `${room.name} · ${room.actionLabel}`);
    }

    function drawNoun(o) {
          const N = o.n;
          const px = 0.035;
          const yTop = o.yTop;
          const zFront = -0.12;
          const zBack = 0.12;
          const yaw = o.yaw;
          const pitch = o.pitch;
          const cx = Math.cos(yaw), sx = Math.sin(yaw);
          const cy = Math.cos(pitch), sy = Math.sin(pitch);
          const fov = o.fov;
          const halfW = o.hw, halfH = o.hh;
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
            o.c.fillStyle = col;
            o.c.beginPath();
            o.c.moveTo(x0, y0);
            o.c.lineTo(x1, y1);
            o.c.lineTo(x2, y2);
            o.c.lineTo(x3, y3);
            o.c.closePath();
            o.c.fill(); o.c.strokeStyle = col; o.c.lineWidth = 0.9; o.c.stroke();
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
    }
    function render3DWorld(room, dt, t, energy, bands) {
      fx.clearRect(0, 0, W, H);
      if (!state.inRoom) return;

      const rot = state.reducedMotion ? 0.3 : t * 0.42;

      if (room.id === 'sunbreak') {
        // Floating Refracting 3D Glass Octahedron Prism + Orbital Rings
        const s = 0.58 + energy * 0.18 + bands.low * 0.14;
        const c = Math.cos(rot), sn = Math.sin(rot);
        const verts = [
          [0, -s * 1.25, 0], [0, s * 1.25, 0],
          [s * c, 0, s * sn], [-s * sn, 0, s * c],
          [-s * c, 0, -s * sn], [s * sn, 0, -s * c]
        ];
        const faces = [[0,2,3],[0,3,4],[0,4,5],[0,5,2],[1,3,2],[1,4,3],[1,5,4],[1,2,5]];
        faces.forEach((f, i) => {
          const alpha = 0.12 + (i % 4) * 0.045 + bands.high * 0.14;
          drawPoly3D(f.map((k) => verts[k]), `rgba(255, 240, 200, ${alpha})`, 'rgba(255, 250, 232, 0.55)', 1.2);
        });
        // 3D Horizon Silk Ribbon Arcs
        for (let r = -2; r <= 2; r++) {
          fx.beginPath();
          let started = false;
          for (let i = -12; i <= 12; i++) {
            const x = i * 0.18;
            const y = 0.46 + r * 0.12 + Math.sin(x * 2.2 + t * 1.1 + r) * (0.04 + bands.mid * 0.08);
            const p = project3D(x, y, r * 0.28);
            if (p) { if (!started) { fx.moveTo(p.x, p.y); started = true; } else fx.lineTo(p.x, p.y); }
          }
          fx.strokeStyle = `rgba(255, 248, 224, ${0.28 + bands.mid * 0.35})`;
          fx.lineWidth = 1.4;
          fx.stroke();
        }
      } else if (room.id === 'bowls') {
        // 7 3D Perspective Singing Bowl Tori + Cymatics Standing Wave
        for (let i = 0; i < 7; i++) {
          const ang = (i / 7) * Math.PI * 2 + rot * 0.25;
          const bx = Math.cos(ang) * 0.92, bz = Math.sin(ang) * 0.72, by = 0.16 + Math.sin(t + i) * 0.04;
          const pr = project3D(bx, by, bz);
          if (!pr) continue;
          const r = 0.15 * pr.s * (1 + energy * 0.25);
          fx.save();
          fx.strokeStyle = `rgba(255, 232, 174, ${0.55 + bands.low * 0.35})`;
          fx.fillStyle = `rgba(218, 160, 78, 0.22)`;
          fx.lineWidth = 2.2;
          fx.beginPath();
          fx.ellipse(pr.x, pr.y, r, r * 0.44, 0, 0, Math.PI * 2);
          fx.fill(); fx.stroke();
          fx.restore();
        }
        // Central Cymatics Harmonic Interference Star
        fx.save();
        fx.beginPath();
        const cym = project3D(0, 0, 0);
        if (cym) {
          const R = Math.min(W, H) * (0.20 + energy * 0.08);
          for (let a = 0; a <= Math.PI * 2; a += 0.03) {
            const rr = R * (0.76 + 0.24 * Math.cos(6 * a + rot * 2) * Math.sin(4 * a - rot));
            const px = cym.x + Math.cos(a) * rr, py = cym.y + Math.sin(a) * rr * 0.72;
            if (a === 0) fx.moveTo(px, py); else fx.lineTo(px, py);
          }
          fx.closePath();
          fx.strokeStyle = `rgba(255, 245, 212, ${0.38 + bands.mid * 0.45})`;
          fx.lineWidth = 1.6;
          fx.stroke();
        }
        fx.restore();
      } else if (room.id === 'office-noun') {
        // 3D Isometric Cedar Desk + Extruded Geometric Companion Sculpture
        state.officeNod = Math.max(0, state.officeNod - dt * 2.4);
        const bob = -Math.sin(state.officeNod * Math.PI) * 0.12 - energy * 0.08;
        // Floating 3D Cedar Desk Plane
        drawPoly3D([[-1.25,0.45,-0.55],[1.25,0.45,-0.55],[1.35,0.45,0.65],[-1.35,0.45,0.65]], 'rgba(186,138,88,0.28)', 'rgba(255,245,225,0.42)', 1.5);
        // Pixel-for-Pixel 3D Extruded Whole Office Noun (32x32 official CC0 parts, Day 278)
        
        // 5 Hovering 3D Spatial Desk Nodes
        const labels = ['KEYS', 'COFFEE', 'STAMP', 'BELL', 'WINDOW'];
        labels.forEach((lbl, i) => {
          const x = -0.92 + (i / 4) * 1.84;
          const p = project3D(x, 0.36, 0.25);
          if (!p) return;
          const hit = (window.__hit || [])[i] || 0, or = Math.min(26, W * 0.05); fx.fillStyle = `rgba(255, 246, 222, ${0.16 + 0.62 * hit})`;
          fx.strokeStyle = `rgba(255, 248, 232, ${0.55 + 0.4 * hit})`;
          fx.lineWidth = 1.4;
          fx.beginPath(); fx.arc(p.x, p.y, or * (1 + 0.16 * hit), 0, Math.PI * 2); fx.fill(); fx.stroke();
          if (hit < 0.04) return; // the word shows only while its sound does
          fx.fillStyle = `rgba(42, 32, 54, ${Math.min(1, hit * 1.7)})`;
          fx.font = '500 ' + Math.max(15, Math.min(22, W * 0.017)).toFixed(1) + 'px Jost, sans-serif';
          fx.textAlign = 'center';
          fx.fillText(lbl.toLowerCase(), p.x, p.y + or + Math.max(20, or * 0.95));
        });
      } else if (room.id === 'nouns-money') {
        // 3D Rotating Holographic Foil Banknote Monolith
        const a = rot * 0.7;
        const w = 0.96, h = 0.56;
        const corners = [[-w,-h],[w,-h],[w,h],[-w,h]].map(([x,y]) => [x * Math.cos(a), y, x * Math.sin(a)]);
        drawPoly3D(corners, 'rgba(34, 88, 60, 0.42)', 'rgba(246, 212, 138, 0.85)', 2.2);
        const inner = [[-w*0.84,-h*0.8],[w*0.84,-h*0.8],[w*0.84,h*0.8],[-w*0.84,h*0.8]].map(([x,y]) => [x * Math.cos(a), y, x * Math.sin(a)]);
        drawPoly3D(inner, 'rgba(230, 168, 82, 0.12)', 'rgba(255, 244, 216, 0.48)', 1.1);
        // Floating 3D Geometric Emblem
        const p = project3D(0, 0, 0);
        if (p) {
          fx.strokeStyle = 'rgba(255, 246, 224, 0.85)';
          fx.lineWidth = 2;
          fx.beginPath(); fx.arc(p.x, p.y, 34 + energy * 16, 0, Math.PI * 2); fx.stroke();
        }
      } else if (room.id === 'subway') {
        // True 3D Vanishing-Point Ceramic Tunnel Arches Rushing in Z-Space
        const speed = state.reducedMotion ? 0 : (t * 1.45 * PACES[state.pace].mult);
        for (let i = 0; i < 10; i++) {
          const z = 3.2 - ((i * 0.42 + speed) % 4.2);
          const alpha = Math.max(0, Math.min(0.75, 1.0 - Math.abs(z) * 0.3));
          const pts = [];
          for (let k = 0; k <= 14; k++) {
            const ang = Math.PI + (k / 14) * Math.PI;
            pts.push([Math.cos(ang) * 1.35, Math.sin(ang) * 0.95 + 0.35, z]);
          }
          const proj = pts.map((pt) => project3D(pt[0], pt[1], pt[2])).filter(Boolean);
          if (proj.length > 2) {
            fx.beginPath();
            proj.forEach((pt, idx) => (idx === 0 ? fx.moveTo(pt.x, pt.y) : fx.lineTo(pt.x, pt.y)));
            fx.strokeStyle = i % 3 === 0 ? `rgba(232, 157, 78, ${alpha})` : `rgba(246, 238, 224, ${alpha * 0.55})`;
            fx.lineWidth = 2.0 + bands.mid * 2.2;
            fx.stroke();
          }
        }
      } else if (room.id === 'bells') {
        // 8 Depth-Staged 3D Swinging Metallic Bells
        for (let i = 0; i < 8; i++) {
          const b = state.bells[i];
          b.vel = (b.vel - 14 * Math.sin(b.ang) * dt) * Math.pow(0.42, dt);
          b.ang += b.vel * dt;
          b.glow = Math.max(0, b.glow - dt * 0.65);
          const x = -1.25 + (i / 7) * 2.5;
          const top = project3D(x, -0.82, b.z);
          const bot = project3D(x + Math.sin(b.ang) * 0.45, -0.82 + Math.cos(b.ang) * 0.92, b.z);
          if (!top || !bot) continue;
          fx.strokeStyle = 'rgba(255, 248, 232, 0.38)';
          fx.lineWidth = 1.4;
          fx.beginPath(); fx.moveTo(top.x, top.y); fx.lineTo(bot.x, bot.y); fx.stroke();
          const sz = Math.max(12, 0.085 * bot.s);
          fx.fillStyle = b.glow > 0.05 ? `rgba(255, 224, 148, ${0.55 + b.glow * 0.45})` : 'rgba(226, 188, 122, 0.65)';
          fx.strokeStyle = 'rgba(255, 250, 238, 0.72)';
          fx.beginPath();
          fx.moveTo(bot.x - sz * 0.45, bot.y - sz * 0.5);
          fx.lineTo(bot.x + sz * 0.45, bot.y - sz * 0.5);
          fx.lineTo(bot.x + sz * 0.85, bot.y + sz * 0.7);
          fx.lineTo(bot.x - sz * 0.85, bot.y + sz * 0.7);
          fx.closePath(); fx.fill(); fx.stroke();
        }
      } else if (room.id === 'record-shop') {
        // 3D Tilted Glossy Obsidian Vinyl Platter + Floating Audio Groove Rings
        if (!state.reducedMotion && state.playing) state.vinylAngle += dt * 1.15 * PACES[state.pace].mult;
        const c = project3D(0, 0.08, 0);
        if (c) {
          const rx = Math.min(W, H) * 0.34;
          const ry = rx * (0.48 + state.camY * 0.14);
          fx.save();
          fx.fillStyle = 'rgba(14, 13, 12, 0.82)';
          fx.strokeStyle = 'rgba(255, 240, 214, 0.34)';
          fx.lineWidth = 2;
          fx.beginPath(); fx.ellipse(c.x, c.y, rx, ry, 0, 0, Math.PI * 2); fx.fill(); fx.stroke();
          // Anisotropic rotating sheen wedges
          for (let k = 0; k < 5; k++) {
            const rr = rx * (0.42 + k * 0.11);
            fx.strokeStyle = `rgba(255, 234, 194, ${0.14 + bands.mid * 0.28})`;
            fx.lineWidth = 1.2;
            fx.beginPath(); fx.ellipse(c.x, c.y - k * 2 * energy, rr, rr * (ry / rx), 0, state.vinylAngle, state.vinylAngle + 1.2); fx.stroke();
          }
          fx.fillStyle = state.vinylSide === 'A' ? '#d87a38' : '#2f6a52';
          fx.beginPath(); fx.ellipse(c.x, c.y, rx * 0.32, ry * 0.32, 0, 0, Math.PI * 2); fx.fill();
          fx.fillStyle = '#fffaf0';
          fx.font = '600 11px ui-monospace, Menlo, monospace';
          fx.textAlign = 'center';
          fx.fillText(`SIDE ${state.vinylSide} · 33⅓`, c.x, c.y + 4);
          fx.restore();
        }
      } else {
        // Sculptural 3D Spatial Wireframe Core + Horizon Plane for Rain, Kitchen, Campfire, Ferry, Crickets
        const s = 0.48 + energy * 0.22;
        for (let ring = 0; ring < 3; ring++) {
          const pts = [];
          const a0 = rot * (ring % 2 === 0 ? 1 : -0.7) + ring;
          for (let k = 0; k < 28; k++) {
            const th = (k / 28) * Math.PI * 2;
            const x = Math.cos(th) * s * (1 + ring * 0.28);
            const y = Math.sin(th) * s * (ring === 0 ? 0.36 : 0.72);
            const z = Math.sin(th + a0) * 0.45;
            pts.push([x, y, z]);
          }
          const proj = pts.map((p) => project3D(p[0], p[1], p[2])).filter(Boolean);
          if (proj.length > 2) {
            fx.beginPath();
            proj.forEach((p, idx) => (idx === 0 ? fx.moveTo(p.x, p.y) : fx.lineTo(p.x, p.y)));
            fx.closePath();
            fx.strokeStyle = `rgba(255, 248, 232, ${0.24 + bands.mid * 0.35})`;
            fx.lineWidth = 1.4;
            fx.stroke();
          }
        }
      }

      // True 3D Depth-Sorted Floating Bokeh Particles
      for (const pt of state.particles3D) {
        if (!state.reducedMotion) {
          pt.y += (room.id === 'rain' ? Math.abs(pt.vy) * 2.4 : pt.vy) * dt * PACES[state.pace].mult;
          pt.x += pt.vx * dt;
          if (pt.y < -1.4) pt.y = 1.4;
          if (pt.y > 1.4) pt.y = -1.4;
          if (pt.x < -1.8) pt.x = 1.8;
          if (pt.x > 1.8) pt.x = -1.8;
        }
        const pr = project3D(pt.x, pt.y, pt.z - 1.8);
        if (!pr) continue;
        const size = Math.max(1.2, (pt.r * 0.008) * pr.s);
        const alpha = Math.max(0.08, Math.min(0.85, (1.4 / pr.z) * (0.45 + 0.55 * Math.sin(t * 2 + pt.phase))));
        fx.fillStyle = `rgba(255, 248, 228, ${alpha})`;
        fx.beginPath();
        if (room.id === 'rain') {
          fx.fillRect(pr.x, pr.y, 1.4, size * 6.5);
        } else {
          fx.arc(pr.x, pr.y, size, 0, Math.PI * 2);
          fx.fill();
        }
      }

      // 3D Expanding Interactive Light Rings
      for (let i = state.rings3D.length - 1; i >= 0; i--) {
        const rg = state.rings3D[i];
        rg.age += dt;
        if (rg.age >= rg.maxAge) { state.rings3D.splice(i, 1); continue; }
        const p = rg.age / rg.maxAge;
        const pr = project3D(rg.x, rg.y, rg.z);
        if (!pr) continue;
        const rad = (rg.r + (1 - Math.pow(1 - p, 2.4)) * rg.maxR) * pr.s * 0.45;
        fx.save();
        fx.strokeStyle = `rgba(255, 246, 224, ${(1 - p) * 0.72})`;
        fx.lineWidth = 2.2 * (1 - p * 0.55);
        fx.beginPath();
        fx.ellipse(pr.x, pr.y, rad, rad * (room.id === 'rain' || room.id === 'bowls' ? 0.48 : 0.85), 0, 0, Math.PI * 2);
        fx.stroke();
        fx.restore();
      }

      // Hold-to-Swell 3D Volumetric Aura Ring under pointer/thumb
      if (state.holdActive) {
        const holdDur = Math.min(3.0, (performance.now() - state.holdStartedAt) / 1000);
        const hx = state.holdX * W;
        const hy = state.holdY * H;
        const baseR = 26 + holdDur * 26 + energy * 24;
        fx.save();
        const grad = fx.createRadialGradient(hx, hy, 4, hx, hy, baseR * 1.65);
        grad.addColorStop(0, 'rgba(255, 244, 212, 0.34)');
        grad.addColorStop(0.55, 'rgba(230, 157, 76, 0.14)');
        grad.addColorStop(1, 'rgba(230, 157, 76, 0)');
        fx.fillStyle = grad;
        fx.beginPath();
        fx.arc(hx, hy, baseR * 1.65, 0, Math.PI * 2);
        fx.fill();
        for (let k = 0; k < 2; k++) {
          const pulse = ((t * 0.9 + k * 0.5) % 1);
          fx.strokeStyle = `rgba(255, 248, 228, ${(1 - pulse) * 0.65})`;
          fx.lineWidth = 1.6;
          fx.beginPath();
          fx.arc(hx, hy, baseR * (0.55 + pulse * 0.9), 0, Math.PI * 2);
          fx.stroke();
        }
        fx.restore();
      }

      // Subtle Floating Musical Pitch Halos on user touches
      if (state.noteLabels.length) {
        fx.save();
        fx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
        fx.textAlign = 'center';
        for (let i = state.noteLabels.length - 1; i >= 0; i--) {
          const nl = state.noteLabels[i];
          nl.age += dt;
          if (nl.age >= nl.maxAge) { state.noteLabels.splice(i, 1); continue; }
          const p = nl.age / nl.maxAge;
          const alpha = Math.sin(Math.min(1, p * 4) * Math.PI * 0.5) * (1 - p) * 0.82;
          const rise = state.reducedMotion ? 0 : p * 26;
          fx.fillStyle = `rgba(255, 248, 232, ${alpha.toFixed(3)})`;
          fx.fillText(nl.text, nl.x, nl.y - rise);
        }
        fx.restore();
      }
    }
/* ===================== weightless, for someone =====================
   The letters of a name become a tune. A few rooms play it, one after another, and spell it in light. At sunrise somebody turns up,
   and the tune becomes one you already know. The rooms, the guest, the sky and the old tune come from the card: functions/_lib/for-film/deck.mjs.
   The page hands this script the cards it needs. */
const $ = (id) => document.getElementById(id), B = 60 / 66, reel = window.REEL || null; // reel: a video is being made of this (reel.js), so it's framed for a 4 by 5 picture
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, p) => a + (b - a) * p;
const CARDS = JSON.parse($('cards').textContent), GUESTS = {}, PASS = $('pass') ? JSON.parse($('pass').textContent) : null; const SIGN = PASS && PASS.sign || null; let chain = PASS && [...PASS.names]; // chain: the names on a song that's being passed around, or on a card that's being signed
const cardOf = (say) => CARDS[say] || Object.values(CARDS)[0], guestOf = (c) => GUESTS[c.id] ??= nounFrom(...c.noun), hostOf = (c) => c.host ? GUESTS[c.id + ' host'] ??= nounFrom(...c.host) : OFFICE_NOUN_CC0, said = (c) => c.words.replace('|', ' ');
const NAME_MAX = 24;
const cleanName = (raw) => [...String(raw ?? '').normalize('NFKC').replace(/[^\p{L}\p{M}\p{N} .'’&+-]/gu, '').replace(/(\p{M}{2})\p{M}+/gu, '$1').replace(/\s+/g, ' ').trimStart()].slice(0, NAME_MAX).join('').toLowerCase();

/* ---- letters to notes: five-note scale, vowels on the steady notes and held longer ---- */
const PENT = [0, 2, 4, 7, 9, 12, 14, 16, 19], VOWEL = { a: 4, e: 2, i: 5, o: 3, u: 1, y: 6 }, CONS = 'bcdfghjklmnpqrstvwxz', CDEG = [3, 5, 1, 6, 4, 2, 7, 3, 5, 0, 6, 4, 1, 5, 3, 7, 2, 6, 4, 8];
const QUIET = /[ .'’&+-]/, SINGS = /[\p{L}\p{N}]/u;
/* "mom & dad", "jo + sam", "mom and dad": up to four names each get a tune. Any more than that and the line is one tune */
const castOf = (name) => { const each = name.split(/\s*[&+]\s*|\s+and\s+/).filter((s) => /[\p{L}\p{N}]/u.test(s)); return each.length > 1 && each.length < 5 ? each : [name]; };
/* every character of the line, and whose it is. -1 is nobody's: the "&" between them */
function lineOf(name) {
  if (castOf(name).length < 2) return [...name].map((ch) => ({ ch, who: 0 }));
  let who = -1; return name.split(/(\s*[&+]\s*|\s+and\s+)/).flatMap((bit, i) => { const join = i % 2 === 1; if (!join && SINGS.test(bit)) who++; return [...bit].map((ch) => ({ ch, who: join ? -1 : who })); });
}
/* one tune for each name. k is the letter's place in the whole line, so its note knows which letter to light */
function singers(name) {
  const cast = []; let k = 0;
  for (const { ch, who } of lineOf(name)) {
    if (who < 0) continue; const T = cast[who] ??= { notes: [], len: 0 };
    if (QUIET.test(ch)) { T.len += .5; continue; }
    if (/\p{M}/u.test(ch)) continue;
    const b = ch.normalize('NFD')[0].toLowerCase(), v = b in VOWEL;
    T.notes.push({ ch, at: T.len, v, d: v ? VOWEL[b] : CONS.includes(b) ? CDEG[CONS.indexOf(b)] : ch.codePointAt(0) % 8, k: k++ }); T.len += v ? 1 : .5;
  }
  if (!cast.length) cast.push({ notes: [], len: 0 }); for (const T of cast) T.len = Math.max(T.len, .5); return cast;
}

/* ---- the night: every card goes its own way through the rooms, and each room is moved into the night's keys, which step down D, G, G, C ----
   for each room: its own key, the note a name starts from in it, how hard it's played, and two of its chords */
const TOUR = {
  crickets: [2, 62, .47, [0, 2]], bells: [7, 62, .79, [0, 3]], campfire: [7, 55, .46, [0, 1]], bowls: [0, 60, .6, [0, 1]], rain: [2, 62, .47, [0, 1]], 'nouns-money': [7, 55, .46, [0, 1]],
  subway: [3, 63, .46, [0, 1]], kitchen: [9, 57, .47, [0, 1]], ferry: [3, 51, .66, [0, 1]], 'record-shop': [5, 65, .47, [0, 2]],
};
const STEPS = [2, 7, 7, 0], DRONES = [50, 55, 55, 48], INTRO = 4.2;
let card = cardOf(document.body.dataset.say), R = 4, D = 4, SUN = 5, quick = false, ACTS = [], CARD = 60; // R rooms, then the desk (D), then sunrise (SUN)
/* a question or an answer is quick: one room, straight into the words, fifteen seconds in all */
function route() {
  if (chain) return walk(); R = card.way.length; quick = R < 2; D = quick ? -9 : R; SUN = quick ? 1 : R + 1;
  const way = card.way.map((id, i) => { const [key, root, vel, ch] = TOUR[id], to = quick ? 7 : STEPS[i], move = (to - key + 18) % 12 - 6; return { id, root: root + move, move, vel, ch, drone: quick ? 55 : DRONES[i] }; }); let at0 = quick ? reel ? 2 : 1.1 : INTRO;
  ACTS = [...way, ...(quick ? [] : [{ id: 'office-noun', root: 60, move: 0, vel: .45, ch: [0, 3], drone: 48 }]), { id: 'sunbreak', root: 60, move: 0, vel: .5, ch: [0, 2], drone: 53 }].map((a, i) => { const room = ROOMS.find((r) => r.id === a.id), act = { ...a, room, idx: ROOMS.indexOf(room), from: at0, to: at0 + (quick && i === SUN ? 1.1 : 8 * B) }; at0 = act.to; return act; });
  CARD = ACTS[SUN].to + 9;
}
const DESK = ['press', 'kitchen', 'rail', 'bell', 'sunbreak'], DESK_VOICE = [null, 'kitchen']; // at the desk the first name types and the second makes the coffee
const OCTAVE = [12, 0, -12, 12];
/* when name p of P sings in act a: [its first beat, how many beats it has]. Alone, it sings in every room. Two names take a room each,
   answer each other in the third, chase each other through the fourth, share the desk, and sing together at sunrise */
function turn(a, p, P) {
  if (quick) return a === SUN ? null : P === 1 ? [.6, 6.4] : [.6 + p * 6.6 / P, 6.6 / P - .3];
  if (P === 1) return [1, a === D ? 4.6 : a === SUN ? 6.4 : 6];
  if (a === D) return [1 + p * .25, 4.4]; if (a === SUN) return [1, 6.4];
  if (a < Math.min(P, R)) return a === p ? [1, 6] : null;
  return a === 2 ? [1 + p * 3.25, 3] : [1 + p, 5];
}

/* ---- the old tune, written in the deck as steps of the scale ---- */
const STEP = [0, 0, 2, 4, 5, 7, 9, 11], CHORDS = { N: [], I: [0, 4, 7], ii: [2, 5, 9], iii: [4, 7, 11], IV: [5, 9, 12], V: [7, 11, 14], V7: [5, 7, 11], vi: [9, 12, 16], VI7: [9, 13, 16], i: [0, 3, 7], III: [3, 7, 10], IM: [0, 4, 7, 11], IVM: [5, 9, 12, 16] };
const pitch = (s) => { const [, bend, step, up] = /^([#b]?)([1-7])([',]*)$/.exec(s); return STEP[step] + (bend === '#' ? 1 : bend === 'b' ? -1 : 0) + [...up].reduce((n, c) => n + (c === "'" ? 12 : -12), 0); };
function readTune(T) {
  let x = 0, bar = 0; const notes = [], under = [];
  for (const w of T.n.split(/\s+/)) { if (w === '|') { bar++; continue; } const [, what, len = 1, pop] = /^(.+?)(?::([\d.]+))?(!)?$/.exec(w); if (what !== '0') notes.push({ x, len: +len, bar, pop: !!pop, m: what.split('+').map(pitch) }); x += +len; }
  const len = x; x = 0; for (const w of T.c.split(/\s+/)) { const [name, n = 1] = w.split(':'); if (CHORDS[name].length) under.push({ x, len: +n, m: CHORDS[name] }); x += +n; }
  const h = T.hurry || 0, time = (x) => (h ? len / h * Math.log(1 + h * x / len) : x) * 60 / T.u; // hurry: it gets faster as it goes
  return { notes: notes.map((q) => ({ ...q, t: time(q.x), s: time(q.x + q.len) - time(q.x) })), under: under.map((q) => ({ ...q, t: time(q.x), s: time(q.x + q.len) - time(q.x) })), len: time(len) };
}
/* a card with no old tune: the name sings its own again. Low the first time, and an octave up with everything the last time. Two names take a turn each first */
function ownTune(cast) {
  const P = cast.length, n = Math.max(...cast.map((T) => T.len)), turns = P === 2 || n * 1.25 * B < 2.6 ? 3 : 2, rest = .45, f = Math.min(1.25 * B, (9.6 - rest * (turns - 1)) / (turns * n)), each = n * f + rest, notes = [], under = [], MOVES = ['I', 'vi', 'IV', 'ii', 'I', 'IV'];
  for (let r = 0; r < turns; r++) {
    const high = r === turns - 1; for (const [p, T] of cast.entries()) if (P !== 2 || high || p === r) for (const q of T.notes) notes.push({ t: r * each + q.at * f, s: (q.v ? 1 : .5) * f, bar: P > 1 ? p : r, m: high ? [PENT[q.d], PENT[q.d] - 12] : [PENT[q.d] - (r ? 0 : 12)] });
    for (const h of [0, 1]) under.push({ t: (r + h / 2) * each, s: each / 2, m: CHORDS[MOVES[2 * r + h]] });
  }
  under.push({ t: turns * each, s: 2, m: CHORDS.I }); return { notes: notes.sort((a, b) => a.t - b.t), under, len: turns * each + 1.4 };
}
/* a question sings the name, then two notes that go up and stay there. an answer sings both names, and the two notes come home */
function askTune(cast, lands) {
  const P = cast.length, n = cast.reduce((n, T) => n + T.len, 0), gap = P > 1 ? .18 : .1, f = Math.min(.92 * B, ((lands ? 4 : 3.3) - gap * P) / n), notes = []; let t = 0;
  cast.forEach((T, p) => { for (const q of T.notes) notes.push({ t: t + q.at * f, s: (q.v ? 1 : .5) * f, bar: p, m: [PENT[q.d] - (lands && P > 1 && !p ? 12 : 0)] }); t += T.len * f + gap; });
  const under = [{ t: 0, s: t / 2, m: CHORDS.I }, { t: t / 2, s: t / 2, m: CHORDS[lands ? 'IV' : 'vi'] }, { t, s: lands ? .45 : 1.6, m: CHORDS.V }];
  if (lands) { notes.push({ t, s: .4, bar: 0, m: [14] }, { t: t + .46, s: 1.4, bar: 1, m: [12, 4] }); under.push({ t: t + .46, s: 1.5, m: CHORDS.I }); } else notes.push({ t, s: .28, bar: 0, m: [7] }, { t: t + .3, s: 1.4, bar: 1, m: [14] });
  return { notes, under, len: t + 1.9 };
}
const LOUD = { bell: .74, kitchen: .5, ember: .52, raindrop: .5, foghorn: .74, bowl: .6 };
function song(S, cast) {
  const T = card.tune || { k: 72, v: 'bell' }, U = card.tune ? readTune(T) : quick ? askTune(cast, !card.ask) : ownTune(cast), a = SUN, t0 = ACTS[a].to + (quick ? 0 : .3), P = cast.length, n = U.notes.length, g = T.g || 1, add = (t, o) => S.push({ t: t0 + t, a, ...o, ...(o.vel && { vel: o.vel * g }) });
  add(-.75, { k: 'song' }); let i = 0;
  for (const q of U.notes) {
    const all = SIGN ? chain.length : 0, p = all ? i % all : q.bar % 2, pan = all > 1 ? p / (all - 1) * 1.1 - .55 : P > 1 ? (p ? .32 : -.32) : 0; i++;
    q.m.forEach((m, j) => add(q.t, { k: 'n', v: T.v, m: T.k + m, vel: LOUD[T.v] * (q.m.length > 1 ? .72 : 1), pan: pan + (q.m.length > 1 ? (j - .5) * .5 : 0), msg: j ? 0 : i / n, p, pop: q.pop && !j }));
    if (T.v === 'bell') add(q.t, { k: 'n', v: 'kitchen', m: T.k + q.m[0] - 12, vel: .2, pan: -pan, soft: 1 });
    if (T.under && q.s > .34) add(q.t, { k: 'n', v: T.under, m: T.k + q.m[0] - 12, vel: .34, pan: -pan, soft: 1 });
  }
  const low = T.k % 12 + (T.k % 12 > 7 ? 24 : 36);
  for (const c of U.under) {
    add(c.t, { k: 'n', v: 'bowl', m: low + c.m[0], vel: .34, pan: 0, soft: 1 }); const gap = Math.min(.3, c.s / (c.m.length + 1));
    c.m.forEach((m, j) => add(c.t + gap * (j + (c.m[0] === m ? .5 : 1)), { k: 'n', v: 'cricket', m: low + 12 + m, vel: .15, pan: (j - 1) * .45, soft: 1 }));
    if (T.drums) for (let j = 0; j < 9; j++) add(c.t + .5 + j * .27, { k: 'n', v: 'ember', m: j % 2 ? 43 : 36, vel: .5 - j * .02, pan: j % 2 ? .3 : -.3, soft: 1 });
  }
  CARD = t0 + U.len + 1;
}
function compose(name) {
  if (chain) return round(); route(); const cast = singers(name), P = cast.length, letters = cast.reduce((n, T) => n + T.notes.length, 0), S = [], add = (a, beat, o) => S.push({ t: ACTS[a].from + beat * B, a, ...o });
  S.push({ t: .5, a: 0, k: 'bed' }, { t: 1.3, a: 0, k: 'n', v: 'cricket', m: 62, vel: .3, pan: -.3 }, { t: 2.5, a: 0, k: 'n', v: 'cricket', m: 69, vel: .32, pan: .3 });
  ACTS.forEach((A, a) => {
    const voice = A.room.voice; add(a, 0, { k: 'room' }); if (quick && a === SUN) return;
    A.ch.forEach((c, i) => { const chord = A.room.chords[c]; add(a, i * 4, { k: 'swell' }); chord.forEach((m, j) => add(a, i * 4 + j * (A.id === 'bowls' ? .3 : .13), { k: 'n', v: voice, m: m + A.move, vel: A.vel * .72, pan: (j / (chord.length - 1) - .5) * 1.1, soft: 1 })); });
    cast.forEach((T, p) => {
      const go = turn(a, p, P); if (!go) return; const desk = a === D;
      const [first, room] = go, n = T.notes.length, len = desk ? n * .5 : T.len, f = Math.min(1.25, room / len), twice = a < R && room > 4 && len * 2 + .5 <= room, up = P > 1 ? OCTAVE[p] : 0, loud = (up > 0 ? .8 : 1) * (P > 1 && a > P ? .88 : 1), side = p % 2 ? .4 : -.4;
      for (let r = 0; r < (twice ? 2 : 1); r++) T.notes.forEach((q, i) => add(a, first + (desk ? i * .5 * Math.min(1, f) : (q.at + r * (len + .5)) * (twice ? 1 : f)), { k: 'n', v: desk ? DESK_VOICE[p % 2] ?? voice : voice, m: A.root + up + PENT[q.d], vel: A.vel * (q.v ? 1.08 : .92) * loud, pan: n > 1 ? (i / (n - 1) - .5) * (P > 1 ? .3 : .9) + (P > 1 ? side : 0) : P > 1 ? side : 0, i: r ? -1 : q.k, u: letters > 1 ? q.k / (letters - 1) : .5, desk: desk ? p % 2 : null, d: q.d, p }));
    });
    if (a === D) [[1.2 + Math.min(4.6, Math.max(...cast.map((T) => T.notes.length)) * .5), 3, 84, .26], [5.9, 1, 69, .46], [6.4, 2, 43, .56], [6.9, 4, 79, .42], [7.3, 0, 76, .32], [7.55, 0, 72, .32]].forEach(([b, i, m, vel]) => add(a, b, { k: 'n', v: DESK[i], m, vel, pan: (i - 2) * .3, desk: i }));
  });
  song(S, cast); return S.sort((x, y) => x.t - y.t);
}

/* ---- pass it on: a song that gets one name longer every time somebody passes it on, pointcast.xyz/pass/ ----
   Each name has a room and four beats of its own. Then they all sing. The last chord wants another name, until there are eight */
const WALK = ['crickets', 'subway', 'kitchen', 'campfire', 'ferry', 'record-shop', 'rain', 'bells'], EVEN = { subway: 1.12, kitchen: .95, ferry: 1.16, 'record-shop': .82, rain: .9, bells: 1.06 }; // so nobody's room is louder than anybody else's
function walk() {
  const n = chain.length, beats = SIGN && n > 6 ? 3.3 : 4.1; R = n; quick = false; D = -9; SUN = n; let at0 = 1.4;
  ACTS = [...chain.map((_, i) => { const id = WALK[i % 8], [key, root, vel, ch] = TOUR[id], move = (STEPS[i % 4] - key + 18) % 12 - 6; return { id, root: root + move, move, vel: vel * (EVEN[id] || 1), ch, drone: DRONES[i % 4] }; }), { id: 'sunbreak', root: 60, move: 0, vel: .5, ch: [0, 2], drone: 53 }].map((a, i) => { const room = ROOMS.find((r) => r.id === a.id), act = { ...a, room, idx: ROOMS.indexOf(room), from: at0, to: at0 + (i < n ? beats : 8.4) * B }; at0 = act.to; return act; });
  CARD = ACTS[SUN].to + .6;
}
/* the notes of one name, whoever is in it: "mom & dad" is one line on the song */
function lineTune(name) { const notes = []; let at = 0; for (const T of singers(name)) { for (const q of T.notes) notes.push({ ...q, at: at + q.at }); at += T.len + .25; } return { notes, len: Math.max(.5, at) }; }
function round() {
  walk(); const S = [], n = chain.length, home = n >= PASS.full, tunes = chain.map(lineTune), add = (a, beat, o) => S.push({ t: ACTS[a].from + beat * B, a, ...o }); let lit = 0;
  S.push({ t: .25, a: 0, k: 'bed' }, { t: .5, a: 0, k: 'n', v: 'cricket', m: 62, vel: .3, pan: -.3 });
  ACTS.forEach((A, a) => {
    const voice = A.room.voice; add(a, 0, { k: 'room' }); (a < n ? [0] : [0, 1]).forEach((i) => { const chord = A.room.chords[A.ch[i]]; add(a, i * 4, { k: 'swell' }); chord.forEach((m, j) => add(a, i * 4 + j * .13, { k: 'n', v: voice, m: m + A.move, vel: A.vel * .66, pan: (j / (chord.length - 1) - .5) * 1.1, soft: 1 })); });
    if (a < n) { const T = tunes[a], f = Math.min(1.05, (SIGN && n > 6 ? 2.4 : 3.1) / T.len), k = T.notes.length; T.notes.forEach((q, i) => add(a, .5 + q.at * f, { k: 'n', v: voice, m: A.root + PENT[q.d], vel: A.vel * (q.v ? 1.12 : .96), pan: k > 1 ? (i / (k - 1) - .5) * .9 : 0, i, u: k > 1 ? i / (k - 1) : .5, d: q.d, p: a })); return; }
    if (SIGN) { everybody(add, A, a); return; } const total = tunes.reduce((sum, T) => sum + T.notes.length, 0); tunes.forEach((T, p) => { const f = Math.min(1, 3.6 / T.len), first = .4 + p * (n > 4 ? .3 : .45); T.notes.forEach((q) => { add(a, first + q.at * f, { k: 'n', v: voice, m: A.root + (n > 1 ? OCTAVE[p % 4] : 0) + PENT[q.d], vel: A.vel * Math.min(1, 1.55 / Math.sqrt(n + 1)), pan: n > 1 ? p / (n - 1) * 1.2 - .6 : 0, i: lit, u: total > 1 ? lit / (total - 1) : .5, d: q.d, p }); lit++; }); });
    for (const [beat, m] of home ? [[6.6, 14], [7.05, 12]] : [[6.6, 7], [6.95, 14]]) add(a, beat, { k: 'n', v: 'bell', m: 72 + m, vel: .7, pan: 0 }); add(a, 6.6, { k: 'n', v: 'bowl', m: 43, vel: .36, pan: 0, soft: 1 }); if (home) { add(a, 7.05, { k: 'n', v: 'bowl', m: 36, vel: .4, pan: 0, soft: 1 }); add(a, 7.05, { k: 'n', v: 'bell', m: 76, vel: .4, pan: .3, soft: 1 }); }
  });
  if (SIGN) song(S, singers(night.name)); return S.sort((x, y) => x.t - y.t);
}
/* a card everybody signed, pointcast.xyz/sign/: when the sun comes up they all sing the name it's for, a hair apart, the way people do. Then comes the card's own tune, handed from one to the next */
function everybody(add, A, a) {
  const T = lineTune(night.name), k = T.notes.length, f = Math.min(1.25, 6 / T.len), many = cl(chain.length, 1, 6);
  T.notes.forEach((q, i) => { for (let p = 0; p < many; p++) add(a, .9 + q.at * f + p * .04, { k: 'n', v: A.room.voice, m: A.root + (many > 1 ? OCTAVE[p % 4] : 0) + PENT[q.d], vel: A.vel * (q.v ? 1.08 : .94) * Math.min(1, 1.5 / Math.sqrt(many + 1)), pan: many > 1 ? p / (many - 1) * 1.2 - .6 : 0, p, ...(p ? { soft: 1 } : { i, u: k > 1 ? i / (k - 1) : .5, d: q.d }) }); });
}
/* the letters of a name pick a Noun, and if somebody's already that one, the next one along. pass.mjs seats people the same way */
function seats(names, size, skip = -1) { const taken = new Set([skip]); return names.map((name) => { let h = 7; for (const c of name) h = (h * 31 + c.codePointAt(0)) % 100003; h %= size; while (taken.has(h)) h = (h + 1) % size; taken.add(h); return h; }); }

/* ---- layers ---- */
const spellBox = $('spells'), FLOAT = [[OFFICE_NOUN_CC0, ''], [guestOf(card), '2']].map(([n, id]) => ({ n, cv: $('noun' + id), glow: $('glow' + id), c: $('noun' + id).getContext('2d'), nod: 0 }));
let duo = false, guest = false, pair = 0, U = 1, unit = 1, quality = 1;
gpu.resize = function (w, h) { const k = quality * (w * h > 900000 ? .62 : 1); this.canvas.width = Math.max(1, Math.round(w * k)); this.canvas.height = Math.max(1, Math.round(h * k)); if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height); };
const G = gpu.ok ? { g: gpu.gl.getUniformLocation(gpu.gl.getParameter(gpu.gl.CURRENT_PROGRAM), 'uGrade'), o: gpu.gl.getUniformLocation(gpu.gl.getParameter(gpu.gl.CURRENT_PROGRAM), 'uOver') } : null;
if (!gpu.ok) document.documentElement.classList.add('plain');
/* what color the morning is, and how strongly. The dark ones never quite get to morning */
const SKIES = { dawn: [255, 230, 212, .56], rose: [255, 208, 214, .62], gold: [255, 224, 158, .64], blue: [184, 224, 250, .66], mint: [200, 242, 216, .64], lilac: [220, 208, 252, .66], clearing: [190, 228, 250, .66], storm: [112, 132, 156, .66], night: [34, 48, 98, .66], dusk: [104, 60, 130, .64] };
const DARK = ['storm', 'night', 'dusk'], along = (K, t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], p = sm((t - a[0]) / (b[0] - a[0] || 1)); return a.map((v, k) => mix(v, b[k], p)); };
let NIGHT = [], KEYS = [], PAIR = []; // the sky, where he floats alone, and where he floats with company: his friend mirrors him across the last number
const blend = (a, b, p) => a.map((v, i) => mix(v, b[i], p));
function sky() {
  if (chain) { const end = SKIES[card.sky], dark = DARK.includes(card.sky), a = [40, 54, 92, .6], b = dark ? [86, 74, 116, .58] : [132, 118, 138, .55]; document.body.dataset.sky = dark ? 'dark' : 'light'; NIGHT = [[-9, ...a], [.4, ...a], ...ACTS.slice(0, SUN).map((A, i) => [A.to - .6, ...blend(a, b, (i + 1) / SUN)]), [ACTS[SUN].from + 1.8, ...end], [CARD + 9, ...end]]; return; }
  const end = SKIES[card.sky] || SKIES.dawn, dark = DARK.includes(card.sky), wet = card.sky === 'clearing', grey = [116, 134, 152, .58], last = ACTS[SUN], third = dark ? blend([112, 88, 128, .58], end, .4) : wet ? grey : [170, 120, 102, .54], fourth = dark ? end : wet ? grey : blend([222, 200, 172, .46], end, .45), desk = dark ? blend(end, [150, 140, 190, .56], .22) : wet ? grey : blend([248, 238, 226, .42], end, .45);
  document.body.dataset.sky = dark ? 'dark' : 'light';
  if (quick) { NIGHT = [[-9, 40, 56, 92, .6], [0, 40, 54, 92, .6], [ACTS[0].from + 4.5, ...blend([106, 112, 152, .58], end, dark ? .5 : .25)], [last.from + 1.9, ...end], [CARD + 9, ...end]]; return; }
  NIGHT = [[-9, 40, 56, 92, .6], [0, 36, 50, 88, .62], [ACTS[0].from + 4, 72, 100, 134, .6], [ACTS[1].from + 4, 106, 124, 168, .58], ...(R > 2 ? [[ACTS[2].from + 4, ...third], [ACTS[3].from + 4, ...fourth]] : []), [ACTS[D].from + 4, ...desk], ...(wet ? [[last.to + 3, ...grey], [last.to + 5.5, ...end]] : [[last.from + 4, ...end]]), [CARD + 9, ...end]];
}
function layout() {
  W = innerWidth; H = innerHeight; DPR = reel ? 2 : Math.min(devicePixelRatio || 1, 2); gpu.resize(W, H); fxCanvas.width = W * DPR; fxCanvas.height = H * DPR; fx.setTransform(DPR, 0, 0, DPR, 0, 0); const k = Math.min(DPR, 1.5); wx.width = W * k; wx.height = H * k; wc.setTransform(k, 0, 0, k, 0, 0); wc.imageSmoothingEnabled = false;
  U = Math.min(H, W * 1.5) / 1080; unit = Math.min(W, H) * .92 / 3.2; const tall = H > W, flat = !tall && H < 520, cx = flat ? .13 : .5, low = !tall && H < 660, up = tall ? reel ? .275 : .255 : flat ? .46 : low ? .18 : .205, big = tall ? reel ? .318 * H / U : Math.min(330, .215 * H / U) : flat ? 330 : low ? 225 : 270, at = (a, p) => mix(ACTS[a].from, ACTS[a].to, p);
  const dk = Math.min(1.34 * unit / U, 420), dy = (H / 2 + .09 * unit - dk * U / 2) / H, four = R > 2;
  if (!quick && !chain) KEYS = [[-9, cx, up, big, .22, .06, 0], [2.6, cx, up, big, .22, .06, 0], [4.5, tall ? .2 : .24, .46, 245, .6, .08, -.08], [5.9, .2, .68, 235, .72, .08, -.05], [at(0, .6), .34, .68, 255, .32, .02, -.03], [at(1, .15), .5, .735, 255, 0, -.05, .02], [at(1, .8), .62, .735, 260, -.26, -.06, .03], ...(four ? [[at(2, .3), .75, .67, 270, -.52, 0, .04], [at(2, .85), .66, .56, 275, -.4, .07, 0], [at(3, .25), .5, tall ? .35 : .27, 280, -.08, .14, 0], [at(3, .85), .5, tall ? .35 : .27, 284, .14, .14, 0]] : []), [at(D, .15), .5, dy, dk, .2, .05, 0], [at(D, .5), .5, dy, dk, -.2, .05, 0], [at(D, .86), .5, dy, dk, .1, .04, 0], [at(SUN, .4), cx, up, big, .28, .03, 0], [CARD, cx, up, big * .98, -.16, .05, 0], [CARD + 9, cx, up, big, .14, .05, 0]].map((k) => [...k, .5]);
  const off = (h) => Math.min(flat ? .052 : .34, (reel ? .5 : .47) * h * U / W), both = big * (reel ? .94 : tall ? .88 : .92), c2 = flat ? .15 : .5, top = c2 - off(both), bowl = [.5 - off(258), tall ? .35 : .27, 258], dk2 = dk * .88, desk = [.5 - off(dk2), dy + (dk - dk2) * U / 2 / H, dk2];
  if (!quick && !chain) PAIR = [[-9, top, up, both, .26, .06, 0, c2], [2.6, top, up, both, .26, .06, 0, c2], [4.5, tall ? .2 : .26, .46, 232, .5, .08, -.06, .5], [5.9, .2, .68, 226, .6, .08, -.05, .5], [at(0, .6), .22, .69, 236, .36, .03, -.03, .5], [at(1, .15), .21, .72, 238, .3, -.03, .02, .5], [at(1, .8), .2, .71, 242, .42, -.04, -.02, .5], ...(four ? [[at(2, .3), .21, .67, 252, .5, 0, -.04, .5], [at(2, .85), .25, .57, 252, .36, .06, 0, .5], [at(3, .25), ...bowl, .2, .14, 0, .5], [at(3, .85), ...bowl, -.06, .14, 0, .5]] : []), [at(D, .15), ...desk, .2, .05, 0, .5], [at(D, .5), ...desk, -.1, .05, 0, .5], [at(D, .86), ...desk, .16, .04, 0, .5], [at(SUN, .4), top, up, both, .3, .03, 0, c2], [CARD, top, up, both, .1, .05, 0, c2], [CARD + 9, top, up, both, .24, .05, 0, c2]];
  if (quick) { // down into the room and straight back up
    const end = [[at(SUN, 1), cx, up, big, .28, .03, 0, .5], [CARD, cx, up, big * .98, -.16, .05, 0, .5], [CARD + 9, cx, up, big, .14, .05, 0, .5]], y = reel ? .71 : .7, dip = reel ? [330, 340, .22, 312, .24, 320] : [250, 262, .21, 238, .23, 244];
    KEYS = [[-9, cx, up, big, .22, .06, 0, .5], [.3, cx, up, big, .22, .06, 0, .5], [at(0, .3), .34, y, dip[0], .42, .05, -.04, .5], [at(0, .72), .62, y, dip[1], -.3, .02, .03, .5], ...end];
    PAIR = [[-9, top, up, both, .26, .06, 0, c2], [.3, top, up, both, .26, .06, 0, c2], [at(0, .3), dip[2], y, dip[3], .42, .03, -.03, .5], [at(0, .72), dip[4], y, dip[5], .4, -.03, .02, .5], [at(SUN, 1), top, up, both, .3, .03, 0, c2], [CARD, top, up, both, .1, .05, 0, c2], [CARD + 9, top, up, both, .24, .05, 0, c2]];
  }
  under = flat ? 8 : up * H + both * U * .53; if (chain) crowd(tall, flat); sky();
}
/* everybody floats together at the top. When it's your turn you come to the middle, and the rest wait along the bottom */
let sitting = 1, rowPx = 40; const PEOPLE = {}, person = (k) => PEOPLE[k] ??= nounFrom(PASS.colors, PASS.cast[k].map((i) => PASS.parts[i]));
function seat(names) {
  const off = SIGN ? 1 : 0, at = seats(names, PASS.cast.length, SIGN ? PASS.ids.indexOf(card.id) : -1); sitting = Math.max(1, names.length + off); // on a signed card the first one is whoever the card brings
  while (FLOAT.length < sitting) { const [glow, cv] = [['div', 'glow'], ['canvas', 'noun']].map(([tag, cls]) => { const el = document.createElement(tag); el.className = cls; $('crowd').append(el); return el; }); FLOAT.push({ cv, glow, c: cv.getContext('2d'), nod: 0 }); }
  FLOAT.forEach((o, i) => { const n = off && !i ? guestOf(card) : i - off < names.length ? person(at[i - off]) : i ? null : OFFICE_NOUN_CC0; if (n !== o.n) { o.n = n; o.nod = 1; } if (i >= sitting) o.keys = o.pose = null; else if (!o.pose && mode !== 'card') o.pose = [0, .5, 1.25, 120, 0, 0, 0]; }); return at;
}
/* a card everybody signed is a group photo, with whoever the card brings in the middle of the front row. They're the last to arrive */
function photo(tall, flat) {
  const n = sitting - 1, all = n + 1, make = document.body.dataset.mode === 'make', tight = tall && make && H < 720, low = tall && H < 560, rows = low || tight ? 1 : flat ? (all > 5 ? 2 : 1) : tall ? (all > 10 ? 3 : all > 4 ? 2 : 1) : all > 9 ? 2 : 1, per = Math.ceil(all / rows), high = low ? .16 : tight ? .125 : tall ? (H < 620 ? .2 : [0, .24, .28, .32][rows]) : flat ? .6 : rows > 1 ? .32 : .26, h = Math.min(tall ? 260 : 230, W * (flat ? .38 : .9) / per / .8 / U, high * H / rows / U), dx = h * .8 * U / W, dy = h * .92 * U / H, y0 = tight ? .035 + dy / 2 : tall ? .06 + rows * dy / 2 + .02 : flat ? .48 : .05 + rows * dy / 2, mid = flat ? .21 : .5, small = Math.min(110, W * .92 / Math.max(n, 5) / .8 / U), last = ACTS[SUN], front = all - (rows - 1) * per, middle = (rows - 1) * per + Math.floor(front / 2);
  const at = (k) => { const r = Math.floor(k / per), row = r === rows - 1 ? front : per, q = k % per - (row - 1) / 2; return [mid + q * dx, y0 + (r - (rows - 1) / 2) * dy, h, q ? -Math.sign(q) * .22 : .1, .05, 0]; }, tidy = (K) => K.reduce((kept, q) => { if (!kept.length || q[0] > kept.at(-1)[0] + .05) kept.push(q); return kept; }, []);
  const away = [mid, 1.3, h, 0, .05, 0]; FLOAT[0].keys = tidy([[-9, ...at(middle)], [.25, ...at(middle)], [1.3, ...away], [last.from + .5, ...away], [last.from + 2.4, ...at(middle)], [CARD + 99, ...at(middle)]]);
  FLOAT.slice(1, all).forEach((o, i) => {
    const home = at(i < middle ? i : i + 1), turn = home[3], wait = [.5 + (i - (n - 1) / 2) * small * .84 * U / W, tall ? .94 : .9, small, turn, .08, 0], spot = [flat ? .3 : .5, tall ? .67 : .64, tall ? 330 : 300, i % 2 ? -.3 : .3, .05, 0], A = i < chain.length && ACTS[i], K = [[-9, ...home], [.25, ...home]];
    if (A) K.push(...(i ? [[1.5, ...wait], [A.from - .5, ...wait]] : []), [A.from + .5, ...spot], [A.to - .45, ...spot], [A.to + .5, ...wait], [last.from + .1, ...wait]); K.push([last.from + 1.6, ...home], [CARD + 99, ...home]); o.keys = tidy(K);
  });
  under = flat ? 8 : (y0 + dy * rows / 2) * H; const big = bigFor(night.name), lines = card.words.split('|').length, room = lines * Math.min(tall ? 62 : 66, H * .075) * 1.16 + 6; if (make) return; const root = document.documentElement.style; root.setProperty('--mid', (flat ? 40 : (under + room + big * .5) / H * 100).toFixed(2) + '%');
  if (mode !== 'card') { root.setProperty('--big', big + 'px'); const w = spellBox.querySelector('.words'); if (w) w.style.fontSize = wordSize().size + 'px'; if (line && act === SUN) line.style.fontSize = big + 'px'; } // a keyboard came up, or somebody turned the phone
}
function crowd(tall, flat) {
  if (SIGN) return photo(tall, flat);
  const n = sitting, low = tall && H < 560, rows = tall && n > 4 && !low ? 2 : 1, per = Math.ceil(n / rows), h = Math.min(tall ? 290 : flat ? 230 : 250, W * (flat ? .36 : .9) / per / .8 / U, (low ? .17 : tall ? .29 : .32) * H / rows / U), dx = h * .8 * U / W, dy = h * .92 * U / H, y0 = tall ? .055 + rows * dy / 2 + .03 : flat ? .46 : .2, mid = flat ? .2 : .5, small = Math.min(118, W * .92 / Math.max(n, 5) / .8 / U), last = ACTS[SUN];
  FLOAT.slice(0, n).forEach((o, i) => {
    const r = Math.floor(i / per), row = r === rows - 1 ? n - r * per : per, k = i % per - (row - 1) / 2, turn = k ? -Math.sign(k) * .22 : .16, home = [mid + k * dx, y0 + (r - (rows - 1) / 2) * dy, h, turn, .05, 0], wait = [.5 + (i - (n - 1) / 2) * small * .84 * U / W, tall ? .94 : .9, small, turn, .08, 0], spot = [flat ? .3 : .5, tall ? .67 : .64, tall ? 330 : 300, i % 2 ? -.3 : .3, .05, 0], A = i < chain.length && ACTS[i], K = [[-9, ...home], [.25, ...home]];
    if (A) K.push(...(i ? [[1.5, ...wait], [A.from - .5, ...wait]] : []), [A.from + .5, ...spot], [A.to - .45, ...spot], [A.to + .5, ...wait], [last.from + .1, ...wait]); K.push([last.from + 1.4, ...home], [CARD + 99, ...home]); o.keys = K.reduce((kept, q) => { if (!kept.length || q[0] > kept.at(-1)[0] + .05) kept.push(q); return kept; }, []);
  });
  const rowsOf = chain.length + (chain.length < PASS.full ? 1 : 0), top = flat ? 16 : (y0 + dy * rows / 2) * H + 14; meter.font = FACE; rowPx = Math.min(tall ? 58 : 46, (H - top - (flat ? 116 : 172)) / Math.max(2, rowsOf) / 1.2, across() * .92 / Math.max(2.6, ...chain.map((c) => meter.measureText(c).width / 100)));
  for (const [k, v] of [['--top', top], ['--row', rowPx], ['--stack', chain.length * rowPx * 1.2]]) document.documentElement.style.setProperty(k, v.toFixed(1) + 'px');
}
let under = 0; // how far down the screen he reaches at sunrise, so the last words fit beneath

/* ---- spelling the name, and the last words ---- */
const FACE = '300 100px Jost, Futura, "Century Gothic", "Avenir Next", system-ui, sans-serif', meter = document.createElement('canvas').getContext('2d');
const across = () => Math.min(W * (W > H && H < 520 ? (SIGN ? .52 : .7) : .84), 1000);
const sizeFor = (name, wide, most) => { meter.font = FACE; return Math.min(most, wide / Math.max(.3, meter.measureText(name).width / 100)); }, bigFor = (name) => sizeFor(name || 'someone', across(), Math.min(W * .27, H * .19, 168));
const JOINS = /[\u0590-\u08ff\u0900-\u0dff\u0e00-\u0fff\u1000-\u109f\u1780-\u17ff]/;
let spans = [], line = null, letters = [], night = { name: '', from: '', say: 'night' };
/* who the rooms sing for. An answer sings both names; a question for nobody in particular sings itself */
const singing = () => [card.both && night.from, night.name].filter(Boolean).join(' & ') || card.sings || said(card);
/* everybody who's on it, one to a line, and room for one more */
function stack() {
  const el = document.createElement('div'); el.className = 'spell stack late'; el.setAttribute('aria-hidden', 'true'); spans = [];
  for (const name of chain) { const row = document.createElement('div'), whole = JOINS.test(name), k = lineTune(name).notes.length; for (const { ch: c, who } of whole ? [{ ch: name, who: 0 }] : lineOf(name)) { if (/\p{M}/u.test(c) && row.lastChild && !whole) { row.lastChild.textContent += c; continue; } const s = document.createElement('span'); s.textContent = c === ' ' ? '\u00a0' : c; if (!whole && (who < 0 || QUIET.test(c))) s.className = 'on quiet'; else spans.push(...(whole ? Array(Math.max(1, k)).fill(s) : [s])); row.append(s); } el.append(row); }
  return el;
}
function spell(a) {
  const old = line; if (old) { old.classList.add('gone'); setTimeout(() => old.remove(), 1500); } if (chain && !SIGN && a === SUN) { line = stack(); spellBox.append(line); return; } const el = document.createElement('div'); el.className = 'spell ' + ACTS[a].id + (duo ? ' duo' : '') + (a >= Math.min(R, 3) ? ' late' : '') + (a === 3 && R === 4 && !chain ? ' low' : ''); el.setAttribute('aria-hidden', 'true');
  const last = quick && a === SUN, text = last ? night.name && night.name + (card.ask ? card.mark : '') : chain && a < SUN ? chain[a] : singing(); el.style.fontSize = bigFor(text) + 'px'; spans = []; const whole = JOINS.test(text), chars = whole ? [{ ch: text, who: 0 }] : lineOf(text), n = chars.filter(({ ch }) => ch !== ' ').length; let k = 0;
  for (const { ch: c, who } of chars) { if (/\p{M}/u.test(c) && spans.length) { spans[spans.length - 1].textContent += c; continue; } const s = document.createElement('span'); s.textContent = c === ' ' ? ' ' : c; if (who < 0 || QUIET.test(c)) s.className = 'on quiet'; else { const u = n > 1 ? k / (n - 1) - .5 : 0; s.style.setProperty('--u', u.toFixed(3)); s.style.setProperty('--w', Math.sin(k * 1.25).toFixed(3)); s.style.setProperty('--c', (1 - 4 * u * u).toFixed(3)); spans.push(s); k++; } el.append(s); }
  spellBox.append(el); line = el; if (last) requestAnimationFrame(() => requestAnimationFrame(() => { for (const s of el.children) { s.classList.remove('quiet'); s.classList.add('on'); } }));
}
/* the last words sit above the name, and the old tune lights them a few letters at a time. With no name to say, they have the middle to themselves */
const ending = () => night.name ? (/[?!.]$/.test(card.words) ? '' : ',') : card.ask ? card.mark : /[?!.]$/.test(card.words) ? '' : '.';
function wordSize() {
  const rows = card.words.split('|'), solo = !night.name, mid = H * parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--mid')) / 100, big = solo ? 0 : bigFor(night.name);
  return { rows, solo, size: Math.min(...rows.map((r) => sizeFor(r + ',', across(), 400)), (solo ? (mid - under) * 1.7 : mid - big * .5 - under) / rows.length / 1.16, H * (solo ? .15 : .1), solo ? 132 : 84) };
}
function lastWords() {
  const { rows, solo, size } = wordSize(), el = document.createElement('div'); el.className = 'spell words late' + (solo ? ' solo' : ''); el.setAttribute('aria-hidden', 'true'); letters = [];
  el.style.fontSize = size + 'px'; rows.forEach((row, r) => { const div = document.createElement('div'); for (const c of row + (r === rows.length - 1 ? ending() : '')) { const s = document.createElement('span'); s.textContent = c === ' ' ? ' ' : c; div.append(s); letters.push(s); } el.append(div); }); spellBox.append(el);
}

/* ---- the weather, all of it in pixels ---- */
const PIX = {
  square: '11 11 11', dot: '1', flake: '010 111 010', petal: '0110 1111 1110 0100', leaf: '00011 01111 11110 11100 01000', heart: '01010 11111 11111 01110 00100', clover: '011011 111111 011110 111111 011011 000100', star: '00100 00100 11111 00100 00100', bubble: '01110 10001 10001 10011 01110', lantern: '00100 01110 11111 11111 11111 01110 00100',
  feather: '000011 000111 001110 011100 111000 010000', bat: '10000001 11011011 11111111 01111110 00100100', plane: '1000000000 1110000000 0111100000 0111111000 0011111110 0011001111 0010000000', drop: '1 1 1 1 1 1',
};
const PARTY = ['#f3322c', '#ffd23f', '#2b83f6', '#4bea69', '#fa6fe2', '#fff8e8'];
/* how many, what, in which colors, how it moves, how fast, how big a pixel is */
const WEATHERS = {
  confetti: [130, 'square', PARTY, 'fall', .26, 4.6], half: [90, 'square', PARTY, 'fall', .26, 4.6], snow: [80, 'flake', ['#ffffff', '#eaf4ff'], 'sway', .07, 3], petals: [40, 'petal', ['#ff8fb0', '#ffc2cf', '#fff1f4'], 'sway', .09, 3.4], leaves: [36, 'leaf', ['#c9502c', '#e08a2e', '#8a3b1f', '#d9b23a'], 'sway', .11, 3.6], clovers: [34, 'clover', ['#058b42', '#4bea69', '#34ac80'], 'sway', .1, 3], feathers: [26, 'feather', ['#ffffff', '#f6e6da'], 'sway', .055, 3.4],
  hearts: [30, 'heart', ['#f3322c', '#fa6fe2', '#ff8fb0'], 'rise', .09, 3.6], bubbles: [30, 'bubble', ['rgba(255,255,255,.85)'], 'rise', .1, 3.6], lanterns: [20, 'lantern', ['#ff9d3c', '#ffd66b', '#ff6a3c'], 'rise', .05, 5], rays: [40, 'star', ['#ffffff', '#ffb52e', '#fff3c4'], 'rise', .07, 2.6], stars: [46, 'star', ['#ffffff', '#fff3a8', '#cfe3ff'], 'still', 0, 2.6],
  bats: [11, 'bat', ['#1b1230'], 'cross', .16, 4], planes: [8, 'plane', ['#ffffff'], 'cross', .13, 3.6], bits: [90, 'dot', ['#ffffff', '#1929f4', '#9fd0ff'], 'fall', .2, 5], rain: [90, 'drop', ['rgba(226,240,255,.8)'], 'rain', 1.25, 2.4], drizzle: [46, 'drop', ['rgba(226,240,255,.6)'], 'rain', .9, 2.4],
};
const ONCE = ['confetti', 'half', 'bits'], wx = $('wx'), wc = wx.getContext('2d'), SPRITES = {}; let bits = [], since = -1, burst = 0;
const sprite = (shape, color) => SPRITES[shape + color] ??= (() => { const rows = PIX[shape].split(' '), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = rows[0].length; c.height = rows.length; g.fillStyle = color; rows.forEach((r, y) => [...r].forEach((v, x) => { if (v === '1') g.fillRect(x, y, 1, 1); })); return c; })();
const any = (list) => list[Math.floor(Math.random() * list.length)];
function begin() { since = 0; burst = 0; const w = WEATHERS[card.weather]; bits = []; if (!w || state.reducedMotion && w[3] !== 'still') return; const [n, shape, colors, go, speed, px] = w; for (let i = 0; i < n * cl(W / 900, .55, 1); i++) bits.push({ go, s: sprite(shape, any(colors)), x: Math.random() * (card.weather === 'half' ? .47 : 1), y: go === 'still' ? Math.random() * .8 : go === 'cross' ? .06 + Math.random() * .5 : go === 'rise' ? 1.05 + Math.random() * 1.1 : -.05 - Math.random() * (go === 'rain' ? 1 : 1.2), v: speed * (.65 + Math.random() * .8), px: px * (.7 + Math.random() * .6) * cl(U * 1.3, .8, 1.5), r: Math.random() * 6.28, w: (Math.random() - .5) * 3, f: Math.random() * 6.28, late: Math.random() * 3 }); if (go === 'cross') bits.forEach((b, i) => { b.x = -.1 - i * .13; }); }
/* fireworks: up on a tail, then three rings in two colors. They go where there's sky, all around whoever is floating there */
const FIRE = [['#ffd23f', '#fff8e8'], ['#ff6a6a', '#ffd23f'], ['#7ee0ff', '#fff8e8'], ['#fa6fe2', '#7ee0ff'], ['#8df08a', '#fff8e8'], ['#fff3a8', '#ff6a6a']], OVER = [[.17, .17], [.86, .46], [.5, .07], [.27, .84], [.84, .13], [.13, .48], [.74, .86]]; let where = 0;
function rocket() { const [x, y] = OVER[where % OVER.length], at = [x + (Math.random() - .5) * .1, y + (Math.random() - .5) * .06]; bits.push({ go: 'shell', x: at[0] + (Math.random() - .5) * .1, x1: at[0], y: Math.min(1.03, at[1] + .4), y1: at[1], c: FIRE[where++ % FIRE.length], age: 0 }); }
function opens({ x1, y1, c }) { for (const [n, v, color] of [[26, .4, c[0]], [18, .27, c[0]], [11, .13, c[1]]]) for (let i = 0; i < n; i++) { const a = (i + Math.random() * .35) / n * 6.283, q = v * (.92 + Math.random() * .16); bits.push({ go: 'spark', c: color, x: x1, y: y1, vx: Math.cos(a) * q, vy: Math.sin(a) * q, age: 0, life: 1.5 + Math.random() * .6 }); } }
function weather(dt, s) {
  if (since < 0) return; since += dt; wc.clearRect(0, 0, W, H); const t = clock() - zero, stop = ONCE.includes(card.weather) && t > CARD + 1, dry = card.weather === 'rain' && t > ACTS[SUN].to + 4;
  if (card.weather === 'fireworks' && !state.reducedMotion && since > burst && since < 26) { rocket(); burst = since + (since < 12 ? .5 : 1.4) + Math.random() * .4; } const due = [], dot = (x, y, w, alpha) => { wc.globalAlpha = alpha; wc.fillRect(x * W - w / 2, y * H - w / 2, w, w); }, big = 5 * cl(U * 1.3, .8, 1.5);
  bits = bits.filter((b) => {
    let a = 1, sx = 1; const round = Math.min(W, H);
    if (b.go === 'fall') { b.y += b.v * dt; b.x += Math.sin(s * 1.3 + b.f) * .012 * dt; b.r += b.w * dt; sx = Math.cos(s * 4 + b.f); if (b.y > 1.05) { if (stop) return false; b.y = -.05; } }
    else if (b.go === 'sway') { b.y += b.v * dt; b.x += Math.sin(s * .9 + b.f) * .03 * dt; b.r += b.w * .3 * dt; if (b.y > 1.05) b.y = -.05; }
    else if (b.go === 'rise') { b.y -= b.v * dt; b.x += Math.sin(s * .8 + b.f) * .02 * dt; b.r = Math.sin(s * .9 + b.f) * .16; if (b.y < -.08) b.y = 1.06; }
    else if (b.go === 'rain') { b.y += b.v * dt; b.r = 0; if (b.y > 1.05) { if (dry) return false; b.y = -.05; } }
    else if (b.go === 'cross') { b.x += b.v * dt; b.y += Math.sin(s * 1.4 + b.f) * .03 * dt; b.r = card.weather === 'planes' ? -.16 + Math.sin(s + b.f) * .1 : 0; sx = 1; if (b.x > 1.1) b.x = -.12; }
    else if (b.go === 'still') { a = Math.max(0, Math.sin(s * .9 + b.f)) * cl(since - b.late); b.r = 0; }
    else if (b.go === 'shell') { b.age += dt; const k = cl(b.age / .7); wc.fillStyle = '#fff3c4'; for (let i = 0; i < 6; i++) { const e = 1 - Math.pow(1 - cl(k - i * .045), 2); dot(mix(b.x, b.x1, e), mix(b.y, b.y1, e), big * (1 - i * .1), (1 - i / 6) * .85); } if (k === 1) due.push(b); return k < 1; }
    else if (b.go === 'spark') { b.age += dt; const f = Math.pow(.25, dt); b.vx *= f; b.vy = b.vy * f + .07 * dt; b.x += b.vx * dt * round / W; b.y += b.vy * dt * round / H; a = cl((b.life - b.age) * 1.6); if (!a) return false; if (b.age > .9) a *= .55 + .45 * Math.sin(b.age * 31 + b.life * 40); wc.fillStyle = b.c; for (let i = 0; i < 4; i++) dot(b.x - b.vx * i * .035 * round / W, b.y - b.vy * i * .035 * round / H, big * (1 - i * .17), a * (1 - i * .24)); return true; }
    const w = b.s.width * b.px, flap = card.weather === 'bats' ? .62 + .38 * Math.sin(s * 13 + b.f) : 1, h = b.s.height * b.px * flap; wc.save(); wc.globalAlpha = a; wc.translate(b.x * W, b.y * H); wc.rotate(b.r); wc.scale(sx, 1); if (card.weather === 'lanterns') { const g = wc.createRadialGradient(0, 0, 0, 0, 0, w * 1.5); g.addColorStop(0, 'rgba(255,196,96,.4)'); g.addColorStop(1, 'rgba(255,196,96,0)'); wc.fillStyle = g; wc.fillRect(-w * 1.5, -w * 1.5, w * 3, w * 3); } wc.drawImage(b.s, -w / 2, -h / 2, w, h); wc.restore(); return true;
  }); for (const b of due) opens(b); wc.globalAlpha = 1;
}

/* ---- playing ---- */
let mode = 'card', score = [], sp = 0, act = -1, zero = 0, world = 0, last = 0, slow = 0, seen = 0, limiter = null; const hit = [0, 0, 0, 0, 0]; window.__hit = hit;
const bow = (p, v) => { for (const i of p == null ? FLOAT.keys() : [chain ? p + (SIGN ? 1 : 0) : p % 2]) if (FLOAT[i]) FLOAT[i].nod = Math.max(FLOAT[i].nod, v); }; // each nods when it's their name
let wall = false, stuck = 0, heard = -1;
const clock = () => audio.ctx && !wall ? audio.ctx.currentTime : performance.now() / 1000;
function keepTime(ms) { if (wall || !audio.ctx || mode === 'card' || document.hidden) { stuck = ms; return; } if (audio.ctx.currentTime !== heard) { heard = audio.ctx.currentTime; stuck = ms; } else if (ms - stuck > 1600) { const t = clock() - zero; wall = true; zero = clock() - t; } }
function sound() {
  try { if ('audioSession' in navigator) navigator.audioSession.type = 'playback'; } catch {}
  const fresh = !audio.ctx; if (!audio.unlock()) return false;
  if (fresh && audio.ctx) { limiter = audio.ctx.createDynamicsCompressor(); limiter.threshold.value = -5; limiter.knee.value = 4; limiter.ratio.value = 14; limiter.attack.value = .004; limiter.release.value = .22; audio.volume = 2.4; audio.master.gain.value = audio.muted ? 0 : 2.4; audio.master.disconnect(); audio.master.connect(limiter); limiter.connect(audio.ctx.destination); }
  if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume().catch(() => {}); return true;
}
function hold(m) { audio.startHold(m, 0); if (!audio.hold) return; const g = audio.hold.g.gain, n = audio.ctx.currentTime; g.cancelScheduledValues(n); g.setValueAtTime(.0001, n); g.linearRampToValueAtTime(.04, n + 2.6); }
function clearStage() { spellBox.replaceChildren(); line = null; letters = []; guest = false; since = -1; bits = []; wc.clearRect(0, 0, W, H); act = -1; }
function play() { sound(); wall = false; stuck = performance.now(); score = compose(singing()); layout(); sp = 0; clearStage(); world = 0; mode = 'film'; zero = clock() + .05; document.body.dataset.mode = 'film'; state.rings3D.length = 0; }
/* late: the phone stuttered. Skip the sound, but still change rooms and light the letter. */
function fire(e, late) {
  const A = ACTS[e.a], lit = e.i >= 0 && spans[Math.min(e.i, spans.length - 1)];
  if (e.k === 'bed') { audio.startAmbient(A.id); hold(50); return; }
  if (e.k === 'room') { act = e.a; state.roomIdx = A.idx; spell(e.a); if (quick && e.a === SUN) audio.stopHold(); else hold(A.drone); if (e.a) audio.startAmbient(A.id); return; }
  if (e.k === 'song') { guest = true; audio.stopHold(); lastWords(); begin(); bow(null, 1); return; }
  if (e.msg) { const n = Math.ceil(e.msg * letters.length); for (let i = 0; i < n; i++) letters[i].classList.add('on'); bow(e.p, .8); if (e.pop) { bow(1, 1.6); pair = Math.max(pair, .98); } }
  if (late) { if (lit) lit.classList.add('on'); return; }
  if (e.k === 'swell') { state.rings3D.push({ x: 0, y: 0, z: 0, r: .1, maxR: 1.55, age: 0, maxAge: 3, col: A.room.accent }); state.touchPulse = .7; state.touchX = state.touchY = .5; bow(null, .5); return; }
  audio.play(e.v, e.m, { pan: e.pan, vel: e.vel, bright: .7 }); if (e.soft || e.i === undefined && e.desk == null && !e.msg) return;
  let nx = .16 + .68 * (e.u ?? e.msg ?? .5), ny = .34 + .22 * (1 - (e.d ?? 4) / 8);
  if (e.desk != null) { hit[e.desk] = 1; bow(e.p, 1); nx = .5 + (e.desk - 2) * .36 * unit / W; ny = .5 + .36 * unit / H; }
  state.touchX = nx; state.touchY = ny; state.touchPulse = .8; state.rings3D.push({ x: (nx - .5) * 2.4, y: (ny - .5) * 1.5, z: (Math.random() - .5) * .7, r: .06, maxR: .78 + e.vel * .35, age: 0, maxAge: 2.6, col: A.room.accent }); if (state.rings3D.length > 26) state.rings3D.shift();
  if (A.id === 'bells') { const b = state.bells[Math.min(7, Math.floor((e.u ?? .5) * 7.99))]; b.vel += (Math.random() > .5 ? 1 : -1) * 3.2; b.glow = 1; }
  if (lit) { lit.classList.add('on'); bow(e.p, .6); }
}
function finish() { mode = 'after'; document.body.dataset.mode = 'after'; for (const s of letters) s.classList.add('on'); if (chain) return SIGN ? signed() : sungIt(); $('said-it').textContent = `${said(card)}${ending()}${night.name && ` ${night.name}${card.ask ? card.mark : ''}`}${night.from ? ` from ${night.from}` : ''}`; }

function frame(ms) {
  requestAnimationFrame(frame); const dt = cl((ms - last) / 1000, 0, .05); if (last && document.visibilityState === 'visible') { slow += ms - last > 26 ? 1 : -.5; slow = reel ? 0 : Math.max(0, slow); if (++seen > 90 && slow > 40 && quality > .45) { quality *= .72; slow = 0; seen = 0; gpu.resize(W, H); } } last = ms; keepTime(ms);
  const t = mode === 'card' ? -6 + Math.sin(ms / 9000) : clock() - zero, s = ms / 1000;
  if (mode !== 'card') { while (sp < score.length && score[sp].t <= t) { const e = score[sp++]; fire(e, t - e.t > .35); } if (mode === 'film' && t > CARD) { finish(); } }
  $('title')?.classList.toggle('on', mode === 'film' && !quick && t < 3.3); state.noteLabels.length = 0;
  const calm = state.reducedMotion, room = mode === 'card' ? ACTS[0].room : ACTS[Math.max(0, act)].room, k = Math.min(1, dt * 2.2);
  for (const [a, b] of [['curColA', 'cA'], ['curColB', 'cB'], ['curColC', 'cC']]) for (let i = 0; i < 3; i++) state[a][i] += (room[b][i] - state[a][i]) * k;
  if (!calm) { state.camX += (Math.sin(s * .13) * .55 - state.camX) * Math.min(1, dt * 1.4); state.camY += (Math.sin(s * .097 + 1) * .32 - state.camY) * Math.min(1, dt * 1.4); } state.touchPulse = Math.max(0, state.touchPulse - dt * 1.1);
  const energy = audio.ctx && mode !== 'card' ? Math.min(.6, audio.sample() * 1.5) : .22 + .05 * Math.sin(s * .8), b = audio.ctx && mode !== 'card' ? audio.bands : { low: .34, mid: .28, high: .14 }, g = along(NIGHT, t);
  if (gpu.ok) { gpu.gl.uniform3f(G.g, g[1] / 255, g[2] / 255, g[3] / 255); gpu.gl.uniform1f(G.o, g[4]); gpu.render({ t: s, energy, low: Math.min(.8, b.low * 1.1), mid: Math.min(.7, b.mid * 1.25), high: Math.min(.5, b.high * 1.5), colA: state.curColA, colB: state.curColB, colC: state.curColC, camX: state.camX, camY: state.camY, touchX: state.touchX, touchY: state.touchY, pulse: state.touchPulse, calm }); }
  else document.body.style.background = `rgb(${g[1] | 0} ${g[2] | 0} ${g[3] | 0})`; // no 3D graphics: the night still turns into morning
  const A = ACTS[Math.max(0, act)], want = mode === 'card' ? 0 : act < 0 ? 0 : sm((t - A.from) / 1) * (act === SUN ? 1 - .82 * sm((t - CARD + 1.6) / 2.2) : sm((A.to - t) / .8)); world += (want - world) * Math.min(1, dt * 9); fxCanvas.style.opacity = Math.max(mode === 'card' ? .5 : .12, world).toFixed(3);
  for (let i = 0; i < 5; i++) hit[i] *= Math.pow(.05, dt); if (mode === 'card' || act < 0) { fx.clearRect(0, 0, W, H); motes(dt, s); } else render3DWorld(room, dt, s, energy, b); weather(dt, s);
  const two = duo || guest ? 1 : 0; pair += (two - pair) * Math.min(1, dt * (duo ? 3.4 : 1.7)); if (Math.abs(pair - two) < .004) pair = two;
  for (let i = 0; i < FLOAT.length; i++) float(i, t, s, dt, calm);
}
function float(i, t, s, dt, calm) {
  const o = FLOAT[i]; o.cv.hidden = o.glow.hidden = chain ? !o.keys : i === 1 && !pair; if (o.cv.hidden) return;
  const alone = chain ? null : along(KEYS, t), two = chain ? null : along(PAIR, t), bob = calm ? 0 : 1; let [, x, y, h, yaw, pit, lean, axis] = chain ? (o.pose = o.pose ? blend(o.pose, along(o.keys, t), Math.min(1, dt * 7)) : along(o.keys, t)) : alone.map((v, k) => mix(v, two[k], sm(pair)));
  if (chain) s += i * 1.7; else if (H > W && H < 720 && document.body.dataset.mode === 'make') { y = .115; h = mix(190, 172, pair); }
  if (i && !chain) { x = 2 * two[7] - two[1] + (duo ? 0 : (1 - sm(pair)) * .3); yaw = -yaw; lean = -lean; h *= mix(.7, 1, sm(pair)); s += 2.3; o.cv.style.opacity = o.glow.style.opacity = sm(pair).toFixed(3); }
  h *= U; o.nod = Math.max(0, o.nod - dt * 2.2); x = x * W + Math.sin(s * .61 + 1) * h * .022 * bob; y = y * H + (Math.sin(s * 1.05) * .030 - Math.sin(Math.min(1, o.nod) * Math.PI) * .032 * Math.max(1, o.nod * 1.6)) * h * bob; yaw += Math.sin(s * .47) * .07 * bob; lean += Math.sin(s * .73) * .022 * bob;
  const c = o.c, px = Math.round(Math.min(900, h * 1.25 * Math.max(DPR, 1.5))); if (o.cv.width !== px) { o.cv.width = o.cv.height = px; } c.clearRect(0, 0, px, px); drawNoun({ n: o.n, c, yTop: -.56, yaw, pitch: pit, fov: 2.286 * px, hw: px / 2, hh: px / 2 });
  const dim = .2 * (1 - sm(quick || chain ? (t - 3) / 6 : (t - 8) / 22)); if (dim > .004) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(22, 28, 50, ${dim.toFixed(3)})`; c.fillRect(0, 0, px, px); c.globalCompositeOperation = 'source-over'; } // a little darker at night
  const put = (el, k) => { el.style.width = el.style.height = (h * 2 * k).toFixed(1) + 'px'; return `translate(${(x - h * k).toFixed(1)}px,${(y - h * k).toFixed(1)}px)`; }; o.cv.style.transform = put(o.cv, .625) + ` rotate(${lean.toFixed(4)}rad)`; o.glow.style.transform = put(o.glow, 1.2);
}
function motes(dt, s) { for (const p of state.particles3D) { p.y += p.vy * dt * .5; if (p.y < -1.5) p.y = 1.5; const q = project3D(p.x + Math.sin(s * .4 + p.phase) * .1, p.y, p.z); fx.globalAlpha = .16; fx.fillStyle = '#fff6df'; fx.beginPath(); fx.arc(q.x, q.y, p.r * .7, 0, 7); fx.fill(); } fx.globalAlpha = 1; }

/* ---- touch the film and it plays along, in whatever key the night is in ---- */
function along2(nx, ny) { const A = ACTS[act], scale = A.room.scale; triggerAt(nx, ny, { isUser: true, vel: .5, forceMidi: scale[Math.min(scale.length - 1, Math.floor((nx * .72 + (1 - ny) * .28) * scale.length))] + A.move }); }
$('stage').addEventListener('pointerdown', (e) => { if (mode === 'card') return; sound(); if (act < 0) return; along2(e.clientX / W, e.clientY / H); });
addEventListener('keydown', (e) => { const n = e.key.length === 1 ? e.key.toLowerCase().charCodeAt(0) - 97 : -1; if (mode === 'card' || act < 0 || n < 0 || n > 25 || e.target.tagName === 'INPUT' || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; along2(.12 + .76 * n / 25, .32 + .4 * ((n * 7) % 10) / 10); });
document.addEventListener('visibilitychange', () => { if (!audio.ctx || mode === 'card') return; if (document.hidden) audio.ctx.suspend(); else audio.ctx.resume().catch(() => {}); });

/* ---- the card, the maker, the link ---- */
const slug = (n) => encodeURIComponent(n.trim().replace(/ /g, '_')), box = document.body.dataset.box || '';
const linkFor = (n) => { const q = new URLSearchParams(); if (n.say !== 'night') q.set('say', n.say); if (n.from) q.set('from', n.from); return `https://pointcast.xyz/for/${slug(n.name)}${q.size ? '?' + q : ''}`; };
const company = () => { duo = Boolean(card.sides) || castOf(document.body.dataset.mode === 'make' ? cleanName($('who').value).trim() : singing()).length > 1; };
function dress() {
  if (chain) { card = cardOf(SIGN ? night.say : 'pass'); seat(mine ? [...chain, mine] : chain); route(); layout(); if (SIGN) { for (const el of document.querySelectorAll('[data-name]')) el.textContent = night.name; document.documentElement.style.setProperty('--big', bigFor(night.name) + 'px'); } return; }
  card = cardOf(night.say); company(); FLOAT[0].n = hostOf(card); FLOAT[1].n = guestOf(card); route(); layout(); for (const el of document.querySelectorAll('[data-name]')) el.textContent = night.name; for (const el of document.querySelectorAll('[data-from]')) { el.textContent = night.from ? `from ${night.from}` : ''; }
  $('tune').textContent = card.ask ? "it goes up at the end because it's a question." : card.both ? night.from && night.name ? 'that tune is both your names.' : '' : `the tune at the end is ${card.song || 'your own'}.`; const w = night.name ? null : wordSize(); document.documentElement.style.setProperty('--big', (w ? w.size * w.rows.length * 1.16 : bigFor(night.name)) + 'px');
  if (made) document.title = `a small film for ${night.name}`; if (night.name && (made || !card.ask && !card.both)) { const a = document.createElement('a'); a.href = `/clips/for/${slug(night.name)}?say=${card.id}`; a.textContent = 'make it a video'; $('tune').append(' ', a); } answers();
}
/* what you can say back. A question comes with its answers, and an answer comes with two things to say to that. Tapping one sends a film the other way */
const asks = '/icebreakers/', backTo = () => { const q = new URLSearchParams(); if (night.from) q.set('for', night.from); if (night.name) q.set('from', night.name); return asks + (q.size ? `?${q}` : ''); };
function replyLink(key) {
  if (card.ask) { const q = new URLSearchParams({ ...(night.from && { say: card.id }), a: key }); if (night.name) q.set('from', night.name); return night.from ? `/for/${slug(night.from)}?${q}` : `${asks}${card.slug}?${q}`; }
  const q = new URLSearchParams({ say: key }); if (night.name) q.set('from', night.name); return `/for/${slug(night.from)}?${q}`;
}
function answers() {
  const kind = made ? '' : card.ask ? 'ask' : card.both ? 'answer' : '', list = kind && (card.ask || night.from) ? card.answers || [] : []; if (kind) document.body.dataset.kind = kind; else delete document.body.dataset.kind;
  $('answers').hidden = !list.length; $('answers').replaceChildren(...list.map(([key, say]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'go'; b.textContent = say; b.addEventListener('click', () => share(new URL(replyLink(key), 'https://pointcast.xyz').href, night.from ? `${say}, ${night.from}` : say, $('sent'), night.from ? `paste it to ${night.from}.` : 'paste it anywhere.')); return b; }));
  if (kind) { if (!box) $('another').textContent = card.ask ? night.from ? `ask ${night.from} one` : 'ask somebody one' : 'ask another'; if (!list.length && card.ask) $('sent').textContent = `now go tell ${night.from || 'somebody'}.`; }
}
let made = false, mine = '', added = false;
function show(view) { mode = 'card'; if (audio.ctx) { audio.stopHold(); audio.stopAmbient(); } clearStage(); document.body.dataset.mode = view; dress(); state.roomIdx = ACTS[0].idx; }
const read = () => ({ name: cleanName($('who').value).trim(), from: cleanName($('from').value).trim(), say: (document.querySelector('input[name=say]:checked') || {}).value || 'night' });
let typed = '';
/* a long name shrinks to fit the box it's typed in */
const fit = () => { const el = $('who'); el.style.fontSize = ''; if (el.value) el.style.fontSize = Math.max(17, sizeFor(el.value.toLowerCase(), el.clientWidth * .95, parseFloat(getComputedStyle(el).fontSize))) + 'px'; };
if (!PASS) $('who').addEventListener('input', () => {
  const v = cleanName($('who').value); company();
  if (v.length > typed.length && v.startsWith(typed) && SINGS.test(v.at(-1)) && sound()) { const cast = singers(v), p = cast.length - 1, q = cast[p].notes.at(-1); if (q) { audio.play('cricket', 62 + (p ? 12 : 0) + PENT[q.d], { pan: p ? .35 : 0, vel: .5, bright: .7 }); state.touchX = .3 + .4 * Math.random(); state.touchY = .3; state.touchPulse = .8; bow(p, 1); } }
  typed = v; $('told').textContent = ''; fit();
});
if (!PASS) for (const el of document.querySelectorAll('input[name=say]')) el.addEventListener('change', () => { FLOAT[1].n = guestOf(cardOf(el.value)); bow(1, 1); });
const ready = () => { const n = read(); if (!n.name) { $('told').textContent = 'who is it for?'; $('who').focus(); return null; } night = n; dress(); return n; };
if (!PASS) $('make').addEventListener('submit', (e) => { e.preventDefault(); const n = ready(); if (!n) return; document.activeElement?.blur(); made = true; document.body.classList.add('made'); answers(); $('another').textContent = 'change it'; if (!document.body.dataset.preview) try { history.pushState(null, '', new URL(linkFor(n)).pathname + new URL(linkFor(n)).search); } catch {} setTimeout(play, 120); });
async function share(url, title, told, paste = 'paste it to them.') {
  if (document.body.dataset.preview) { told.textContent = 'sending switches on when this is live. for now you can watch it here.'; return; }
  try { if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title, url }); told.textContent = 'sent.'; return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); told.textContent = `link copied. ${paste}`; } catch { told.textContent = url; }
}
const send = (told) => share(linkFor(night), card.ask ? `${said(card)}, ${night.name}${card.mark}` : `a small film for ${night.name}`, told);
/* pass it on: put your name on the end, see who you are, and send it to whoever's next */
const names = () => mine && !added ? [...chain, mine] : chain, togo = () => { const k = PASS.full - names().length; return k > 1 ? `${k} to go.` : k ? 'one more and it’s finished.' : 'that’s all eight.'; };
function hello(field, says) { mine = cleanName($(field).value).trim(); if (!SINGS.test(mine)) mine = ''; const at = seat(names()); layout(); $(says).textContent = mine ? `you’re ${PASS.who[at.at(-1)]}.` : ''; $('again').textContent = mine ? 'hear it with you' : 'again'; if (SIGN && field === 'mine') $('by').textContent = `from ${list(names())}`; if (mine && sound()) { const q = lineTune(mine).notes.at(-1); if (q) { audio.play('bell', 72 + PENT[q.d], { vel: .5 }); bow(names().length - 1, 1); } } }
function sungIt() { const done = chain.length >= PASS.full; $('said-it').textContent = `pass it on. ${chain.join(', ')}.`; $('mine').hidden = $('which').hidden = added || done; $('anew').hidden = !done; $('again').textContent = mine ? 'hear it with you' : 'again'; $('on').textContent = done ? 'send it round' : 'pass it on'; $('sent').textContent = done ? 'finished. eight people made that.' : added ? togo() : ''; layout(); }
function join() { if (!mine || added) return; chain = [...chain, mine]; added = true; mine = ''; try { const u = new URL(SIGN ? signLink() : `https://pointcast.xyz/pass/${chain.map(slug).join('/')}`); history.replaceState(null, '', u.pathname + u.search); } catch {} dress(); }
/* the card everybody signs. One link asks for names, and the other, sealed, goes to whoever it's for */
const signLink = (sealed) => `https://pointcast.xyz/sign/${[night.name, ...names()].map(slug).join('/')}?${new URLSearchParams({ say: card.id, ...(sealed && { sealed: 1 }) })}`, list = (a) => (a.length < 2 ? a[0] || '' : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);
function signed() { const full = chain.length >= PASS.full; $('said-it').textContent = `${said(card)}${ending()} ${night.name}. from ${list(chain)}.`; $('by').textContent = `from ${list(chain)}`; if (!SIGN.sealed) { $('mine').hidden = $('which').hidden = added || full; $('on').hidden = full; $('again').textContent = mine ? 'hear it with you' : 'again'; $('sent').textContent = full ? 'that’s twelve. the card is full.' : ''; } layout(); }
if (SIGN) {
  const all = () => names().length, tap = (id, fn) => $(id)?.addEventListener('click', fn);
  if ($('who')) {
    $('who').addEventListener('input', () => { const v = cleanName($('who').value); if (v.length > typed.length && v.startsWith(typed) && SINGS.test(v.at(-1)) && sound()) { const q = lineTune(v).notes.at(-1); if (q) { audio.play('cricket', 62 + PENT[q.d], { vel: .5, bright: .7 }); bow(-1, 1); } } typed = v; $('told').textContent = ''; fit(); });
    $('from').addEventListener('input', () => hello('from', 'told')); for (const el of document.querySelectorAll('input[name=say]')) el.addEventListener('change', () => { night.say = el.value; dress(); bow(-1, 1); });
    $('make').addEventListener('submit', (e) => { e.preventDefault(); const to = cleanName($('who').value).trim(); if (!SINGS.test(to)) { $('told').textContent = 'who is it for?'; $('who').focus(); return; } if (!mine) { $('told').textContent = 'and who are you?'; $('from').focus(); return; } document.activeElement?.blur(); night.name = to; join(); setTimeout(play, 120); });
  }
  $('mine')?.addEventListener('input', () => hello('mine', 'which'));
  $('join')?.addEventListener('submit', (e) => { e.preventDefault(); if (!mine && !added) { $('which').textContent = 'put your name on it first.'; $('mine').focus(); return; } document.activeElement?.blur(); share(signLink(), `sign ${night.name}’s card`, $('sent'), 'paste it to whoever’s next.'); });
  tap('give', () => { document.activeElement?.blur(); if (all()) share(signLink(true), `a card for ${night.name}`, $('sent'), `paste it to ${night.name}.`); }); tap('again', () => { join(); if ($('which')) $('which').textContent = ''; play(); });
} else if (PASS) {
  $('first').addEventListener('input', () => hello('first', 'told')); $('mine').addEventListener('input', () => hello('mine', 'which'));
  $('make').addEventListener('submit', (e) => { e.preventDefault(); if (!mine) { $('told').textContent = 'who are you?'; $('first').focus(); return; } document.activeElement?.blur(); join(); setTimeout(play, 120); });
  $('join').addEventListener('submit', (e) => { e.preventDefault(); const all = names(), n = all.length; if (!mine && !added && n < PASS.full) { $('which').textContent = 'put your name on it first.'; $('mine').focus(); return; } document.activeElement?.blur(); share(`https://pointcast.xyz/pass/${all.map(slug).join('/')}`, n >= PASS.full ? 'a song eight people made' : 'pass it on', $('sent'), n >= PASS.full ? 'send it to everybody on it.' : `paste it to whoever’s next. ${togo()}`); });
  $('again').addEventListener('click', () => { join(); $('which').textContent = ''; $('again').textContent = 'again'; play(); });
} else { $('send').addEventListener('click', () => { if (ready()) send($('told')); }); $('send-now').addEventListener('click', () => send($('sent'))); $('again').addEventListener('click', play); }
$('play')?.addEventListener('click', play);
if (box) $('another').textContent = 'back to the box';
if (!PASS) $('another').addEventListener('click', () => { if (box) { location.href = box; return; } if (document.body.dataset.kind) { location.href = backTo(); return; } if (!made) { $('who').value = ''; typed = ''; } $('told').textContent = $('sent').textContent = ''; show('make'); fit(); if (!document.body.dataset.preview) try { history.pushState(null, '', '/for/'); } catch {} });
$('mute').addEventListener('click', () => { audio.muted = !audio.muted; if (audio.master) audio.master.gain.setTargetAtTime(audio.muted ? 0 : audio.volume, audio.ctx.currentTime, .05); $('mute').setAttribute('aria-pressed', audio.muted); $('mute').textContent = audio.muted ? 'sound off' : 'sound on'; });
addEventListener('resize', () => { if (mode === 'card') dress(); else layout(); if (!PASS || SIGN && $('who')) fit(); }); addEventListener('popstate', () => location.reload());
night = { name: cleanName(document.body.dataset.for).trim(), from: cleanName(document.body.dataset.by).trim(), say: card.id };
state.inRoom = true; state.autoConduct = false; state.openPlay = true; route(); state.roomIdx = ACTS[0].idx; for (const [k, c] of [['curColA', 'cA'], ['curColB', 'cB'], ['curColC', 'cC']]) state[k] = [...ACTS[0].room[c]];
show(document.body.dataset.mode === 'open' ? 'open' : 'make'); requestAnimationFrame(frame); document.fonts?.ready.then(() => { if (mode === 'card') dress(); });
reel?.ready({ audio, compose, singing, fire, sound, play, dress, spellBox, wordSize, ending, bigFor, get night() { return night; }, reset() { audio.ctx = null; audio.ready = false; audio.hold = null; audio.amb = null; clearStage(); pair = 0; state.rings3D.length = 0; for (const b of state.bells) { b.vel = 0; b.glow = 0; } for (const o of FLOAT) o.nod = 0; hit.fill(0); }, get zero() { return zero; }, get end() { return CARD; }, get quick() { return quick; } });
})();
