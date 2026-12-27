/* weightless, for someone. pointcast.xyz/for/
 * The first part is Tone Bloom's Field Edition, by Antigravity (docs/loom/tone-bloom-office-noun-3d, PR 2387): the mist, the sound engine,
 * the six rooms and the Noun. Changed here: the mist takes a night-to-morning grade, the desk orbs light when they sound, and the Noun can travel.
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
    /* who floats beside him when there are two names. The ending picks: night brings the moon, christmas brings the snowman, birthday brings the cake, thanks brings the donut, thinking brings the star. Official CC0 Nouns art */
    const FRIENDS = {
      night: nounFrom({"2":"#000000","5":"#2b83f6","7":"#ffffff","26":"#fffdf2","27":"#5648ed","76":"#f9f4e6","77":"#cfc9b8"}, ["0x0015171f093a1b01000d1b01000d1b01000d1b01000d1b01000d1b01000d1b01000b1b","0x0018131c0e011a0100011a0100011a0500011a0100011a0100011a0500011a0100011a0100011a","0x00031a16060700064c0c00034c034d044c0800044c034d074c0500044c024d064c014d034c04000e4c014d014c0300124c0200054c014d084c014d034c0100024c014d124c024d124c014d4e4c0100124c02000f4c014d024c0300054c0202064c024d014c04000b4c034d024c0500064c014d034c014d034c08000a4c0c00064c0700","0x000b17100703000605010006050300010502070202010501000105020702020505020702020305020702020205020001050207020201050100010502070202020502000105020702020105010001050207020201050300060501000605"]),
      christmas: nounFrom({"1":"#d22209","2":"#000000","6":"#7cc4f2","7":"#ffffff","23":"#f3322c","44":"#4bea69","78":"#f9e8dd","101":"#9f4b27","131":"#ff7216"}, ["0x0015171f093a0101000d0101000d0101000d0101000d0101000d0101000d0101000b01","0x0015151f0c032c0300062c0300062c0300032c0302030006020300060203000302032c0300062c0300062c0300032c03020300060203000302","0x00021b16040a000307120007071000010701020207010202070d0006830507040001650100016507000907050003650100016504000207010201070102010701020207020001170300016501000265050007070200011703000165030001650400014e0117014e0117014e0117014e0117014e0117024e02000165030001650400014e0117014e0117014e0117014e0117014e0117030001650500026501000d070100016507000f07016507001007060011070600120705001207050012070500020701060507040605070700020701060a07010601070106070007060507040615000106160001060300","0x000b171007030006020100060203000102020703020100010202070702020705020207040202000102020703020100010202070402020001020207030201000102020703020300060201000602"]),
      birthday: nounFrom({"2":"#000000","6":"#7cc4f2","7":"#ffffff","15":"#ffc110","30":"#ff638d","35":"#b9185c","48":"#e8705b","50":"#fff671","53":"#26b1f3","56":"#e9265c"}, ["0x0015171f093a3801000d3801000d3801000d3801000d3801000d3801000d3801000b38","0x0015171f090200021e0200021e0200021e0400021e0200021e0200021e0200021e0200021e0200021e0200041e0200021e0200021e0200021e0300011e0200021e0200021e0500011e0200021e0200021e0200021e0200021e0200021e0200041e0200021e0200021e0200021e0300011e0200021e0200021e0500011e0200021e0200021e0200021e0200021e0200021e0200021e","0x00021a1406050001300400013003000130090001300132013002000130013201300100013001320130080001300132010f020001300132010f010001300132010f0900010f0400010f0300010f0900030602000306010003060800013502060200013502060100013502060600101e0300051e0607071e0200041e0807061e0200041e0807051e010702000107031e0907031e020702000207021e0e0702000207021e0e0702000207011e0f0702001207020012070200011e0107021e0207051e0207021e0207011e0100011e0107011e0207021e0507021e0207021e0107151e","0x000b17100703000623010006230300012302070202012301000123020702020523020702020323020702020223020001230207020201230100012302070202022302000123020702020123010001230207020201230300062301000623"]),
      thanks: nounFrom({"2":"#000000","3":"#e5e5de","5":"#2b83f6","7":"#ffffff","14":"#ae3208","31":"#fee3f3","33":"#1f1d29","44":"#4bea69","52":"#ab36be","53":"#26b1f3","54":"#fa6fe2","55":"#ffe939","56":"#e9265c","57":"#f38b7c"}, ["0x0015171f093a0e01000d0e01000d0e01000d0e01000d0e01000d0e01000d0e01000b0e","0x0015121f0e0434010302340203023402030234020302340203023402030234020302340203023402030234020302340103","0x00031a16060700013505360c00023601350436011f023608000a36011f03360500083601370536023804000236021f013601380336013706360300073601380136013905360135023602000736053902360135033601000436013702360139040001390636012c0136022c01360137013601390600013902370336012c06360139060001390c360139060001390836013503360139060001390336021f03360135033602390400013902360135043601000736053903360135023602000436011f06360238053603000236011f0436013508360400073601350421013703360500023601380936013701360800013809360c000136022c03360700","0x000b17100703000605010006050300010502070202010501000105020702020505020702020305020702020205020001050207020201050100010502070202020502000105020702020105010001050207020201050300060501000605"]),
      thinking: nounFrom({"2":"#000000","7":"#ffffff","15":"#ffc110","23":"#f3322c","50":"#fff671","91":"#9f21a0","97":"#d4a015"}, ["0x0015171f093a5b01000d5b01000d5b01000d5b01000d5b01000d5b01000d5b01000b5b","0x0016141d0c0100010f0600030f0100010f0200010f0100010f0200010f0600030f0300070f0300030f0600010f0700010f0300","0x00021b17050a0002611000013202000161023201611200016102320161110001610432016103000132010001320500013204000161043201610400013205000332020001610632016102000132010001320500013203000161063201610c00026108320261080002610c32026104000261103202610100016114320261143201610100026110320261040002610c320261080001610a3201610a0001610a32016106000132020001610732036102320161080001610c3201610700016106320261063201610600016104320261020002610432016106000161023202610600026102320161070002610a0002610400","0x000b17100703000617010006170300011702070202011701000117020702020517020702020317020702020217020001170207020201170100011702070202021702000117020702020117010001170207020201170300061701000617"])
    };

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
          const fs = this._compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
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
   The letters of a name become a tune. Six rooms play it, one after another, and spell it in light. */
