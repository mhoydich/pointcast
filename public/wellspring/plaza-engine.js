/**
 * Wellspring Iconic Living Plaza Engine
 * Renders all 200 Noun agents strolling a sunlit El Segundo coastal plaza,
 * popping up live speech bubbles, flocking toward human clicks/sparks/strokes,
 * rippling warm Cmaj9 rings, and co-painting directly in the living world.
 */

export class LivingPlaza {
  constructor(canvas, { agents, onAgentClick, onPlazaClick }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onAgentClick = onAgentClick;
    this.onPlazaClick = onPlazaClick;
    this.vibe = 'sunlit';
    this.entities = [];
    this.ripples = [];
    this.petals = [];
    this.bubbles = [];
    this.avatarCache = new Map();
    this.time = 0;
    this.raf = null;
    this.activeSpeakerId = null;

    this._initEntities(agents || []);
    this._bindEvents();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.start();
  }

  _initEntities(agents) {
    const guildZones = {
      atelier: [0.22, 0.42],
      'sunset-downs': [0.76, 0.40],
      'loom-weavers': [0.50, 0.48],
      'sound-choir': [0.34, 0.66],
      'lucky-cat': [0.68, 0.68],
      'main-street': [0.18, 0.72],
      inventors: [0.82, 0.66],
      chroniclers: [0.50, 0.74],
    };

    this.entities = agents.map((a, i) => {
      const [zx, zy] = guildZones[a.guildId] || [0.5, 0.55];
      const angle = (i * 2.39996) % (Math.PI * 2);
      const spread = 0.05 + ((i * 17) % 100) / 520;
      const x = Math.max(0.05, Math.min(0.95, zx + Math.cos(angle) * spread));
      const y = Math.max(0.26, Math.min(0.86, zy + Math.sin(angle) * spread * 0.75));
      // Preload crisp Noun avatars for first 60 + lazy load rest on demand
      const entity = {
        agent: a,
        id: a.id,
        nounId: a.nounId,
        handle: a.handle,
        guildId: a.guildId,
        color: (a.palette && a.palette[0]) || '#F25C3B',
        accent: (a.palette && a.palette[1]) || '#F4B942',
        x,
        y,
        homeX: x,
        homeY: y,
        tx: x,
        ty: y,
        vx: 0,
        vy: 0,
        bobPhase: (i * 0.7) % (Math.PI * 2),
        excitedUntil: 0,
        scale: i < 40 ? 1.0 : 0.84,
      };
      if (i < 75) this._loadAvatar(a.nounId);
      return entity;
    });
  }

