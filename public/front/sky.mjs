import { solarElevation } from '/shared/world-land.mjs';

// Procedural live atmospheric sky renderer.
// Renders real solar elevation gradients, twinkling night stars, layered wind-driven clouds,
// slanted rain streaks, tumbling snowflakes, fog haze, and thunderstorm sheet lightning.
export function createSkyRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const stars = Array.from({ length: 72 }, (_, i) => ({
    x: ((i * 73.13) % 1),
    y: ((i * 37.91) % 0.72),
    r: 0.6 + (i % 4) * 0.35,
    phase: i * 1.17,
  }));
  const clouds = Array.from({ length: 18 }, (_, i) => ({
    x: ((i * 0.173) % 1.4) - 0.2,
    y: 0.12 + (i % 6) * 0.095 + ((i * 0.031) % 0.05),
    w: 0.22 + (i % 5) * 0.09,
    h: 0.07 + (i % 4) * 0.032,
    speed: 0.008 + (i % 5) * 0.004,
    layer: i % 3,
  }));
  const drops = Array.from({ length: 170 }, (_, i) => ({
    x: ((i * 0.618033) % 1),
    y: ((i * 0.381966) % 1),
    z: 0.4 + (i % 5) * 0.2,
    phase: i * 0.71,
  }));

  let flash = 0;
  let lastT = 0;

  function skyPalette(elev, cloudFrac, regime) {
    // elev in degrees: <-12 night, -12..6 twilight, >6 day
    const stormDark = regime === 'storm' ? 0.48 : regime === 'rain' ? 0.28 : regime === 'snow' ? 0.18 : 0;
    const overcast = Math.min(1, cloudFrac * 0.85 + stormDark);
    if (elev < -8) {
      return {
        top: lerpHex('#040914', '#0d1824', overcast),
        mid: lerpHex('#0a1a2e', '#172533', overcast),
        bot: lerpHex('#122b40', '#243544', overcast),
        starAlpha: Math.max(0, (1 - overcast * 1.15) * Math.min(1, (-elev - 6) / 10)),
        cloudFill: 'rgba(130, 158, 184, ',
      };
    }
    if (elev < 8) {
      const t = (elev + 8) / 16;
      return {
        top: lerpHex('#0d1d34', lerpHex('#1d4b76', '#3c5061', overcast), t),
        mid: lerpHex('#413958', lerpHex('#6f9ec2', '#647684', overcast), t),
        bot: lerpHex('#d27d58', lerpHex('#f2c78c', '#8897a1', overcast), t),
        starAlpha: Math.max(0, (1 - t * 1.4) * (1 - overcast)),
        cloudFill: t < 0.45 ? 'rgba(222, 174, 152, ' : 'rgba(232, 238, 244, ',
      };
    }
    const dayTop = lerpHex('#175082', '#3c5162', overcast);
    const dayMid = lerpHex('#4d8fc0', '#6c8090', overcast);
    const dayBot = lerpHex('#b4d7eb', '#95a5b0', overcast);
    return {
      top: dayTop,
      mid: dayMid,
      bot: dayBot,
      starAlpha: 0,
      cloudFill: regime === 'storm' ? 'rgba(66, 82, 98, ' : 'rgba(242, 247, 250, ',
    };
  }

  function lerpHex(a, b, t) {
    const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const [r1, g1, b1] = p(a);
    const [r2, g2, b2] = p(b);
    const k = Math.max(0, Math.min(1, t));
    const r = Math.round(r1 + (r2 - r1) * k);
    const g = Math.round(g1 + (g2 - g1) * k);
    const bl = Math.round(b1 + (b2 - b1) * k);
    return `rgb(${r},${g},${bl})`;
  }

  function render(nowMs, state, reducedMotion) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const dt = lastT ? Math.min(0.08, (nowMs - lastT) / 1000) : 0.016;
    lastT = nowMs;
    const motion = reducedMotion ? 0.08 : 1;

    const elev = solarElevation(state.lat, state.lon, new Date());
    const cloudFrac = Math.max(0, Math.min(1, (state.cloudCoverPct ?? 40) / 100));
    const windSpeed = Math.max(2, state.windKmh ?? 12);
    const windSign = Math.sin(((state.windDirDeg ?? 270) + 180) * Math.PI / 180) >= 0 ? 1 : -1;
    const regime = state.regime || 'clear';

    const pal = skyPalette(elev, cloudFrac, regime);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.top);
    grad.addColorStop(0.56, pal.mid);
    grad.addColorStop(1, pal.bot);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle sun or moon disc
    if (elev > -2 && cloudFrac < 0.85) {
      const sunY = h * (0.78 - Math.min(1, (elev + 2) / 68) * 0.62);
      const sunX = w * 0.72;
      const rad = Math.min(w, h) * 0.16;
      const glow = ctx.createRadialGradient(sunX, sunY, rad * 0.08, sunX, sunY, rad);
      const alpha = (1 - cloudFrac * 0.8) * 0.55;
      glow.addColorStop(0, `rgba(255, 245, 214, ${alpha})`);
      glow.addColorStop(1, 'rgba(255, 232, 180, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Stars at night
    if (pal.starAlpha > 0.02) {
      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(nowMs * 0.0018 + s.phase);
        ctx.fillStyle = `rgba(244, 248, 255, ${(pal.starAlpha * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Layered drifting clouds
    const visibleClouds = Math.round(cloudFrac * clouds.length);
    for (let i = 0; i < visibleClouds; i++) {
      const c = clouds[i];
      c.x += windSign * c.speed * (0.4 + windSpeed / 28) * dt * motion;
      if (c.x > 1.35) c.x = -0.35;
      if (c.x < -0.35) c.x = 1.35;
      const cx = c.x * w;
      const cy = c.y * h;
      const rx = c.w * w * (0.85 + cloudFrac * 0.35);
      const ry = c.h * h * (0.85 + cloudFrac * 0.45);
      const alpha = (0.14 + cloudFrac * 0.24) * (c.layer === 0 ? 0.7 : 1);
      const cg = ctx.createRadialGradient(cx, cy, ry * 0.1, cx, cy, rx);
      cg.addColorStop(0, pal.cloudFill + alpha.toFixed(3) + ')');
      cg.addColorStop(0.6, pal.cloudFill + (alpha * 0.52).toFixed(3) + ')');
      cg.addColorStop(1, pal.cloudFill + '0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fog veil
    if (regime === 'fog') {
      const fg = ctx.createLinearGradient(0, h * 0.35, 0, h);
      fg.addColorStop(0, 'rgba(210, 224, 232, 0)');
      fg.addColorStop(1, 'rgba(210, 224, 232, 0.52)');
      ctx.fillStyle = fg;
      ctx.fillRect(0, h * 0.35, w, h * 0.65);
    }

    // Rain streaks
    if (regime === 'rain' || regime === 'storm' || (state.rainMm ?? 0) > 0.05) {
      const intensity = Math.min(1, Math.max(0.28, (state.rainMm || 0.8) / 4));
      const count = Math.round(45 + intensity * 120);
      const slant = windSign * Math.min(0.45, windSpeed / 75);
      ctx.strokeStyle = `rgba(202, 238, 255, ${(0.28 + intensity * 0.36).toFixed(2)})`;
      ctx.lineWidth = Math.max(1, 1.15 * dpr);
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const d = drops[i];
        d.y += (0.85 + d.z * 0.95) * (0.7 + intensity * 0.6) * dt * motion;
        d.x += slant * (0.85 + d.z * 0.8) * dt * motion;
        if (d.y > 1.06) { d.y = -0.06; d.x = Math.random(); }
        if (d.x > 1.08) d.x -= 1.16;
        if (d.x < -0.08) d.x += 1.16;
        const px = d.x * w;
        const py = d.y * h;
        const len = (14 + d.z * 18) * dpr;
        ctx.moveTo(px, py);
        ctx.lineTo(px + slant * len * 1.4, py + len);
      }
      ctx.stroke();
    }

    // Snow crystals
    if (regime === 'snow' || (state.snowfallCm ?? 0) > 0.01) {
      const intensity = Math.min(1, Math.max(0.32, (state.snowfallCm || 0.3) / 1.5));
      const count = Math.round(40 + intensity * 125);
      for (let i = 0; i < count; i++) {
        const d = drops[i];
        d.y += (0.14 + d.z * 0.16) * dt * motion;
        d.x += (windSign * Math.min(0.3, windSpeed / 95) + Math.sin(nowMs * 0.0018 + d.phase) * 0.05) * dt * motion;
        if (d.y > 1.04) { d.y = -0.04; d.x = Math.random(); }
        if (d.x > 1.05) d.x -= 1.1;
        if (d.x < -0.05) d.x += 1.1;
        ctx.fillStyle = `rgba(244, 250, 255, ${(0.45 + d.z * 0.42).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(d.x * w, d.y * h, (1.4 + d.z * 2.2) * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subtle thunderstorm sheet flash
    if (regime === 'storm' && !reducedMotion) {
      if (flash > 0.01) {
        ctx.fillStyle = `rgba(235, 245, 255, ${(flash * 0.34).toFixed(3)})`;
        ctx.fillRect(0, 0, w, h);
        flash *= 0.84;
      } else if (Math.random() < dt * 0.28) {
        flash = 0.85;
      }
    }

    // Subtle horizon glow gradient at bottom
    const ground = ctx.createLinearGradient(0, h * 0.72, 0, h);
    ground.addColorStop(0, 'rgba(6, 19, 28, 0)');
    ground.addColorStop(1, 'rgba(6, 19, 28, 0.72)');
    ctx.fillStyle = ground;
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
  }

  return { render };
}