const $ = (id) => document.getElementById(id), B = 60 / 66;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, p) => a + (b - a) * p;
const SAY = { night: 'good night', christmas: 'merry christmas', birthday: 'happy birthday', thanks: 'thank you', thinking: 'thinking of you', hello: 'hello' };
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

/* ---- the night: keys step down D, G, C ---- */
const PLAN = [['crickets', 8, 62, .47, [0, 2]], ['bells', 8, 62, .79, [0, 3]], ['campfire', 8, 55, .46, [0, 1]], ['bowls', 8, 60, .6, [0, 1]], ['office-noun', 12, 60, .45, [0, 1, 3]], ['sunbreak', 12, 60, .5, [0, 2, -1]]];
const INTRO = 4.2; let at0 = INTRO;
const ACTS = PLAN.map(([id, beats, root, vel, ch]) => { const room = ROOMS.find((r) => r.id === id), a = { id, room, idx: ROOMS.indexOf(room), root, vel, ch, beats, from: at0, to: at0 + beats * B }; at0 = a.to; return a; });
const LAST = ACTS[5], CARD = LAST.from + 9.6 * B, END = LAST.to;
const DESK = ['press', 'kitchen', 'rail', 'bell', 'sunbreak'], DESK_VOICE = [null, 'kitchen']; // at the desk the first name types and the second makes the coffee
const OCTAVE = [12, 0, -12, 12];
/* when name p of P sings in room a: [its first beat, how many beats it has]. Alone, it sings in every room. Two names take a room each,
   answer each other at the campfire, chase each other over the bowls, share the desk, and sing together at sunrise */