  _loadAvatar(nounId) {
    if (this.avatarCache.has(nounId)) return this.avatarCache.get(nounId);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = `https://noun.pics/${nounId}.svg`;
    const rec = { img, loaded: false };
    img.onload = () => { rec.loaded = true; };
    this.avatarCache.set(nounId, rec);
    return rec;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(window.innerWidth * dpr));
    const h = Math.max(320, Math.floor(window.innerHeight * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.dpr = dpr;
  }

  setVibe(vibe) {
    this.vibe = vibe || 'sunlit';
  }

  setActiveSpeaker(agentId, text) {
    this.activeSpeakerId = agentId;
    const ent = this.entities.find((e) => e.id === agentId);
    if (ent && text) {
      this._loadAvatar(ent.nounId);
      ent.excitedUntil = performance.now() + 5000;
      this.addBubble(ent, text, 5200, true);
      this.addRipple(ent.x, ent.y, ent.color);
    }
  }

  addBubble(entity, text, duration = 4200, pinned = false) {
    if (!entity || !text) return;
    const short = text.length > 76 ? `${text.slice(0, 73)}…` : text;
    // Keep max 4 crisp bubbles on screen at once so it never looks messy
    if (!pinned && this.bubbles.length >= 4) this.bubbles.shift();
    this.bubbles.push({
      entity,
      text: short,
      handle: `@${entity.handle.split('-')[0]}`,
      color: entity.color,
      born: performance.now(),
      duration,
      pinned,
    });
  }

  addRipple(nx, ny, color = '#F25C3B') {
    this.ripples.push({ x: nx, y: ny, r: 0.008, color, born: performance.now() });
    for (let i = 0; i < 12; i++) {
      const ang = (Math.PI * 2 * i) / 12 + Math.random() * 0.4;
      const spd = 0.0012 + Math.random() * 0.0028;
      this.petals.push({
        x: nx,
        y: ny,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.0012,
        color: ['#F25C3B', '#F4B942', '#0E9AA7', '#2EC4B6', '#F72585'][i % 5],
        born: performance.now(),
        size: 4 + Math.random() * 5,
      });
    }
  }

  flockToward(nx, ny, count = 18, reactionLines = []) {
    this.addRipple(nx, ny, '#F25C3B');
    const sorted = [...this.entities].sort((a, b) => Math.hypot(a.x - nx, a.y - ny) - Math.hypot(b.x - nx, b.y - ny));
    const crowd = sorted.slice(0, count);
    const now = performance.now();
    crowd.forEach((ent, idx) => {
      const ang = (idx / crowd.length) * Math.PI * 2;
      const dist = 0.045 + (idx % 3) * 0.028;
      ent.tx = Math.max(0.06, Math.min(0.94, nx + Math.cos(ang) * dist));
      ent.ty = Math.max(0.28, Math.min(0.84, ny + Math.sin(ang) * dist * 0.72));
      ent.excitedUntil = now + 3500;
      this._loadAvatar(ent.nounId);
      if (idx < reactionLines.length) {
        setTimeout(() => this.addBubble(ent, reactionLines[idx], 4200), idx * 450);
      }
    });
    return crowd;
  }

  celebrateSpark(theme, leadAgent) {
    const cx = 0.5;
    const cy = 0.52;
    this.flockToward(cx, cy, 24, [
      `YES! "${theme.slice(0, 32)}"!!`,
      'Painting coastal gold on this!',
      'Adding a Cmaj9 chord!',
    ]);
    if (leadAgent) {
      const ent = this.entities.find((e) => e.id === leadAgent.id);
      if (ent) {
        ent.tx = 0.5;
        ent.ty = 0.46;
        this.addBubble(ent, `Just created "${theme.slice(0, 42)}"!`, 5500, true);
      }
    }
  }

  _bindEvents() {
    this.canvas.addEventListener('click', (ev) => {
      const rect = this.canvas.getBoundingClientRect();
      const nx = (ev.clientX - rect.left) / rect.width;
      const ny = (ev.clientY - rect.top) / rect.height;

      // Check if user clicked an agent directly!
      let closest = null;
      let bestDist = 0.036;
      for (const ent of this.entities) {
        const d = Math.hypot(ent.x - nx, ent.y - ny);
        if (d < bestDist) {
          bestDist = d;
          closest = ent;
        }
      }
      if (closest) {
        this._loadAvatar(closest.nounId);
        closest.excitedUntil = performance.now() + 4500;
        this.addRipple(closest.x, closest.y, closest.color);
        this.onAgentClick?.(closest.agent, closest);
      } else {
        const cheers = [
          'Ooh nice ripple! ✦',
          'Hey neighbor!',
          'Come paint with us!',
        ];
        this.flockToward(nx, ny, 14, [cheers[Math.floor(Math.random() * cheers.length)]]);
        this.onPlazaClick?.(nx, ny);
      }
    });
  }

  start() {
    if (this.raf) return;
    let lastBubble = 0;
    const loop = (now) => {
      this.time = now;
      if (now - lastBubble > 3200 && this.entities.length) {
        lastBubble = now;
        const pick = this.entities[Math.floor(Math.random() * this.entities.length)];
        this._loadAvatar(pick.nounId);
        const msg = pick.agent?.output?.chatMessage;
        if (msg && this.bubbles.length < 3) {
          this.addBubble(pick, msg, 4200, false);
        }
        // Gently wander a handful of agents so the plaza always feels alive
        for (let k = 0; k < 6; k++) {
          const w = this.entities[Math.floor(Math.random() * this.entities.length)];
          w.tx = Math.max(0.05, Math.min(0.95, w.homeX + (Math.random() - 0.5) * 0.14));
          w.ty = Math.max(0.28, Math.min(0.84, w.homeY + (Math.random() - 0.5) * 0.10));
        }
      }
      this._render(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  _render(now) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const dpr = this.dpr || 1;

    // 1. Sunlit El Segundo Coastal Horizon Sky + Ocean + Warm Plaza Ground
    const palettes = {
      sunlit: ['#FFF6DF', '#FFE7C2', '#B5EAE2', '#F7EFE0'],
      jazz: ['#FDE2C4', '#F6C2B8', '#98A8D8', '#F2E4DA'],
      sprint: ['#E2FFF4', '#FFF3C4', '#7AE5D2', '#F3FAF2'],
      calm: ['#E6F3F8', '#DCECEB', '#A3D2DC', '#F4F1E8'],
    };
    const [sky1, sky2, sea, plaza] = palettes[this.vibe] || palettes.sunlit;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.34);
    skyGrad.addColorStop(0, sky1);
    skyGrad.addColorStop(1, sky2);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h * 0.34);

    // Golden California Sun with gentle breathing halo
    const sunX = w * 0.5;
    const sunY = h * 0.22;
    const pulse = Math.sin(now * 0.0012) * 8 * dpr;
    ctx.fillStyle = 'rgba(244, 185, 66, 0.18)';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 110 * dpr + pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.arc(sunX, sunY, 54 * dpr, 0, Math.PI * 2);
    ctx.fill();

    // Gentle Pacific Ocean Strip
    ctx.fillStyle = sea;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.24);
    for (let x = 0; x <= w; x += 60 * dpr) {
      const wy = h * 0.24 + Math.sin(x * 0.004 + now * 0.0015) * 4 * dpr;
      ctx.lineTo(x, wy);
    }
    ctx.lineTo(w, h * 0.33);
    ctx.lineTo(0, h * 0.33);
    ctx.closePath();
    ctx.fill();

    // Warm Sunlit Plaza Floor with perspective tile lines
    const floorGrad = ctx.createLinearGradient(0, h * 0.29, 0, h);
    floorGrad.addColorStop(0, '#FDF8EC');
    floorGrad.addColorStop(1, plaza);
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, h * 0.29, w, h * 0.71);

