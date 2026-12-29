import { angleDiff, normDeg } from '/align/astro.mjs';

// HiDPI Carved-Stone & Solar-Brass Horizon Sundial renderer.
// Draws true astronomical sunrise/sunset horizon wedges, real-time solar ray,
// nearest-water bearing, interactive alignment needle, breath geometry, and 7-point honoring ring.

const PALETTES = {
  dawn: {
    bg: '#1c1824',
    stone: '#2a222c',
    ring: 'rgba(244, 198, 140, 0.34)',
    ringStrong: 'rgba(247, 206, 146, 0.72)',
    ink: '#f6ead6',
    muted: 'rgba(246, 234, 214, 0.56)',
    sun: '#f7b963',
    water: '#5cc7d6',
    glow: 'rgba(247, 185, 99, 0.28)',
  },
  day: {
    bg: '#e8decb',
    stone: '#f4ede0',
    ring: 'rgba(34, 46, 54, 0.24)',
    ringStrong: 'rgba(176, 118, 38, 0.78)',
    ink: '#1a252d',
    muted: 'rgba(26, 37, 45, 0.56)',
    sun: '#c27b20',
    water: '#15768a',
    glow: 'rgba(194, 123, 32, 0.22)',
  },
  dusk: {
    bg: '#1f161b',
    stone: '#2d1f23',
    ring: 'rgba(235, 162, 118, 0.34)',
    ringStrong: 'rgba(245, 179, 118, 0.78)',
    ink: '#f7e9dc',
    muted: 'rgba(247, 233, 220, 0.56)',
    sun: '#ea8d4d',
    water: '#5ac0cf',
    glow: 'rgba(234, 141, 77, 0.28)',
  },
  night: {
    bg: '#081320',
    stone: '#0f1e30',
    ring: 'rgba(226, 201, 152, 0.26)',
    ringStrong: 'rgba(237, 208, 146, 0.74)',
    ink: '#f2ead9',
    muted: 'rgba(242, 234, 217, 0.52)',
    sun: '#e8c47a',
    water: '#63cad8',
    glow: 'rgba(232, 196, 122, 0.24)',
  },
};

