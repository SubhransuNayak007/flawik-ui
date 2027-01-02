import React, { useEffect, useRef } from 'react';

const parseHex = (hex, fallback = [0, 122, 255]) => {
  const clean = String(hex || '').replace('#', '');
  const full = clean.length === 3 ? clean.replace(/./g, c => c + c) : clean;
  const n = parseInt(full.slice(0, 6), 16);
  if (Number.isNaN(n)) return fallback;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

// Default geometric lightning-bolt contour normalized to [-1, 1]
const BOLT_POINTS = [
  [0.14, -0.92],
  [-0.58, 0.12],
  [-0.08, 0.12],
  [-0.22, 0.92],
  [0.58, -0.14],
  [0.06, -0.14]
];

const subdividePath = (pts, perEdge = 18) => {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    for (let s = 0; s < perEdge; s++) {
      const t = s / perEdge;
      out.push({
        x: a[0] + dx * t,
        y: a[1] + dy * t,
        nx,
        ny
      });
    }
  }
  return out;
};

const CONTOUR = subdividePath(BOLT_POINTS, 22);

export default function RbElectricLogo({
  color = '#FFFFFF',
  glowColor = '#007AFF',
  scale = 0.72,
  strands = 4,
  crackle = 1,
  speed = 2.2,
  interactive = true,
  className = '',
  style
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsRef = useRef({ color, glowColor, scale, strands, crackle, speed, interactive });

  useEffect(() => {
    settingsRef.current = { color, glowColor, scale, strands, crackle, speed, interactive };
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const pointer = { x: 0, y: 0, inside: false };
    const pulses = [];
    let width = 1;
    let height = 1;
    let time = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const resize = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = now => {
      raf = 0;
      if (!visible || document.hidden) return;
      const s = settingsRef.current;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!reduceMotion) time += dt * s.speed;

      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].age += dt;
        if (pulses[i].age > 0.9) pulses.splice(i, 1);
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const unit = Math.min(width, height) * 0.44 * s.scale;
      const [cr, cg, cb] = parseHex(s.color, [255, 255, 255]);
      const [gr, gg, gb] = parseHex(s.glowColor, [0, 122, 255]);

      // Subtle filled aura inside silhouette
      ctx.beginPath();
      BOLT_POINTS.forEach(([px, py], idx) => {
        const x = cx + px * unit;
        const y = cy + py * unit;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = `rgba(${gr}, ${gg}, ${gb}, 0.08)`;
      ctx.fill();

      const strandCount = Math.max(1, Math.min(6, Math.round(s.strands)));
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      for (let k = 0; k < strandCount; k++) {
        ctx.beginPath();
        for (let i = 0; i <= CONTOUR.length; i++) {
          const pt = CONTOUR[i % CONTOUR.length];
          const bx = cx + pt.x * unit;
          const by = cy + pt.y * unit;
          let heat = 0;
          if (s.interactive && pointer.inside) {
            const dist = Math.hypot(bx - pointer.x, by - pointer.y);
            heat = Math.exp(-(dist * dist) / (unit * unit * 0.45));
          }
          for (let p = 0; p < pulses.length; p++) {
            const pulse = pulses[p];
            const dist = Math.hypot(bx - pulse.x, by - pulse.y);
            const front = pulse.age * unit * 2.4;
            const ring = Math.exp(-Math.pow((dist - front) / (unit * 0.22), 2));
            heat += ring * (1 - pulse.age / 0.9) * 1.4;
          }
          const n =
            Math.sin(i * 0.55 + time * (2.6 + k * 0.55) + k * 2.1) * 0.55 +
            Math.sin(i * 1.4 - time * (4.1 + k * 0.3) + k * 4.7) * 0.35 +
            Math.sin(i * 3.1 + time * 9.5 + k) * 0.1;
          const amp = (1.6 + k * 1.35 + heat * 9) * s.crackle * (k === 0 ? 0.65 : 1);
          const x = bx + pt.nx * n * amp;
          const y = by + pt.ny * n * amp;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();

        if (k === 0) {
          ctx.shadowBlur = 16;
          ctx.shadowColor = `rgba(${gr}, ${gg}, ${gb}, 0.9)`;
          ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, 0.95)`;
          ctx.lineWidth = 2;
        } else {
          ctx.shadowBlur = 10;
          ctx.shadowColor = `rgba(${gr}, ${gg}, ${gb}, 0.55)`;
          ctx.strokeStyle = `rgba(${gr}, ${gg}, ${gb}, ${(0.25 + 0.35 / strandCount).toFixed(3)})`;
          ctx.lineWidth = 1.15;
        }
        ctx.stroke();
      }
      ctx.shadowBlur = 0;

      if (!reduceMotion) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };

    const onMove = e => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
      wake();
    };

    const onDown = e => {
      if (!settingsRef.current.interactive) return;
      const rect = container.getBoundingClientRect();
      pulses.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, age: 0 });
      if (pulses.length > 4) pulses.shift();
      wake();
    };

    const onLeave = () => {
      pointer.inside = false;
    };

    const ro = new ResizeObserver(() => {
      resize();
      wake();
    });
    ro.observe(container);

    const io = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    io.observe(container);

    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerdown', onDown, { passive: true });
    container.addEventListener('pointerleave', onLeave);
    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden select-none ${className}`.trim()}
      style={style}
      role="img"
      aria-label="Interactive electric logo mark"
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
    </div>
  );
}