function turn(a, p, P) {
  if (P === 1) return [1, a === 4 ? 4.6 : a === 5 ? 6.4 : 6];
  if (a < Math.min(P, 4)) return a === p ? [1, 6] : null;
  return a === 2 ? [1 + p * 3.25, 3] : a === 3 ? [1 + p, 5] : a === 4 ? [1 + p * .25, 4.4] : [1, 6.4];
}
function compose(name) {
  const cast = singers(name), P = cast.length, letters = cast.reduce((n, T) => n + T.notes.length, 0), S = [], add = (a, beat, o) => S.push({ t: ACTS[a].from + beat * B, a, ...o });
  S.push({ t: .5, a: 0, k: 'bed' }, { t: 1.3, a: 0, k: 'n', v: 'cricket', m: 62, vel: .3, pan: -.3 }, { t: 2.5, a: 0, k: 'n', v: 'cricket', m: 69, vel: .32, pan: .3 });
  ACTS.forEach((A, a) => {
    const voice = A.room.voice; add(a, 0, { k: 'room' });
    A.ch.forEach((c, i) => { const chord = c < 0 ? [48, 55, 60, 64, 67, 72] : A.room.chords[c]; add(a, i * 4, { k: 'swell' }); chord.forEach((m, j) => add(a, i * 4 + j * (a === 3 ? .3 : .13), { k: 'n', v: voice, m, vel: A.vel * .72, pan: (j / (chord.length - 1) - .5) * 1.1, soft: 1 })); });
    cast.forEach((T, p) => {
      const go = turn(a, p, P); if (!go) return;
      const [first, room] = go, n = T.notes.length, len = a === 4 ? n * .5 : T.len, f = Math.min(1.25, room / len), twice = a < 4 && room > 4 && len * 2 + .5 <= room, up = P > 1 ? OCTAVE[p] : 0, loud = (up > 0 ? .8 : 1) * (P > 1 && a > P ? .88 : 1), side = p % 2 ? .4 : -.4;
      for (let r = 0; r < (twice ? 2 : 1); r++) T.notes.forEach((q, i) => add(a, first + (a === 4 ? i * .5 * Math.min(1, f) : (q.at + r * (len + .5)) * (twice ? 1 : f)), { k: 'n', v: a === 4 ? DESK_VOICE[p % 2] ?? voice : voice, m: A.root + up + PENT[q.d], vel: A.vel * (q.v ? 1.08 : .92) * loud, pan: n > 1 ? (i / (n - 1) - .5) * (P > 1 ? .3 : .9) + (P > 1 ? side : 0) : P > 1 ? side : 0, i: r ? -1 : q.k, u: letters > 1 ? q.k / (letters - 1) : .5, desk: a === 4 ? p % 2 : null, d: q.d, p }));
    });
    if (a === 4) [[1.4 + Math.min(4.6, Math.max(...cast.map((T) => T.notes.length)) * .5), 3, 84, .26], [7, 1, 69, .5], [8, 2, 43, .6], [9, 4, 79, .44], [10, 0, 76, .34], [10.5, 0, 72, .34]].forEach(([b, i, m, vel]) => add(a, b, { k: 'n', v: DESK[i], m, vel, pan: (i - 2) * .3, desk: i }));
    if (a === 5) { const end = [72, 76, 79][(cast[0].notes.at(-1)?.d ?? 0) % 3]; [[8.6, 'sunbreak', end, .46], [9.6, 'bell', 79, .3], [10.4, 'bell', 84, .28]].forEach(([b, v, m, vel]) => add(a, b, { k: 'n', v, m, vel, pan: 0, soft: 1 })); }
  });
  return S.sort((x, y) => x.t - y.t);
}

