/**
 * Wellspring Co-Paint Live Mural Engine
 * Humans paint brushes or geometric stamps; nearby agents paint harmonious
 * companion forms around every stroke in real time.
 */

export class MuralCanvas {
  constructor(canvas, { onHumanStroke }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onHumanStroke = onHumanStroke;
    this.strokes = [];
    this.tool = 'brush';
    this.color = '#F25C3B';
    this.size = 9;
    this.drawing = false;
    this.currentPoints = [];
    this.badges = [];

    this._bindEvents();
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(600, Math.floor(rect.width * dpr));
    const h = Math.max(360, Math.floor(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.redraw();
  }

  setStrokes(list) {
    this.strokes = [...(list || [])];
    this.redraw();
  }

  addStroke(stroke) {
    if (this.strokes.some((s) => s.id === stroke.id)) return;
    this.strokes.push(stroke);
    if (stroke.kind === 'agent') {
      this.badges.push({
        text: `${stroke.author} added ${stroke.tool}`,
        x: stroke.x ?? 0.5,
        y: stroke.y ?? 0.5,
        born: Date.now(),
      });
      setTimeout(() => {
        this.badges = this.badges.filter((b) => Date.now() - b.born < 3800);
        this.redraw();
      }, 3900);
    }
    this.redraw();
  }

  clear() {
    this.strokes = [];
    this.badges = [];
    this.redraw();
  }

  toDataURL() {
    // Redraw cleanly without ephemeral toast badges before snapshotting
    const saved = this.badges;
    this.badges = [];
    this.redraw();
    const url = this.canvas.toDataURL('image/png');
    this.badges = saved;
    this.redraw();
    return url;
  }

  _pos(ev) {
    const rect = this.canvas.getBoundingClientRect();
    const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
    return [
      Math.max(0, Math.min(1, (clientX - rect.left) / rect.width)),
      Math.max(0, Math.min(1, (clientY - rect.top) / rect.height)),
    ];
  }

  _bindEvents() {
    const down = (ev) => {
      ev.preventDefault();
      const [nx, ny] = this._pos(ev);
      if (this.tool === 'brush') {
        this.drawing = true;
        this.currentPoints = [[nx, ny]];
      } else {
        const stroke = {
          id: `local-${Date.now()}`,
          author: 'You',
          kind: 'human',
          tool: this.tool,
          x: nx,
          y: ny,
          r: 0.065,
          amp: 0.035,
          color: this.color,
          size: this.size,
          alpha: 0.88,
        };
        this.addStroke(stroke);
        this.onHumanStroke?.(stroke);
      }
    };

    const move = (ev) => {
      if (!this.drawing) return;
      ev.preventDefault();
      const [nx, ny] = this._pos(ev);
      const last = this.currentPoints[this.currentPoints.length - 1];
      if (!last || Math.hypot(nx - last[0], ny - last[1]) > 0.008) {
        this.currentPoints.push([nx, ny]);
        this.redraw();
        this._drawFreehand(this.currentPoints, this.color, this.size, 0.9);
      }
    };

    const up = () => {
      if (!this.drawing) return;
      this.drawing = false;
      if (this.currentPoints.length >= 2) {
        const stroke = {
          id: `local-${Date.now()}`,
          author: 'You',
          kind: 'human',
          tool: 'brush',
          points: this.currentPoints.slice(0, 120),
          color: this.color,
          size: this.size,
          alpha: 0.92,
        };
        this.addStroke(stroke);
        this.onHumanStroke?.(stroke);
      }
      this.currentPoints = [];
    };

    this.canvas.addEventListener('mousedown', down);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    this.canvas.addEventListener('touchstart', down, { passive: false });
    this.canvas.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', up);
  }

  _drawFreehand(points, color, size, alpha) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    if (!points || points.length < 2) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = (size || 8) * (w / 760);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(points[0][0] * w, points[0][1] * h);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i][0] * w, points[i][1] * h);
    }
    ctx.stroke();
    ctx.restore();
  }

  _drawStroke(s) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const cx = (s.x ?? 0.5) * w;
    const cy = (s.y ?? 0.5) * h;
    const rad = (s.r ?? 0.06) * Math.min(w, h);

    if (s.tool === 'brush' && s.points) {
      return this._drawFreehand(s.points, s.color, s.size, s.alpha ?? 0.9);
    }

    ctx.save();
    ctx.globalAlpha = s.alpha ?? 0.8;
    ctx.fillStyle = s.color || '#F25C3B';
    ctx.strokeStyle = s.color || '#F25C3B';

    if (s.tool === 'sun') {
      // Sunburst rays + glowing disc
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * rad * 1.15, cy + Math.sin(ang) * rad * 1.15);
        ctx.lineTo(cx + Math.cos(ang) * rad * 1.65, cy + Math.sin(ang) * rad * 1.65);
        ctx.lineWidth = Math.max(3, rad * 0.12);
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    } else if (s.tool === 'bloom') {
      for (let p = 0; p < 7; p++) {
        const ang = (p / 7) * Math.PI * 2;
        ctx.beginPath();
        ctx.ellipse(
          cx + Math.cos(ang) * rad * 0.72,
          cy + Math.sin(ang) * rad * 0.72,
          rad * 0.52,
          rad * 0.28,
          ang,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      ctx.fillStyle = '#FFD166';
      ctx.beginPath();
      ctx.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
      ctx.fill();
    } else if (s.tool === 'wave') {
      const yBase = cy;
      const amp = (s.amp || 0.035) * h;
      ctx.lineWidth = Math.max(5, h * 0.014);
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let x = 0; x <= w; x += 16) {
        const y = yBase + Math.sin(x * 0.015 + cy * 0.02) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (s.tool === 'arch') {
      ctx.lineWidth = Math.max(6, rad * 0.28);
      ctx.beginPath();
      ctx.arc(cx, cy + rad * 0.3, rad * 1.1, Math.PI, 0);
      ctx.stroke();
    } else if (s.tool === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? rad : rad * 0.42;
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const px = cx + Math.cos(ang) * r;
        const py = cy + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    } else if (s.tool === 'cat-stamp') {
      // Minimal playful Lucky Cat silhouette stamp
      ctx.beginPath();
      ctx.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
      ctx.fill();
      // Ears
      ctx.beginPath();
      ctx.moveTo(cx - rad * 0.65, cy - rad * 0.35);
      ctx.lineTo(cx - rad * 0.55, cy - rad * 1.05);
      ctx.lineTo(cx - rad * 0.1, cy - rad * 0.68);
      ctx.moveTo(cx + rad * 0.65, cy - rad * 0.35);
      ctx.lineTo(cx + rad * 0.55, cy - rad * 1.05);
      ctx.lineTo(cx + rad * 0.1, cy - rad * 0.68);
      ctx.fill();
      // Happy eyes
      ctx.strokeStyle = '#FAF6EE';
      ctx.lineWidth = Math.max(2.5, rad * 0.09);
      ctx.beginPath();
      ctx.arc(cx - rad * 0.28, cy - rad * 0.08, rad * 0.13, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + rad * 0.28, cy - rad * 0.08, rad * 0.13, Math.PI, 0);
      ctx.stroke();
    }

    ctx.restore();
  }

  redraw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    // Warm sunlit risograph paper background
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#FFFDF7');
    grad.addColorStop(0.65, '#FAF2E1');
    grad.addColorStop(1, '#E9F6F3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle studio dot grid
    ctx.fillStyle = 'rgba(25, 36, 33, 0.07)';
    const step = Math.max(24, Math.floor(w / 28));
    for (let x = step; x < w; x += step) {
      for (let y = step; y < h; y += step) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    for (const s of this.strokes) this._drawStroke(s);

    // Draw ephemeral AI painter callout pills
    const now = Date.now();
    this.badges = this.badges.filter((b) => now - b.born < 3800);
    for (const b of this.badges) {
      const bx = Math.min(w - 220, Math.max(16, b.x * w - 70));
      const by = Math.min(h - 36, Math.max(28, b.y * h - 22));
      ctx.save();
      ctx.font = `600 ${Math.max(12, Math.floor(w / 62))}px -apple-system, sans-serif`;
      const tw = ctx.measureText(b.text).width;
      ctx.fillStyle = 'rgba(16, 42, 36, 0.88)';
      ctx.beginPath();
      ctx.roundRect(bx, by - 18, tw + 20, 26, 13);
      ctx.fill();
      ctx.fillStyle = '#FAF6EE';
      ctx.fillText(b.text, bx + 10, by - 1);
      ctx.restore();
    }
  }
}
