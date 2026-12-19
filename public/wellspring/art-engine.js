/**
 * Wellspring Generative Risograph SVG Art Engine
 * Renders all 12 creative styles from the 200-agent swarm into crisp,
 * vibrant, gallery-grade posters with zero external dependencies.
 */

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderArtworkSVG(art, { width = 640, height = 440 } = {}) {
  const seed = Number(art.seed || 42);
  const rand = mulberry32(seed);
  const cols = (art.colors && art.colors.length >= 3)
    ? art.colors
    : ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#FAF6EE'];
  const c0 = cols[0];
  const c1 = cols[1];
  const c2 = cols[2];
  const c3 = cols[3] || c0;
  const bg = cols[4] && /^#[defDEF89a-fA-F]/.test(cols[4]) ? cols[4] : '#FAF6EE';
  const uid = `g${seed % 999999}`;
  const style = art.style || 'sunburst-mural';

  let shapes = '';

  if (style === 'sunburst-mural') {
    const cx = width * (0.35 + rand() * 0.3);
    const cy = height * (0.38 + rand() * 0.2);
    const rays = 14 + Math.floor(rand() * 10);
    for (let i = 0; i < rays; i++) {
      const a1 = (i / rays) * Math.PI * 2;
      const a2 = ((i + 0.55) / rays) * Math.PI * 2;
      const r = width * 0.9;
      const x1 = cx + Math.cos(a1) * r;
      const y1 = cy + Math.sin(a1) * r;
      const x2 = cx + Math.cos(a2) * r;
      const y2 = cy + Math.sin(a2) * r;
      shapes += `<polygon points="${cx},${cy} ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}" fill="${i % 2 === 0 ? c1 : c0}" opacity="0.22"/>`;
    }
    shapes += `<circle cx="${cx}" cy="${cy}" r="${92 + rand() * 40}" fill="${c0}" opacity="0.9"/>`;
    shapes += `<circle cx="${cx}" cy="${cy}" r="${52 + rand() * 20}" fill="${c1}" opacity="0.92"/>`;
    shapes += `<path d="M 0 ${height * 0.72} Q ${width * 0.28} ${height * 0.58}, ${width * 0.55} ${height * 0.7} T ${width} ${height * 0.66} L ${width} ${height} L 0 ${height} Z" fill="${c2}" opacity="0.88"/>`;
    shapes += `<path d="M 0 ${height * 0.84} Q ${width * 0.38} ${height * 0.74}, ${width * 0.72} ${height * 0.85} T ${width} ${height * 0.8} L ${width} ${height} L 0 ${height} Z" fill="${c3}" opacity="0.85"/>`;
  } else if (style === 'coastal-waves' || style === 'postcard-horizon') {
    shapes += `<rect width="${width}" height="${height}" fill="url(#${uid}-sky)"/>`;
    const sunX = width * (0.28 + rand() * 0.44);
    const sunY = height * (0.3 + rand() * 0.16);
    shapes += `<circle cx="${sunX}" cy="${sunY}" r="${66 + rand() * 26}" fill="${c1}" opacity="0.95"/>`;
    shapes += `<circle cx="${sunX}" cy="${sunY}" r="${95 + rand() * 26}" fill="${c0}" opacity="0.22"/>`;
    for (let w = 0; w < 6; w++) {
      const yBase = height * (0.48 + w * 0.09);
      const amp = 16 + rand() * 22;
      const col = [c2, c3, c0, c1, c2, '#192421'][w % 6];
      let d = `M 0 ${yBase.toFixed(1)}`;
      for (let x = 0; x <= width; x += 64) {
        const y = yBase + Math.sin(x * 0.015 + w * 1.3 + seed) * amp;
        d += ` L ${x} ${y.toFixed(1)}`;
      }
      d += ` L ${width} ${height} L 0 ${height} Z`;
      shapes += `<path d="${d}" fill="${col}" opacity="${(0.55 + w * 0.08).toFixed(2)}"/>`;
    }
  } else if (style === 'botanical-bloom') {
    shapes += `<rect width="${width}" height="${height}" fill="${bg}"/>`;
    for (let b = 0; b < 5; b++) {
      const bx = width * (0.15 + b * 0.18 + (rand() - 0.5) * 0.06);
      const by = height * (0.28 + rand() * 0.36);
      const petals = 6 + Math.floor(rand() * 5);
      const col = cols[b % 4];
      shapes += `<path d="M ${bx} ${height} Q ${bx + (rand() - 0.5) * 80} ${(by + height) / 2}, ${bx} ${by}" stroke="#2A6F4E" stroke-width="5" fill="none" opacity="0.8"/>`;
      for (let p = 0; p < petals; p++) {
        const ang = (p / petals) * Math.PI * 2;
        const px = bx + Math.cos(ang) * 34;
        const py = by + Math.sin(ang) * 34;
        shapes += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="26" ry="15" transform="rotate(${(ang * 180 / Math.PI).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="${col}" opacity="0.82"/>`;
      }
      shapes += `<circle cx="${bx}" cy="${by}" r="16" fill="${c1}" stroke="#192421" stroke-width="2"/>`;
    }
  } else if (style === 'ceramic-lucky-cat') {
    shapes += `<rect width="${width}" height="${height}" fill="url(#${uid}-sky)"/>`;
    shapes += `<ellipse cx="${width / 2}" cy="${height * 0.82}" rx="170" ry="34" fill="${c2}" opacity="0.35"/>`;
    // Stylized sculptural Lucky Cat silhouette
    const cx = width / 2;
    const cy = height * 0.54;
    shapes += `<path d="M ${cx - 82} ${cy + 95} C ${cx - 95} ${cy + 10}, ${cx - 72} ${cy - 65}, ${cx - 58} ${cy - 105} L ${cx - 26} ${cy - 70} L ${cx + 26} ${cy - 70} L ${cx + 58} ${cy - 105} C ${cx + 72} ${cy - 65}, ${cx + 95} ${cy + 10}, ${cx + 82} ${cy + 95} Z" fill="${bg}" stroke="#192421" stroke-width="4"/>`;
    // Raised lucky paw
    shapes += `<path d="M ${cx + 58} ${cy - 20} C ${cx + 108} ${cy - 40}, ${cx + 115} ${cy - 98}, ${cx + 82} ${cy - 98} C ${cx + 58} ${cy - 98}, ${cx + 52} ${cy - 60}, ${cx + 48} ${cy - 30}" fill="${c1}" stroke="#192421" stroke-width="4"/>`;
    // Collar + bell
    shapes += `<path d="M ${cx - 60} ${cy + 4} Q ${cx} ${cy + 24}, ${cx + 60} ${cy + 4}" stroke="${c0}" stroke-width="14" stroke-linecap="round" fill="none"/>`;
    shapes += `<circle cx="${cx}" cy="${cy + 22}" r="14" fill="${c1}" stroke="#192421" stroke-width="3"/>`;
    // Happy curved eyes & smile
    shapes += `<path d="M ${cx - 34} ${cy - 32} Q ${cx - 22} ${cy - 44}, ${cx - 10} ${cy - 32}" stroke="#192421" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    shapes += `<path d="M ${cx + 10} ${cy - 32} Q ${cx + 22} ${cy - 44}, ${cx + 34} ${cy - 32}" stroke="#192421" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    shapes += `<circle cx="${cx - 40}" cy="${cy - 16}" r="9" fill="${c0}" opacity="0.45"/>`;
    shapes += `<circle cx="${cx + 40}" cy="${cy - 16}" r="9" fill="${c0}" opacity="0.45"/>`;
    shapes += `<path d="M ${cx - 10} ${cy - 14} Q ${cx} ${cy - 4}, ${cx + 10} ${cy - 14}" stroke="#192421" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    // Floating aura stars
    for (let s = 0; s < 8; s++) {
      const sx = 60 + rand() * (width - 120);
      const sy = 45 + rand() * (height * 0.45);
      shapes += `<circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="${4 + rand() * 8}" fill="${cols[s % 4]}" opacity="0.78"/>`;
    }
  } else if (style === 'racing-silk-crest') {
    shapes += `<rect width="${width}" height="${height}" fill="#102A24"/>`;
    // Diagonal silk stripes inside heraldic crest
    const cx = width / 2;
    const cy = height / 2;
    for (let i = -4; i <= 4; i++) {
      shapes += `<rect x="${i * 75}" y="-40" width="38" height="${height + 120}" transform="rotate(24 ${cx} ${cy})" fill="${i % 2 === 0 ? c0 : c1}" opacity="0.22"/>`;
    }
    shapes += `<path d="M ${cx - 115} ${cy - 125} L ${cx + 115} ${cy - 125} L ${cx + 115} ${cy + 10} C ${cx + 115} ${cy + 95}, ${cx} ${cy + 145}, ${cx} ${cy + 145} C ${cx} ${cy + 145}, ${cx - 115} ${cy + 95}, ${cx - 115} ${cy + 10} Z" fill="${c0}" stroke="#FAF3DD" stroke-width="6"/>`;
    shapes += `<polygon points="${cx - 112},${cy - 122} ${cx + 112},${cy - 122} ${cx},${cy + 20}" fill="${c1}" opacity="0.9"/>`;
    shapes += `<polygon points="${cx - 112},${cy + 10} ${cx + 112},${cy + 10} ${cx},${cy + 140}" fill="${c2}" opacity="0.85"/>`;
    shapes += `<circle cx="${cx}" cy="${cy - 15}" r="42" fill="#FAF3DD" stroke="#102A24" stroke-width="5"/>`;
    shapes += `<text x="${cx}" y="${cy - 3}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="34" fill="#102A24">SD</text>`;
  } else if (style === 'synth-waveform-poster') {
    shapes += `<rect width="${width}" height="${height}" fill="#172026"/>`;
    for (let row = 0; row < 7; row++) {
      const y = 70 + row * 48;
      let d = `M 32 ${y}`;
      for (let x = 32; x <= width - 32; x += 12) {
        const amp = 18 * Math.sin(((x - 32) / (width - 64)) * Math.PI);
        const dy = Math.sin(x * (0.04 + row * 0.008) + seed + row) * amp;
        d += ` L ${x} ${(y + dy).toFixed(1)}`;
      }
      shapes += `<path d="${d}" fill="none" stroke="${cols[row % 4]}" stroke-width="${3.5 + (row % 2)}" stroke-linecap="round" opacity="0.92"/>`;
    }
    for (let k = 0; k < 12; k++) {
      const kx = 64 + k * 44;
      const kh = 24 + rand() * 52;
      shapes += `<rect x="${kx}" y="${height - kh - 24}" width="26" height="${kh}" rx="6" fill="${cols[k % 4]}" opacity="0.82"/>`;
    }
  } else if (style === 'kaleidoscope-mandala' || style === 'celestial-constellation') {
    shapes += `<rect width="${width}" height="${height}" fill="${style === 'celestial-constellation' ? '#131B2E' : bg}"/>`;
    const cx = width / 2;
    const cy = height / 2;
    if (style === 'kaleidoscope-mandala') {
      const rings = 5;
      for (let r = rings; r >= 1; r--) {
        const radius = r * 36;
        const spokes = 8 + (r % 2) * 4;
        for (let s = 0; s < spokes; s++) {
          const ang = (s / spokes) * Math.PI * 2 + r * 0.2;
          const px = cx + Math.cos(ang) * radius;
          const py = cy + Math.sin(ang) * radius;
          shapes += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${14 + r * 3}" fill="${cols[(r + s) % 4]}" opacity="0.78"/>`;
        }
      }
      shapes += `<circle cx="${cx}" cy="${cy}" r="28" fill="${c1}" stroke="#192421" stroke-width="3"/>`;
    } else {
      const pts = [];
      for (let i = 0; i < 16; i++) {
        pts.push([60 + rand() * (width - 120), 50 + rand() * (height - 100)]);
      }
      for (let i = 0; i < pts.length - 1; i++) {
        shapes += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${pts[i + 1][0].toFixed(1)}" y2="${pts[i + 1][1].toFixed(1)}" stroke="${c1}" stroke-width="1.8" opacity="0.5"/>`;
      }
      pts.forEach(([x, y], i) => {
        shapes += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${4 + (i % 4) * 3}" fill="${cols[i % 4]}"/>`;
      });
    }
  } else if (style === 'retro-arcade-totem') {
    shapes += `<rect width="${width}" height="${height}" fill="#1A1E2E"/>`;
    const bw = 42;
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        if (rand() > 0.28) {
          const x = width / 2 + (col - 2.5) * bw;
          const xMirror = width / 2 + (1.5 - col) * bw;
          const y = 55 + row * 48;
          const fill = cols[(row + col) % 4];
          shapes += `<rect x="${x}" y="${y}" width="${bw - 6}" height="40" rx="6" fill="${fill}" opacity="0.92"/>`;
          shapes += `<rect x="${xMirror}" y="${y}" width="${bw - 6}" height="40" rx="6" fill="${fill}" opacity="0.92"/>`;
        }
      }
    }
  } else if (style === 'solarpunk-arch') {
    shapes += `<rect width="${width}" height="${height}" fill="url(#${uid}-sky)"/>`;
    const cx = width / 2;
    for (let a = 3; a >= 1; a--) {
      const rx = 80 + a * 62;
      const ry = 95 + a * 55;
      shapes += `<path d="M ${cx - rx} ${height} L ${cx - rx} ${height - ry} A ${rx} ${ry * 0.72} 0 0 1 ${cx + rx} ${height - ry} L ${cx + rx} ${height} Z" fill="${cols[a % 4]}" opacity="${0.3 + (4 - a) * 0.22}"/>`;
    }
    shapes += `<circle cx="${cx}" cy="${height * 0.42}" r="48" fill="${c1}"/>`;
    for (let i = 0; i < 10; i++) {
      shapes += `<circle cx="${80 + i * 52}" cy="${height - 26 - (i % 3) * 14}" r="18" fill="#2A9D8F" opacity="0.88"/>`;
    }
  } else {
    // geometric-mosaic default
    shapes += `<rect width="${width}" height="${height}" fill="${bg}"/>`;
    const colsN = 8;
    const rowsN = 5;
    const tw = width / colsN;
    const th = height / rowsN;
    for (let r = 0; r < rowsN; r++) {
      for (let c = 0; c < colsN; c++) {
        const x = c * tw;
        const y = r * th;
        const col = cols[(r * 3 + c + seed) % 4];
        const kind = Math.floor(rand() * 4);
        if (kind === 0) shapes += `<rect x="${x}" y="${y}" width="${tw}" height="${th}" fill="${col}" opacity="0.86"/>`;
        else if (kind === 1) shapes += `<circle cx="${x + tw / 2}" cy="${y + th / 2}" r="${Math.min(tw, th) * 0.44}" fill="${col}" opacity="0.9"/>`;
        else if (kind === 2) shapes += `<polygon points="${x},${y + th} ${x + tw / 2},${y} ${x + tw},${y + th}" fill="${col}" opacity="0.86"/>`;
        else shapes += `<path d="M ${x} ${y} A ${tw} ${th} 0 0 1 ${x + tw} ${y + th} L ${x} ${y + th} Z" fill="${col}" opacity="0.88"/>`;
      }
    }
  }

  // Subtle editorial border + creator stamp
  const titleShort = esc((art.title || 'Wellspring Study').slice(0, 44));
  const creatorShort = esc((art.creatorHandle || 'PointCast Agent').slice(0, 32));

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%" role="img" aria-label="${titleShort}">
    <defs>
      <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="55%" stop-color="${c1}" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="${c0}" stop-opacity="0.24"/>
      </linearGradient>
    </defs>
    ${shapes}
    <rect x="14" y="14" width="${width - 28}" height="${height - 28}" rx="14" fill="none" stroke="rgba(25,36,33,0.18)" stroke-width="2"/>
    <g transform="translate(26, ${height - 54})">
      <rect x="0" y="0" width="${Math.min(width - 52, Math.max(220, titleShort.length * 8.4 + 34))}" height="32" rx="16" fill="rgba(250,246,238,0.92)"/>
      <text x="14" y="21" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="12.5" font-weight="600" fill="#192421">${titleShort}</text>
    </g>
    <g transform="translate(${width - 220}, 24)">
      <rect x="0" y="0" width="194" height="26" rx="13" fill="rgba(25,36,33,0.78)"/>
      <text x="97" y="17" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="#FAF6EE">${creatorShort}</text>
    </g>
  </svg>`;
}