/* ---- layers ---- */
const spellBox = $('spells'), FLOAT = [[OFFICE_NOUN_CC0, ''], [FRIENDS.night, '2']].map(([n, id]) => ({ n, cv: $('noun' + id), glow: $('glow' + id), c: $('noun' + id).getContext('2d'), nod: 0 }));
let duo = false, pair = 0, U = 1, unit = 1, quality = 1;
gpu.resize = function (w, h) { const k = quality * (w * h > 900000 ? .62 : 1); this.canvas.width = Math.max(1, Math.round(w * k)); this.canvas.height = Math.max(1, Math.round(h * k)); if (this.gl) this.gl.viewport(0, 0, this.canvas.width, this.canvas.height); };
const G = gpu.ok ? { g: gpu.gl.getUniformLocation(gpu.gl.getParameter(gpu.gl.CURRENT_PROGRAM), 'uGrade'), o: gpu.gl.getUniformLocation(gpu.gl.getParameter(gpu.gl.CURRENT_PROGRAM), 'uOver') } : null;
if (!gpu.ok) document.documentElement.classList.add('plain');
const NIGHT = [[-9, 40, 56, 92, .6], [0, 36, 50, 88, .62], [ACTS[0].from + 4, 72, 100, 134, .6], [ACTS[1].from + 4, 106, 124, 168, .58], [ACTS[2].from + 4, 170, 120, 102, .54], [ACTS[3].from + 4, 222, 200, 172, .46], [ACTS[4].from + 5, 248, 238, 226, .42], [LAST.from + 5, 252, 236, 218, .4], [CARD + 2, 255, 238, 222, .36], [CARD + 9, 255, 240, 226, .34]];
const along = (K, t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], p = sm((t - a[0]) / (b[0] - a[0])); return a.map((v, k) => mix(v, b[k], p)); };
let KEYS = [], PAIR = []; // where he floats alone, and where he floats with company: his friend mirrors him across the last number
function layout() {
  W = innerWidth; H = innerHeight; DPR = Math.min(devicePixelRatio || 1, 2); gpu.resize(W, H); fxCanvas.width = W * DPR; fxCanvas.height = H * DPR; fx.setTransform(DPR, 0, 0, DPR, 0, 0);
  U = Math.min(H, W * 1.5) / 1080; unit = Math.min(W, H) * .92 / 3.2; const tall = H > W, flat = !tall && H < 520, cx = flat ? .13 : .5, low = !tall && H < 660, up = tall ? .255 : flat ? .46 : low ? .18 : .205, big = tall ? Math.min(330, .215 * H / U) : flat ? 330 : low ? 225 : 270, at = (a, p) => mix(ACTS[a].from, ACTS[a].to, p);
  const dk = Math.min(1.34 * unit / U, 420), dy = (H / 2 + .09 * unit - dk * U / 2) / H;
  KEYS = [[-9, cx, up, big, .22, .06, 0], [2.6, cx, up, big, .22, .06, 0], [4.5, tall ? .2 : .24, .46, 245, .6, .08, -.08], [5.9, .2, .68, 235, .72, .08, -.05], [at(0, .6), .34, .68, 255, .32, .02, -.03], [at(1, .15), .5, .735, 255, 0, -.05, .02], [at(1, .8), .62, .735, 260, -.26, -.06, .03], [at(2, .3), .75, .67, 270, -.52, 0, .04], [at(2, .85), .66, .56, 275, -.4, .07, 0], [at(3, .25), .5, tall ? .35 : .27, 280, -.08, .14, 0], [at(3, .85), .5, tall ? .35 : .27, 284, .14, .14, 0], [at(4, .12), .5, dy, dk, .2, .05, 0], [at(4, .5), .5, dy, dk, -.2, .05, 0], [at(4, .88), .5, dy, dk, .1, .04, 0], [at(5, .3), cx, up, big, .28, .03, 0], [CARD, cx, up, big * .98, -.16, .05, 0], [CARD + 9, cx, up, big, .14, .05, 0]].map((k) => [...k, .5]);
  const off = (h) => Math.min(flat ? .052 : .34, .47 * h * U / W), both = big * (tall ? .88 : .92), c2 = flat ? .15 : .5, top = c2 - off(both), bowl = [.5 - off(258), tall ? .35 : .27, 258], dk2 = dk * .88, desk = [.5 - off(dk2), dy + (dk - dk2) * U / 2 / H, dk2];
  PAIR = [[-9, top, up, both, .26, .06, 0, c2], [2.6, top, up, both, .26, .06, 0, c2], [4.5, tall ? .2 : .26, .46, 232, .5, .08, -.06, .5], [5.9, .2, .68, 226, .6, .08, -.05, .5], [at(0, .6), .22, .69, 236, .36, .03, -.03, .5], [at(1, .15), .21, .72, 238, .3, -.03, .02, .5], [at(1, .8), .2, .71, 242, .42, -.04, -.02, .5], [at(2, .3), .21, .67, 252, .5, 0, -.04, .5], [at(2, .85), .25, .57, 252, .36, .06, 0, .5], [at(3, .25), ...bowl, .2, .14, 0, .5], [at(3, .85), ...bowl, -.06, .14, 0, .5], [at(4, .12), ...desk, .2, .05, 0, .5], [at(4, .5), ...desk, -.1, .05, 0, .5], [at(4, .88), ...desk, .16, .04, 0, .5], [at(5, .3), top, up, both, .3, .03, 0, c2], [CARD, top, up, both, .1, .05, 0, c2], [CARD + 9, top, up, both, .24, .05, 0, c2]];
}

