import { LAND_RINGS } from '/shared/world-land.mjs';
import { subsolarPoint, terminatorCurve, wrapLon } from '/align/astro.mjs';

// HiDPI Living Terminator & Silent Horizon World Canvas.
// Shows real-time sunlit vs night hemisphere, golden dawn/dusk twilight belt,
// subsolar zenith, user's longitude band, and opt-in silent lights from /api/room.

const PALETTES = {
  dawn: {
    oceanDay: '#352b3b',
    oceanNight: '#16111c',
    landDay: '#5a454d',
    landNight: '#281f2c',
    landStroke: 'rgba(245, 183, 98, 0.25)',
    grid: 'rgba(245, 183, 98, 0.12)',
    tropic: 'rgba(245, 183, 98, 0.22)',
    terminator: '#f7b963',
    twilight: 'rgba(247, 185, 99, 0.22)',
    ink: '#f6ead6',
    muted: 'rgba(246, 234, 214, 0.62)',
    accent: '#f7b963',
    water: '#63cbd8',
  },
  day: {
    oceanDay: '#e8dec9',
    oceanNight: '#253342',
    landDay: '#d4c3a3',
    landNight: '#344659',
    landStroke: 'rgba(27, 38, 45, 0.25)',
    grid: 'rgba(27, 38, 45, 0.12)',
    tropic: 'rgba(179, 114, 30, 0.26)',
    terminator: '#c27b20',
    twilight: 'rgba(194, 123, 32, 0.24)',
    ink: '#1a252d',
    muted: 'rgba(26, 37, 45, 0.65)',
    accent: '#b3721e',
    water: '#137387',
  },
  dusk: {
    oceanDay: '#3a272c',
    oceanNight: '#171014',
    landDay: '#5f3f42',
    landNight: '#2a1d22',
    landStroke: 'rgba(234, 144, 82, 0.26)',
    grid: 'rgba(234, 144, 82, 0.12)',
    tropic: 'rgba(234, 144, 82, 0.22)',
    terminator: '#ea9052',
    twilight: 'rgba(234, 144, 82, 0.24)',
    ink: '#f8ebe0',
    muted: 'rgba(248, 235, 224, 0.62)',
    accent: '#ea9052',
    water: '#5ec2d1',
  },
  night: {
    oceanDay: '#1c334d',
    oceanNight: '#08121e',
    landDay: '#2e4a63',
    landNight: '#142538',
    landStroke: 'rgba(232, 196, 122, 0.24)',
    grid: 'rgba(232, 196, 122, 0.11)',
    tropic: 'rgba(232, 196, 122, 0.2)',
    terminator: '#e8c47a',
    twilight: 'rgba(232, 196, 122, 0.2)',
    ink: '#f3ebdb',
    muted: 'rgba(243, 235, 219, 0.6)',
    accent: '#e8c47a',
    water: '#63cad8',
  },
};

