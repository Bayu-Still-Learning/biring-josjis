(() => {
// Background night sky, subtle ASCII matrix grid, twinkling stars, and drifting snowfall

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

window.ChristmasApp = window.ChristmasApp || {};
window.ChristmasApp.SnowfallScene = class SnowfallScene {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    const rand = seededRandom(20261225);

    // Distant twinkling background stars
    this.stars = Array.from({ length: 140 }, () => ({
      x: rand() * width,
      y: rand() * height * 0.92,
      size: rand() < 0.78 ? 1.1 : rand() < 0.94 ? 1.7 : 2.3,
      phase: rand() * Math.PI * 2,
      speed: 1.2 + rand() * 2.8,
      baseAlpha: 0.18 + rand() * 0.52,
      tint: rand() < 0.2 ? '#bfe8ff' : rand() < 0.35 ? '#fff3d1' : '#e6f4ff',
    }));

    // Soft cinematic background bokeh orbs (depth of field)
    const bokehPalette = [
      'rgba(255, 214, 130, 0.08)',
      'rgba(255, 248, 232, 0.065)',
      'rgba(255, 92, 118, 0.06)',
      'rgba(96, 215, 235, 0.06)',
    ];
    this.bokeh = Array.from({ length: 16 }, (_, idx) => ({
      x: rand() * width,
      y: 35 + rand() * (height * 0.62),
      radius: 22 + rand() * 36,
      driftX: (rand() - 0.5) * 14,
      driftY: (rand() - 0.5) * 10,
      phase: rand() * Math.PI * 2,
      speed: 0.25 + rand() * 0.45,
      color: bokehPalette[idx % bokehPalette.length],
    }));

    // Multi-layered falling ASCII snow particles (3 distinct 3D depth layers: far, mid, near)
    const farGlyphs = ['.', '·'];
    const midGlyphs = ['.', '·', '*', '+'];
    const nearGlyphs = ['*', '+', '·'];
    this.flakes = Array.from({ length: 135 }, (_, idx) => {
      const layer = idx < 55 ? 0 : idx < 105 ? 1 : 2;
      const depth = layer === 0 ? 0.22 + rand() * 0.18 : layer === 1 ? 0.5 + rand() * 0.22 : 0.85 + rand() * 0.25;
      const pool = layer === 0 ? farGlyphs : layer === 1 ? midGlyphs : nearGlyphs;
      return {
        layer,
        x: rand() * width,
        y: rand() * height,
        depth,
        vy: layer === 0 ? 11 + rand() * 9 : layer === 1 ? 24 + rand() * 14 : 40 + rand() * 18,
        swayAmp: layer === 0 ? 4 + rand() * 6 : layer === 1 ? 8 + rand() * 12 : 13 + rand() * 14,
        swayFreq: 0.35 + rand() * 0.75,
        phase: rand() * Math.PI * 2,
        glyph: pool[Math.floor(rand() * pool.length)],
        alpha: layer === 0 ? 0.18 + rand() * 0.2 : layer === 1 ? 0.38 + rand() * 0.28 : 0.68 + rand() * 0.26,
      };
    });
  }

  drawAurora(ctx, t, w, h) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const ribbons = [
      { baseY: h * 0.16, amp: 24, speed: 0.22, phase: 0.4, radiusY: 96, c0: 'rgba(28, 198, 152, 0.095)', c1: 'rgba(42, 130, 198, 0.045)' },
      { baseY: h * 0.24, amp: 20, speed: -0.17, phase: 2.1, radiusY: 84, c0: 'rgba(138, 92, 224, 0.06)', c1: 'rgba(255, 204, 112, 0.035)' },
      { baseY: h * 0.12, amp: 16, speed: 0.15, phase: 4.3, radiusY: 70, c0: 'rgba(56, 222, 184, 0.07)', c1: 'rgba(24, 96, 158, 0.03)' },
    ];
    for (const r of ribbons) {
      const cx = w * 0.5 + Math.sin(t * r.speed + r.phase) * 95;
      const cy = r.baseY + Math.cos(t * (r.speed * 0.85) + r.phase) * r.amp;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(2.4, 0.55);
      const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, r.radiusY * 1.45);
      grad.addColorStop(0, r.c0);
      grad.addColorStop(0.55, r.c1);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, r.radiusY * 1.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  drawBokeh(ctx, t, h) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const b of this.bokeh) {
      if (b.y > h - 20) continue;
      const x = b.x + Math.sin(t * b.speed + b.phase) * b.driftX;
      const y = b.y + Math.cos(t * b.speed * 0.8 + b.phase) * b.driftY;
      const pulse = 0.72 + 0.28 * Math.sin(t * (b.speed * 1.6) + b.phase);
      ctx.globalAlpha = pulse;
      const grad = ctx.createRadialGradient(x, y, b.radius * 0.12, x, y, b.radius);
      grad.addColorStop(0, b.color);
      grad.addColorStop(0.72, b.color);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, b.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  draw(ctx, t, sceneHeight) {
    const w = this.width;
    const h = sceneHeight;

    // Deep midnight sky gradient
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#02060c');
    bg.addColorStop(0.55, '#040e18');
    bg.addColorStop(1, '#061420');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Slow flowing aurora in upper sky
    this.drawAurora(ctx, t, w, h);

    // Subtle terminal dot-grid horizon in the lower half of the scene
    const gridTop = Math.floor(h * 0.52);
    const stepX = 7;
    const stepY = 9;
    ctx.fillStyle = 'rgba(72, 130, 152, 0.16)';
    for (let y = gridTop; y < h - 8; y += stepY) {
      const fade = Math.min(1, (y - gridTop) / 90);
      ctx.globalAlpha = 0.08 + fade * 0.14;
      for (let x = 6; x < w - 4; x += stepX) {
        ctx.fillRect(x, y, 1.2, 1.2);
      }
    }
    ctx.globalAlpha = 1;

    // Soft cinematic depth-of-field bokeh behind stars & tree
    this.drawBokeh(ctx, t, h);

    // Twinkling stars
    for (const s of this.stars) {
      if (s.y > h - 6) continue;
      const tw = 0.5 + 0.5 * Math.sin(t * s.speed + s.phase);
      ctx.globalAlpha = s.baseAlpha * (0.35 + 0.65 * tw);
      ctx.fillStyle = s.tint;
      ctx.fillRect(s.x, s.y, s.size, s.size);
    }

    // Falling snow particles (3 distinct 3D layers)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const f of this.flakes) {
      const y = (f.y + t * f.vy) % (h + 16) - 8;
      const x = (f.x + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp + w) % w;
      ctx.globalAlpha = f.alpha;

      if (f.layer === 2) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = f.alpha * 0.42;
        const g = ctx.createRadialGradient(x, y, 0.3, x, y, 5.5);
        g.addColorStop(0, 'rgba(235, 249, 255, 0.9)');
        g.addColorStop(1, 'rgba(180, 230, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = '#f4fbff';
        ctx.font = '12px ui-monospace, Consolas, Menlo, monospace';
        if (f.glyph === '·') {
          ctx.beginPath();
          ctx.arc(x, y, 1.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillText(f.glyph, x, y);
        }
      } else if (f.layer === 1) {
        ctx.fillStyle = '#cce7f5';
        ctx.font = '10px ui-monospace, Consolas, Menlo, monospace';
        if (f.glyph === '.' || f.glyph === '·') {
          ctx.fillRect(x, y, 1.4, 1.4);
        } else {
          ctx.fillText(f.glyph, x, y);
        }
      } else {
        ctx.fillStyle = '#89b7ce';
        ctx.fillRect(x, y, 1.0, 1.0);
      }
    }
    ctx.globalAlpha = 1;
  }
};
})();