/* ---- spelling the name ---- */
const FACE = '300 100px Jost, Futura, "Century Gothic", "Avenir Next", system-ui, sans-serif', meter = document.createElement('canvas').getContext('2d');
const across = () => Math.min(W * (W > H && H < 520 ? .7 : .84), 1000);
const sizeFor = (name, wide, most) => { meter.font = FACE; return Math.min(most, wide / Math.max(.3, meter.measureText(name).width / 100)); };
const JOINS = /[\u0590-\u08ff\u0900-\u0dff\u0e00-\u0fff\u1000-\u109f\u1780-\u17ff]/;
let spans = [], line = null, night = { name: '', from: '', say: 'night' };
function spell(a) {
  const old = line; if (old) { old.classList.add('gone'); setTimeout(() => old.remove(), 1500); } const id = ACTS[a].id, el = document.createElement('div'); el.className = 'spell ' + id + (duo ? ' duo' : ''); el.setAttribute('aria-hidden', 'true');
  const size = sizeFor(night.name, across(), Math.min(W * .27, H * .19, 168)); el.style.fontSize = size + 'px'; spans = []; const whole = JOINS.test(night.name), chars = whole ? [{ ch: night.name, who: 0 }] : lineOf(night.name), n = chars.filter(({ ch }) => ch !== ' ').length; let k = 0;
  for (const { ch: c, who } of chars) { if (/\p{M}/u.test(c) && spans.length) { spans[spans.length - 1].textContent += c; continue; } const s = document.createElement('span'); s.textContent = c === ' ' ? ' ' : c; if (who < 0 || QUIET.test(c)) s.className = 'on quiet'; else { const u = n > 1 ? k / (n - 1) - .5 : 0; s.style.setProperty('--u', u.toFixed(3)); s.style.setProperty('--w', Math.sin(k * 1.25).toFixed(3)); s.style.setProperty('--c', (1 - 4 * u * u).toFixed(3)); spans.push(s); k++; } el.append(s); }
  spellBox.append(el); line = el;
}

/* ---- playing ---- */
let mode = 'card', score = [], sp = 0, act = -1, zero = 0, world = 0, last = 0, slow = 0, seen = 0, limiter = null; const hit = [0, 0, 0, 0, 0]; window.__hit = hit;
const bow = (p, v) => { for (const i of p == null ? [0, 1] : [p % 2]) FLOAT[i].nod = Math.max(FLOAT[i].nod, v); }; // each nods when it's their name
state.inRoom = true; state.autoConduct = false; state.openPlay = true; state.roomIdx = ACTS[0].idx; for (const [k, c] of [['curColA', 'cA'], ['curColB', 'cB'], ['curColC', 'cC']]) state[k] = [...ACTS[0].room[c]];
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
function play() { sound(); wall = false; stuck = performance.now(); score = compose(night.name); sp = 0; act = -1; spellBox.replaceChildren(); line = null; world = 0; mode = 'film'; zero = clock() + .05; document.body.dataset.mode = 'film'; state.rings3D.length = 0; }
/* late: the phone stuttered. Skip the sound, but still change rooms and light the letter. */
function fire(e, late) {
  const A = ACTS[e.a], lit = e.i >= 0 && spans[Math.min(e.i, spans.length - 1)];
  if (late && e.k !== 'room' && e.k !== 'bed') { if (lit) lit.classList.add('on'); return; }
  if (e.k === 'bed') { audio.startAmbient('crickets'); hold(50); return; }
  if (e.k === 'room') { act = e.a; state.roomIdx = A.idx; spell(e.a); hold([50, 55, 55, 48, 48, 53][e.a]); if (['crickets', 'campfire', 'office-noun'].includes(A.id)) { if (e.a) audio.startAmbient(A.id); } else audio.stopAmbient(); return; }
  if (e.k === 'swell') { state.rings3D.push({ x: 0, y: 0, z: 0, r: .1, maxR: 1.55, age: 0, maxAge: 3, col: A.room.accent }); state.touchPulse = .7; state.touchX = state.touchY = .5; bow(null, .5); return; }
  if (e.soft || e.i === undefined && e.desk == null) { audio.play(e.v, e.m, { pan: e.pan, vel: e.vel, bright: .7 }); return; }
  audio.play(e.v, e.m, { pan: e.pan, vel: e.vel, bright: .7 }); let nx = .16 + .68 * (e.u ?? .5), ny = .34 + .22 * (1 - (e.d ?? 4) / 8);
  if (e.desk != null) { hit[e.desk] = 1; bow(e.p, 1); nx = .5 + (e.desk - 2) * .36 * unit / W; ny = .5 + .36 * unit / H; }
  state.touchX = nx; state.touchY = ny; state.touchPulse = .8; state.rings3D.push({ x: (nx - .5) * 2.4, y: (ny - .5) * 1.5, z: (Math.random() - .5) * .7, r: .06, maxR: .78 + e.vel * .35, age: 0, maxAge: 2.6, col: A.room.accent }); if (state.rings3D.length > 26) state.rings3D.shift();
  if (A.id === 'bells') { const b = state.bells[Math.min(7, Math.floor((e.u ?? .5) * 7.99))]; b.vel += (Math.random() > .5 ? 1 : -1) * 3.2; b.glow = 1; }
  if (lit) { lit.classList.add('on'); bow(e.p, .6); }
}
function finish() { mode = 'after'; document.body.dataset.mode = 'after'; $('said-it').textContent = `${SAY[night.say]}, ${night.name}${night.from ? `. from ${night.from}` : ''}`; }