export function createDialRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const motes = Array.from({ length: 34 }, (_, i) => ({
    a: (i / 34) * Math.PI * 2,
    r: 0.2 + ((i * 0.37) % 0.62),
    spd: 0.12 + (i % 5) * 0.04,
    phase: i * 1.3,
  }));

  function toRad(bearingDeg) {
    // 0 deg = North (top, -PI/2), clockwise
    return (bearingDeg - 90) * (Math.PI / 180);
  }

  function render(nowMs, model, reducedMotion) {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const pal = PALETTES[model.skyPhase] || PALETTES.night;
    const cx = w / 2;
    const cy = h / 2;
    const R = Math.min(w, h) * 0.42;

    ctx.clearRect(0, 0, w, h);

    // Subtle radial halo behind the stone disc
    const bgGlow = ctx.createRadialGradient(cx, cy, R * 0.12, cx, cy, R * 1.25);
    bgGlow.addColorStop(0, model.aligned ? pal.glow : 'rgba(0,0,0,0)');
    bgGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    // Carved stone base disc
    ctx.fillStyle = pal.stone;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = model.aligned ? pal.ringStrong : pal.ring;
    ctx.lineWidth = (model.aligned ? 2.4 : 1.5) * dpr;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // Inner concentric architectural rings
    for (const frac of [0.84, 0.62, 0.36]) {
      ctx.strokeStyle = pal.ring;
      ctx.lineWidth = 1 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, R * frac, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Engraved 360-degree horizon ticks (every 5 deg, major every 30 deg)
    for (let deg = 0; deg < 360; deg += 5) {
      const a = toRad(deg);
      const major = deg % 30 === 0;
      const card = deg % 90 === 0;
      const r0 = R * (card ? 0.87 : major ? 0.91 : 0.95);
      const r1 = R * 0.99;
      ctx.strokeStyle = card ? pal.ringStrong : pal.ring;
      ctx.lineWidth = (card ? 2 : major ? 1.3 : 0.8) * dpr;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.stroke();
    }

    // Cardinal direction labels
    ctx.fillStyle = pal.ink;
    ctx.font = `600 ${Math.round(13 * dpr)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const cards = [['N', 0], ['E', 90], ['S', 180], ['W', 270]];
    for (const [label, deg] of cards) {
      const a = toRad(deg);
      const rr = R * 1.1;
      ctx.fillText(label, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }

    // Today's real Sunrise & Sunset horizon notches
    const sol = model.solar;
    if (sol?.sunriseAzimuthDeg != null && sol?.sunsetAzimuthDeg != null) {
      const riseA = toRad(sol.sunriseAzimuthDeg);
      const setA = toRad(sol.sunsetAzimuthDeg);

      // Subtle golden daylight arc along outer horizon
      ctx.strokeStyle = pal.sun;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 3.5 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.84, riseA, setA, false);
      ctx.stroke();
      ctx.globalAlpha = 1;

      for (const [ang, tag] of [[riseA, 'RISE'], [setA, 'SET']]) {
        const x0 = cx + Math.cos(ang) * R * 0.81;
        const y0 = cy + Math.sin(ang) * R * 0.81;
        ctx.fillStyle = pal.sun;
        ctx.beginPath();
        ctx.arc(x0, y0, 4.2 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `600 ${Math.round(8.5 * dpr)}px ui-monospace, monospace`;
        ctx.fillStyle = pal.muted;
        ctx.fillText(tag, cx + Math.cos(ang) * R * 0.71, cy + Math.sin(ang) * R * 0.71);
      }
    }

    // Nearest Water bearing chevron
    if (Number.isFinite(model.waterBearing)) {
      const wa = toRad(model.waterBearing);
      const wx = cx + Math.cos(wa) * R * 0.91;
      const wy = cy + Math.sin(wa) * R * 0.91;
      ctx.fillStyle = pal.water;
      ctx.beginPath();
      ctx.arc(wx, wy, 4.8 * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = pal.water;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.4 * dpr;
      ctx.setLineDash([3 * dpr, 4 * dpr]);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(wx, wy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    // Live Solar Ray (or Lunar Crescent at night)
    if (sol) {
      const sa = toRad(sol.azimuthDeg);
      const distFrac = sol.elevationDeg >= 0
        ? Math.max(0.18, 0.84 - (sol.elevationDeg / 90) * 0.62)
        : 0.88;
      const sx = cx + Math.cos(sa) * R * distFrac;
      const sy = cy + Math.sin(sa) * R * distFrac;

      // Solar alignment ray from edge through center
      ctx.strokeStyle = pal.sun;
      ctx.globalAlpha = sol.elevationDeg >= -6 ? 0.55 : 0.22;
      ctx.lineWidth = 1.8 * dpr;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(sx, sy);
      ctx.stroke();
      ctx.globalAlpha = 1;

      const sGlow = ctx.createRadialGradient(sx, sy, 2 * dpr, sx, sy, 18 * dpr);
      sGlow.addColorStop(0, pal.sun);
      sGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sGlow;
      ctx.beginPath();
      ctx.arc(sx, sy, 18 * dpr, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = sol.elevationDeg >= -6 ? pal.sun : pal.ink;
      ctx.beginPath();
      ctx.arc(sx, sy, 6.2 * dpr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mode-specific center visual
    if (model.mode === 'pray') {
      // Breathing concentric stone-and-light rings + gentle elemental motes
      const b = model.breathSwell ?? 0.35;
      const br = R * (0.22 + b * 0.44);
      const bg = ctx.createRadialGradient(cx, cy, br * 0.08, cx, cy, br);
      const tint = model.element === 'water' ? pal.water : pal.sun;
      bg.addColorStop(0, tint);
      bg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.24 + b * 0.26;
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, cy, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.strokeStyle = tint;
      ctx.lineWidth = 2.2 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, br, 0, Math.PI * 2);
      ctx.stroke();

      if (!reducedMotion) {
        const t = nowMs * 0.001;
        ctx.fillStyle = tint;
        for (const m of motes) {
          const ang = m.a + t * m.spd * (model.element === 'air' ? 1.4 : 0.45);
          const rad = R * (0.14 + ((m.r + b * 0.28) % 0.68));
          ctx.globalAlpha = 0.25 + 0.35 * Math.sin(t * 1.4 + m.phase);
          ctx.beginPath();
          ctx.arc(cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, 1.8 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    } else if (model.mode === 'honor') {
      // Seven-point honoring mandala (4 cardinals + Above + Below + Center)
      const done = model.honoredSet || new Set();
      const nodes = [
        { id: 'east', x: cx + R * 0.56, y: cy },
        { id: 'south', x: cx, y: cy + R * 0.56 },
        { id: 'west', x: cx - R * 0.56, y: cy },
        { id: 'north', x: cx, y: cy - R * 0.56 },
        { id: 'above', x: cx + R * 0.36, y: cy - R * 0.36 },
        { id: 'below', x: cx - R * 0.36, y: cy + R * 0.36 },
        { id: 'center', x: cx, y: cy },
      ];
      for (const n of nodes) {
        const lit = done.has(n.id);
        const active = model.honorStepId === n.id;
        ctx.strokeStyle = lit || active ? pal.sun : pal.ring;
        ctx.lineWidth = (active ? 2.4 : 1.3) * dpr;
        ctx.beginPath();
        ctx.arc(n.x, n.y, (active ? 14 : 9) * dpr, 0, Math.PI * 2);
        ctx.stroke();
        if (lit) {
          ctx.fillStyle = pal.sun;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 5.5 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else {
      // ALIGN mode: Interactive rotatable brass sighting needle & alignment target halo
      const targetA = toRad(model.targetBearing);
      ctx.strokeStyle = pal.ringStrong;
      ctx.lineWidth = 2.5 * dpr;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.99, targetA - 0.1, targetA + 0.1);
      ctx.stroke();

      const faceA = toRad(model.facingDeg);
      const tipX = cx + Math.cos(faceA) * R * 0.78;
      const tipY = cy + Math.sin(faceA) * R * 0.78;
      const tailX = cx - Math.cos(faceA) * R * 0.28;
      const tailY = cy - Math.sin(faceA) * R * 0.28;

      ctx.strokeStyle = model.aligned ? pal.sun : pal.ink;
      ctx.lineWidth = (model.aligned ? 3.2 : 2.2) * dpr;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      // Sighting tip diamond
      ctx.fillStyle = model.aligned ? pal.sun : pal.ink;
      ctx.beginPath();
      ctx.arc(tipX, tipY, 5.5 * dpr, 0, Math.PI * 2);
      ctx.fill();

      // Alignment resonance ring when locked within +-6 deg
      if (model.aligned) {
        const pulse = reducedMotion ? 0.5 : (Math.sin(nowMs * 0.003) + 1) * 0.5;
        ctx.strokeStyle = pal.sun;
        ctx.globalAlpha = 0.45 + pulse * 0.4;
        ctx.lineWidth = 2.2 * dpr;
        ctx.beginPath();
        ctx.arc(cx, cy, R * (0.22 + pulse * 0.06), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Degree delta indicator at center
      const diff = Math.round(Math.abs(angleDiff(model.facingDeg, model.targetBearing)));
      ctx.fillStyle = pal.stone;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = model.aligned ? pal.sun : pal.ring;
      ctx.lineWidth = 1.5 * dpr;
      ctx.stroke();

      ctx.fillStyle = model.aligned ? pal.sun : pal.ink;
      ctx.font = `600 ${Math.round(11.5 * dpr)}px ui-monospace, monospace`;
      ctx.fillText(model.aligned ? 'ALIGNED' : `${Math.round(normDeg(model.facingDeg))}°`, cx, cy - 3 * dpr);
      ctx.fillStyle = pal.muted;
      ctx.font = `500 ${Math.round(9 * dpr)}px ui-monospace, monospace`;
      ctx.fillText(model.aligned ? '±0°' : `${diff}° off`, cx, cy + 10 * dpr);
    }
  }

  return { render };
}