export function createGlobeRenderer(canvas) {
  const ctx = canvas.getContext('2d');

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
    ctx.clearRect(0, 0, w, h);

    const padX = Math.round(18 * dpr);
    const mapW = w - padX * 2;
    const mapH = Math.round(mapW * 0.54);
    const mapX = padX;
    const mapY = Math.round((h - mapH) / 2) - Math.round(6 * dpr);

    const projX = (lon) => mapX + ((lon + 180) / 360) * mapW;
    const projY = (lat) => mapY + ((90 - Math.max(-85, Math.min(85, lat))) / 170) * mapH;

    // Header label above map frame
    ctx.fillStyle = pal.muted;
    ctx.font = `600 ${Math.round(10 * dpr)}px ui-monospace, monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('LIVE EARTH TERMINATOR · DAWN & DUSK SWEEP', mapX, mapY - 12 * dpr);

    // Clip to rounded map frame
    const rad = Math.round(14 * dpr);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(mapX, mapY, mapW, mapH, rad);
    ctx.clip();

    // Sunlit ocean backdrop
    ctx.fillStyle = pal.oceanDay;
    ctx.fillRect(mapX, mapY, mapW, mapH);

    // Draw continents (sunlit pass)
    const drawLand = (fill) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (const ring of LAND_RINGS) {
        if (ring.length < 6) continue;
        ctx.moveTo(projX(ring[0]), projY(ring[1]));
        for (let i = 2; i < ring.length; i += 2) {
          ctx.lineTo(projX(ring[i]), projY(ring[i + 1]));
        }
        ctx.closePath();
      }
      ctx.fill();
    };
    drawLand(pal.landDay);

    // Compute exact solar terminator & night hemisphere clip
    const nowDate = model.nowDate || new Date();
    const sub = subsolarPoint(nowDate);
    const curve = terminatorCurve(nowDate, 3);

    const buildNightPath = () => {
      ctx.beginPath();
      if (Math.abs(sub.lat) < 0.05) {
        // Near-equinox vertical night band
        const dawnLon = wrapLon(sub.lon - 90);
        const duskLon = wrapLon(sub.lon + 90);
        if (duskLon < dawnLon) {
          ctx.rect(projX(duskLon), mapY, projX(dawnLon) - projX(duskLon), mapH);
        } else {
          ctx.rect(projX(duskLon), mapY, mapX + mapW - projX(duskLon), mapH);
          ctx.rect(mapX, mapY, projX(dawnLon) - mapX, mapH);
        }
      } else {
        const poleY = sub.lat > 0 ? mapY + mapH : mapY;
        ctx.moveTo(projX(-180), poleY);
        for (const pt of curve) ctx.lineTo(projX(pt.lon), projY(pt.lat));
        ctx.lineTo(projX(180), poleY);
        ctx.closePath();
      }
    };

    ctx.save();
    buildNightPath();
    ctx.clip();
    ctx.fillStyle = pal.oceanNight;
    ctx.fillRect(mapX, mapY, mapW, mapH);
    drawLand(pal.landNight);
    ctx.restore();

    // Subtle coastline outline over both hemispheres
    ctx.strokeStyle = pal.landStroke;
    ctx.lineWidth = 0.7 * dpr;
    ctx.beginPath();
    for (const ring of LAND_RINGS) {
      if (ring.length < 6) continue;
      ctx.moveTo(projX(ring[0]), projY(ring[1]));
      for (let i = 2; i < ring.length; i += 2) {
        ctx.lineTo(projX(ring[i]), projY(ring[i + 1]));
      }
    }
    ctx.stroke();

    // Latitude / Longitude graticule + Tropics
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 0.75 * dpr;
    for (let lon = -120; lon <= 120; lon += 60) {
      const x = projX(lon);
      ctx.beginPath();
      ctx.moveTo(x, mapY);
      ctx.lineTo(x, mapY + mapH);
      ctx.stroke();
    }
    for (const lat of [-60, -30, 0, 30, 60]) {
      const y = projY(lat);
      ctx.beginPath();
      ctx.moveTo(mapX, y);
      ctx.lineTo(mapX + mapW, y);
      ctx.stroke();
    }
    ctx.strokeStyle = pal.tropic;
    ctx.setLineDash([3 * dpr, 4 * dpr]);
    for (const lat of [23.44, -23.44]) {
      const y = projY(lat);
      ctx.beginPath();
      ctx.moveTo(mapX, y);
      ctx.lineTo(mapX + mapW, y);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Golden Dawn / Dusk Twilight Belt along terminator curve
    if (curve.length > 2) {
      ctx.strokeStyle = pal.twilight;
      ctx.lineWidth = 10 * dpr;
      ctx.beginPath();
      ctx.moveTo(projX(curve[0].lon), projY(curve[0].lat));
      for (let i = 1; i < curve.length; i++) ctx.lineTo(projX(curve[i].lon), projY(curve[i].lat));
      ctx.stroke();

      ctx.strokeStyle = pal.terminator;
      ctx.lineWidth = 1.6 * dpr;
      ctx.beginPath();
      ctx.moveTo(projX(curve[0].lon), projY(curve[0].lat));
      for (let i = 1; i < curve.length; i++) ctx.lineTo(projX(curve[i].lon), projY(curve[i].lat));
      ctx.stroke();
    }

    // Dawn & Dusk meridian badges on equator crossing
    const dawnLon = wrapLon(sub.lon - 90);
    const duskLon = wrapLon(sub.lon + 90);
    ctx.font = `700 ${Math.round(8.5 * dpr)}px ui-monospace, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const [label, lon] of [['DAWN', dawnLon], ['DUSK', duskLon]]) {
      const lx = Math.max(mapX + 24 * dpr, Math.min(mapX + mapW - 24 * dpr, projX(lon)));
      const ly = projY(0);
      ctx.fillStyle = 'rgba(8, 18, 30, 0.72)';
      ctx.beginPath();
      ctx.roundRect(lx - 18 * dpr, ly - 8 * dpr, 36 * dpr, 16 * dpr, 8 * dpr);
      ctx.fill();
      ctx.fillStyle = '#f7cf7d';
      ctx.fillText(label, lx, ly + 0.5 * dpr);
    }

    // User's longitude band meridian (who shares your sunrise/sunset hour)
    if (Number.isFinite(model.userLon)) {
      const ux = projX(model.userLon);
      ctx.strokeStyle = pal.water;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1.3 * dpr;
      ctx.setLineDash([4 * dpr, 4 * dpr]);
      ctx.beginPath();
      ctx.moveTo(ux, mapY);
      ctx.lineTo(ux, mapY + mapH);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }

    // Subsolar zenith point (where noon sun is directly overhead)
    const sx = projX(sub.lon);
    const sy = projY(sub.lat);
    const sunHalo = ctx.createRadialGradient(sx, sy, 2 * dpr, sx, sy, 16 * dpr);
    sunHalo.addColorStop(0, pal.terminator);
    sunHalo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = sunHalo;
    ctx.beginPath();
    ctx.arc(sx, sy, 16 * dpr, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.terminator;
    ctx.beginPath();
    ctx.arc(sx, sy, 4.5 * dpr, 0, Math.PI * 2);
    ctx.fill();

    // User location marker
    if (Number.isFinite(model.userLat) && Number.isFinite(model.userLon)) {
      const ux = projX(model.userLon);
      const uy = projY(model.userLat);
      ctx.strokeStyle = pal.water;
      ctx.lineWidth = 1.8 * dpr;
      ctx.beginPath();
      ctx.arc(ux, uy, 7 * dpr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = pal.water;
      ctx.beginPath();
      ctx.arc(ux, uy, 3.2 * dpr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Opt-in Silent Horizon lights dropped by participants
    const lights = model.lights || [];
    for (const light of lights) {
      const age = Math.max(0, (nowMs - light.born) / 1000);
      const lx = projX(light.lon);
      const ly = projY(light.lat);
      const fade = Math.max(0.28, 1 - age / 90);
      const pulse = reducedMotion ? 0.5 : (Math.sin(nowMs * 0.003 + light.lon) + 1) * 0.5;
      if (age < 4 && !reducedMotion) {
        ctx.strokeStyle = pal.terminator;
        ctx.globalAlpha = (1 - age / 4) * 0.7;
        ctx.lineWidth = 1.4 * dpr;
        ctx.beginPath();
        ctx.arc(lx, ly, (5 + age * 8) * dpr, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = fade;
      const lg = ctx.createRadialGradient(lx, ly, 1 * dpr, lx, ly, (9 + pulse * 4) * dpr);
      lg.addColorStop(0, pal.terminator);
      lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(lx, ly, (9 + pulse * 4) * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff5da';
      ctx.beginPath();
      ctx.arc(lx, ly, 2.8 * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.restore();

    // Crisp brass border around map viewport
    ctx.strokeStyle = pal.terminator;
    ctx.globalAlpha = 0.48;
    ctx.lineWidth = 1.3 * dpr;
    ctx.beginPath();
    ctx.roundRect(mapX, mapY, mapW, mapH, rad);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Footer telemetry underneath the map frame
    const subLatStr = `${Math.abs(sub.lat).toFixed(1)}°${sub.lat >= 0 ? 'N' : 'S'}`;
    const subLonStr = `${Math.abs(sub.lon).toFixed(1)}°${sub.lon >= 0 ? 'E' : 'W'}`;
    const footPx = rect.width < 410 ? 8.4 : 9.5;
    ctx.fillStyle = pal.muted;
    ctx.font = `500 ${Math.round(footPx * dpr)}px ui-monospace, monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`SUN: ${subLatStr}, ${subLonStr}`, mapX, mapY + mapH + 14 * dpr);

    ctx.textAlign = 'right';
    ctx.fillStyle = model.roomConnected ? pal.terminator : pal.muted;
    const statusText = model.roomConnected
      ? `SILENT HORIZON · ${model.roomHumans || 1} PRESENT`
      : 'SOLO · OPT-IN BELOW';
    ctx.fillText(statusText, mapX + mapW, mapY + mapH + 14 * dpr);

    // Legend row at bottom
    const legY = mapY + mapH + 34 * dpr;
    ctx.textAlign = 'left';
    ctx.fillStyle = pal.muted;
    ctx.fillText('● Sun   ○ Meridian   ✦ Silent lights (~1° privacy)', mapX, legY);
  }

  return { render };
}