function frame(ms) {
  requestAnimationFrame(frame); const dt = cl((ms - last) / 1000, 0, .05); if (last && document.visibilityState === 'visible') { slow += ms - last > 26 ? 1 : -.5; slow = Math.max(0, slow); if (++seen > 90 && slow > 40 && quality > .45) { quality *= .72; slow = 0; seen = 0; gpu.resize(W, H); } } last = ms; keepTime(ms);
  const t = mode === 'card' ? -6 + Math.sin(ms / 9000) : clock() - zero, s = ms / 1000;
  if (mode !== 'card') { while (sp < score.length && score[sp].t <= t) { const e = score[sp++]; fire(e, t - e.t > .35); } if (mode === 'film' && t > CARD) { finish(); } }
  $('title').classList.toggle('on', mode === 'film' && t < 3.3); state.noteLabels.length = 0;
  const calm = state.reducedMotion, room = mode === 'card' ? ACTS[0].room : ACTS[Math.max(0, act)].room, k = Math.min(1, dt * 2.2);
  for (const [a, b] of [['curColA', 'cA'], ['curColB', 'cB'], ['curColC', 'cC']]) for (let i = 0; i < 3; i++) state[a][i] += (room[b][i] - state[a][i]) * k;
  if (!calm) { state.camX += (Math.sin(s * .13) * .55 - state.camX) * Math.min(1, dt * 1.4); state.camY += (Math.sin(s * .097 + 1) * .32 - state.camY) * Math.min(1, dt * 1.4); } state.touchPulse = Math.max(0, state.touchPulse - dt * 1.1);
  const energy = audio.ctx && mode !== 'card' ? Math.min(.6, audio.sample() * 1.5) : .22 + .05 * Math.sin(s * .8), b = audio.ctx && mode !== 'card' ? audio.bands : { low: .34, mid: .28, high: .14 }, g = along(NIGHT, t);
  if (gpu.ok) { gpu.gl.uniform3f(G.g, g[1] / 255, g[2] / 255, g[3] / 255); gpu.gl.uniform1f(G.o, g[4]); gpu.render({ t: s, energy, low: Math.min(.8, b.low * 1.1), mid: Math.min(.7, b.mid * 1.25), high: Math.min(.5, b.high * 1.5), colA: state.curColA, colB: state.curColB, colC: state.curColC, camX: state.camX, camY: state.camY, touchX: state.touchX, touchY: state.touchY, pulse: state.touchPulse, calm }); }
  else document.body.style.background = `rgb(${g[1] | 0} ${g[2] | 0} ${g[3] | 0})`; // no 3D graphics: the night still turns into morning
  const A = ACTS[Math.max(0, act)], want = mode === 'card' ? 0 : act < 0 ? 0 : sm((t - A.from) / 1) * (act === 5 ? 1 - .82 * sm((t - CARD + 1.6) / 2.2) : sm((A.to - t) / .8)); world += (want - world) * Math.min(1, dt * 9); fxCanvas.style.opacity = Math.max(mode === 'card' ? .5 : .12, world).toFixed(3);
  for (let i = 0; i < 5; i++) hit[i] *= Math.pow(.05, dt); if (mode === 'card' || act < 0) { fx.clearRect(0, 0, W, H); motes(dt, s); } else render3DWorld(room, dt, s, energy, b);
  pair += ((duo ? 1 : 0) - pair) * Math.min(1, dt * 3.4); if (Math.abs(pair - (duo ? 1 : 0)) < .004) pair = duo ? 1 : 0;
  float(0, t, s, dt, calm); float(1, t, s, dt, calm);
}
function float(i, t, s, dt, calm) {
  const o = FLOAT[i]; o.cv.hidden = o.glow.hidden = i === 1 && !pair; if (o.cv.hidden) return;
  const alone = along(KEYS, t), two = along(PAIR, t), bob = calm ? 0 : 1; let [, x, y, h, yaw, pit, lean, axis] = alone.map((v, k) => mix(v, two[k], sm(pair)));
  if (H > W && H < 720 && document.body.dataset.mode === 'make') { y = .115; h = mix(190, 172, pair); }
  if (i) { x = 2 * two[7] - two[1]; yaw = -yaw; lean = -lean; h *= mix(.7, 1, sm(pair)); s += 2.3; o.cv.style.opacity = o.glow.style.opacity = sm(pair).toFixed(3); }
  h *= U; o.nod = Math.max(0, o.nod - dt * 2.2); x = x * W + Math.sin(s * .61 + 1) * h * .022 * bob; y = y * H + (Math.sin(s * 1.05) * .030 - Math.sin(o.nod * Math.PI) * .032) * h * bob; yaw += Math.sin(s * .47) * .07 * bob; lean += Math.sin(s * .73) * .022 * bob;
  const c = o.c, px = Math.round(Math.min(900, h * 1.25 * Math.max(DPR, 1.5))); if (o.cv.width !== px) { o.cv.width = o.cv.height = px; } c.clearRect(0, 0, px, px); drawNoun({ n: o.n, c, yTop: -.56, yaw, pitch: pit, fov: 2.286 * px, hw: px / 2, hh: px / 2 });
  const dim = .2 * (1 - sm((t - 8) / 22)); if (dim > .004) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(22, 28, 50, ${dim.toFixed(3)})`; c.fillRect(0, 0, px, px); c.globalCompositeOperation = 'source-over'; } // a little darker at night
  const put = (el, k) => { el.style.width = el.style.height = (h * 2 * k).toFixed(1) + 'px'; return `translate(${(x - h * k).toFixed(1)}px,${(y - h * k).toFixed(1)}px)`; }; o.cv.style.transform = put(o.cv, .625) + ` rotate(${lean.toFixed(4)}rad)`; o.glow.style.transform = put(o.glow, 1.2);
}
function motes(dt, s) { for (const p of state.particles3D) { p.y += p.vy * dt * .5; if (p.y < -1.5) p.y = 1.5; const q = project3D(p.x + Math.sin(s * .4 + p.phase) * .1, p.y, p.z); fx.globalAlpha = .16; fx.fillStyle = '#fff6df'; fx.beginPath(); fx.arc(q.x, q.y, p.r * .7, 0, 7); fx.fill(); } fx.globalAlpha = 1; }

/* ---- touch the film and it plays along ---- */
$('stage').addEventListener('pointerdown', (e) => { if (mode === 'card') return; sound(); if (act < 0) return; triggerAt(e.clientX / W, e.clientY / H, { isUser: true, vel: .5 }); });
addEventListener('keydown', (e) => { const n = e.key.length === 1 ? e.key.toLowerCase().charCodeAt(0) - 97 : -1; if (mode === 'card' || act < 0 || n < 0 || n > 25 || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; triggerAt(.12 + .76 * n / 25, .32 + .4 * ((n * 7) % 10) / 10, { isUser: true, vel: .5 }); });
document.addEventListener('visibilitychange', () => { if (!audio.ctx || mode === 'card') return; if (document.hidden) audio.ctx.suspend(); else audio.ctx.resume().catch(() => {}); });

/* ---- the card, the maker, the link ---- */
const slug = (n) => encodeURIComponent(n.trim().replace(/ /g, '_'));
const linkFor = (n) => { const q = new URLSearchParams(); if (n.say !== 'night') q.set('say', n.say); if (n.from) q.set('from', n.from); return `https://pointcast.xyz/for/${slug(n.name)}${q.size ? '?' + q : ''}`; };
const company = () => { duo = castOf(document.body.dataset.mode === 'make' ? cleanName($('who').value).trim() : night.name).length > 1; };
function dress() { company(); FLOAT[1].n = FRIENDS[night.say] || FRIENDS.thanks; for (const el of document.querySelectorAll('[data-name]')) el.textContent = night.name; for (const el of document.querySelectorAll('[data-from]')) { el.textContent = night.from ? `from ${night.from}` : ''; } $('say-line').textContent = SAY[night.say] + ','; const big = sizeFor(night.name || 'someone', across(), Math.min(W * .27, H * .19, 168)); document.documentElement.style.setProperty('--big', big + 'px'); document.title = night.name ? `a small film for ${night.name}` : 'a small film for someone'; }
let made = false;
function show(view) { mode = 'card'; if (audio.ctx) { audio.stopHold(); audio.stopAmbient(); } spellBox.replaceChildren(); line = null; act = -1; state.roomIdx = ACTS[0].idx; document.body.dataset.mode = view; dress(); }
const read = () => ({ name: cleanName($('who').value).trim(), from: cleanName($('from').value).trim(), say: (document.querySelector('input[name=say]:checked') || {}).value || 'night' });
let typed = '';
/* a long name shrinks to fit the box it's typed in */
const fit = () => { const el = $('who'); el.style.fontSize = ''; if (el.value) el.style.fontSize = Math.max(17, sizeFor(el.value.toLowerCase(), el.clientWidth * .95, parseFloat(getComputedStyle(el).fontSize))) + 'px'; };
$('who').addEventListener('input', () => {
  const v = cleanName($('who').value); company();
  if (v.length > typed.length && v.startsWith(typed) && SINGS.test(v.at(-1)) && sound()) { const cast = singers(v), p = cast.length - 1, q = cast[p].notes.at(-1); if (q) { audio.play('cricket', 62 + (p ? 12 : 0) + PENT[q.d], { pan: p ? .35 : 0, vel: .5, bright: .7 }); state.touchX = .3 + .4 * Math.random(); state.touchY = .3; state.touchPulse = .8; bow(p, 1); } }
  typed = v; $('told').textContent = ''; fit();
});
for (const el of document.querySelectorAll('input[name=say]')) el.addEventListener('change', () => { FLOAT[1].n = FRIENDS[el.value]; bow(1, 1); });
const ready = () => { const n = read(); if (!n.name) { $('told').textContent = 'who is it for?'; $('who').focus(); return null; } night = n; dress(); return n; };
$('make').addEventListener('submit', (e) => { e.preventDefault(); const n = ready(); if (!n) return; document.activeElement?.blur(); made = true; document.body.classList.add('made'); $('another').textContent = 'change it'; if (!document.body.dataset.preview) try { history.pushState(null, '', new URL(linkFor(n)).pathname + new URL(linkFor(n)).search); } catch {} setTimeout(play, 120); });
async function send(told) {
  const url = linkFor(night); if (document.body.dataset.preview) { told.textContent = 'sending switches on when this is live. for now you can watch it here.'; return; }
  try { if (navigator.share && matchMedia('(pointer:coarse)').matches) { await navigator.share({ title: `a small film for ${night.name}`, url }); told.textContent = 'sent.'; return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); told.textContent = 'link copied. paste it to them.'; } catch { told.textContent = url; }
}
$('send').addEventListener('click', () => { if (ready()) send($('told')); }); $('send-now').addEventListener('click', () => send($('sent')));
$('play').addEventListener('click', play); $('again').addEventListener('click', play);
$('another').addEventListener('click', () => { if (!made) { $('who').value = ''; typed = ''; } $('told').textContent = $('sent').textContent = ''; show('make'); fit(); if (!document.body.dataset.preview) try { history.pushState(null, '', '/for/'); } catch {} });
$('mute').addEventListener('click', () => { audio.muted = !audio.muted; if (audio.master) audio.master.gain.setTargetAtTime(audio.muted ? 0 : audio.volume, audio.ctx.currentTime, .05); $('mute').setAttribute('aria-pressed', audio.muted); $('mute').textContent = audio.muted ? 'sound off' : 'sound on'; });
addEventListener('resize', () => { layout(); dress(); fit(); }); addEventListener('popstate', () => location.reload());
night = { name: cleanName(document.body.dataset.for).trim(), from: cleanName(document.body.dataset.by).trim(), say: SAY[document.body.dataset.say] ? document.body.dataset.say : 'night' };
layout(); show(night.name ? 'open' : 'make'); requestAnimationFrame(frame); document.fonts?.ready.then(dress);
})();