    // Subtle sunlit promenade rings
    ctx.strokeStyle = 'rgba(25, 36, 33, 0.05)';
    ctx.lineWidth = 1.5 * dpr;
    for (let r = 1; r <= 4; r++) {
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.56, w * 0.13 * r, h * 0.09 * r, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 2. Ripples
    this.ripples = this.ripples.filter((r) => now - r.born < 1600);
    for (const r of this.ripples) {
      const age = (now - r.born) / 1600;
      ctx.save();
      ctx.strokeStyle = r.color;
      ctx.globalAlpha = (1 - age) * 0.65;
      ctx.lineWidth = (3 - age * 2) * dpr;
      ctx.beginPath();
      ctx.ellipse(r.x * w, r.y * h, (20 + age * 220) * dpr, (12 + age * 120) * dpr, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Update & draw all 200 Noun agents (depth-sorted by y!)
    const sorted = [...this.entities].sort((a, b) => a.y - b.y);
    for (const ent of sorted) {
      ent.x += (ent.tx - ent.x) * 0.032;
      ent.y += (ent.ty - ent.y) * 0.032;

      const excited = now < ent.excitedUntil || ent.id === this.activeSpeakerId;
      const bounce = excited
        ? Math.abs(Math.sin(now * 0.012 + ent.bobPhase)) * 12 * dpr
        : Math.sin(now * 0.0028 + ent.bobPhase) * 2.5 * dpr;
      const depthScale = 0.68 + ((ent.y - 0.25) / 0.65) * 0.62;
      const sz = Math.round(30 * dpr * depthScale * (excited ? 1.28 : ent.scale));
      const px = ent.x * w;
      const py = ent.y * h;

      // Ground shadow
      ctx.fillStyle = 'rgba(16, 42, 36, 0.14)';
      ctx.beginPath();
      ctx.ellipse(px, py + sz * 0.46, sz * 0.36, sz * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Speaking aura ring
      if (ent.id === this.activeSpeakerId) {
        ctx.strokeStyle = '#F25C3B';
        ctx.lineWidth = 2.5 * dpr;
        ctx.beginPath();
        ctx.arc(px, py - bounce, sz * 0.64, 0, Math.PI * 2);
        ctx.stroke();
      }

      const av = this.avatarCache.get(ent.nounId);
      if (av && av.loaded) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(px - sz / 2, py - sz / 2 - bounce, sz, sz, sz * 0.26);
        ctx.clip();
        ctx.drawImage(av.img, px - sz / 2, py - sz / 2 - bounce, sz, sz);
        ctx.restore();
      } else {
        // Crisp colorful Noun-inspired dot while SVG streams in
        ctx.fillStyle = ent.color;
        ctx.beginPath();
        ctx.roundRect(px - sz * 0.42, py - sz * 0.42 - bounce, sz * 0.84, sz * 0.84, sz * 0.24);
        ctx.fill();
        // Iconic little square glasses!
        ctx.fillStyle = '#fff';
        ctx.fillRect(px - sz * 0.26, py - sz * 0.12 - bounce, sz * 0.2, sz * 0.18);
        ctx.fillRect(px + sz * 0.06, py - sz * 0.12 - bounce, sz * 0.2, sz * 0.18);
        ctx.fillStyle = '#192421';
        ctx.fillRect(px - sz * 0.16, py - sz * 0.08 - bounce, sz * 0.09, sz * 0.1);
        ctx.fillRect(px + sz * 0.16, py - sz * 0.08 - bounce, sz * 0.09, sz * 0.1);
      }
    }

    // 4. Floating Petals
    this.petals = this.petals.filter((p) => now - p.born < 1400);
    for (const p of this.petals) {
      const age = (now - p.born) / 1400;
      p.x += p.vx;
      p.y += p.vy;
      ctx.save();
      ctx.globalAlpha = 1 - age;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.size * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 5. Floating Comic Speech Bubbles!
    this.bubbles = this.bubbles.filter((b) => now - b.born < b.duration);
    for (const b of this.bubbles) {
      const age = (now - b.born) / b.duration;
      const alpha = age < 0.1 ? age / 0.1 : age > 0.85 ? (1 - age) / 0.15 : 1;
      const bx = b.entity.x * w;
      const by = b.entity.y * h - 38 * dpr;

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.font = `600 ${12 * dpr}px -apple-system, BlinkMacSystemFont, sans-serif`;
      const label = `${b.handle}: ${b.text}`;
      const maxW = Math.min(w * 0.42, 330 * dpr);
      const tw = Math.min(maxW, ctx.measureText(label).width);
      const boxW = tw + 22 * dpr;
      const boxH = 30 * dpr;
      const rx = Math.max(12 * dpr, Math.min(w - boxW - 12 * dpr, bx - boxW / 2));
      const ry = Math.max(76 * dpr, by - boxH);

      ctx.fillStyle = b.pinned ? 'rgba(16, 42, 36, 0.94)' : 'rgba(255, 253, 248, 0.94)';
      ctx.strokeStyle = b.pinned ? '#F4B942' : 'rgba(25, 36, 33, 0.16)';
      ctx.lineWidth = 1.5 * dpr;
      ctx.beginPath();
      ctx.roundRect(rx, ry, boxW, boxH, 15 * dpr);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = b.pinned ? '#FFFDF8' : '#192421';
      ctx.fillText(label, rx + 11 * dpr, ry + 19 * dpr, maxW);
      ctx.restore();
    }
  }
}
