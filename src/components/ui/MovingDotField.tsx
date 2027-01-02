import React, { useEffect, useRef } from 'react';

export interface MovingDotFieldProps {
  spacing?: number;
  repelRadius?: number;
  className?: string;
}

interface Dot {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function MovingDotField({
  spacing = 24,
  repelRadius = 96,
  className = '',
}: MovingDotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dots: Dot[] = [];

    const buildDots = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(r.width));
      const h = Math.max(1, Math.floor(r.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      for (let y = spacing * 0.5; y < h; y += spacing) {
        for (let x = spacing * 0.5; x < w; x += spacing) {
          dots.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    buildDots();
    const ro = new ResizeObserver(buildDots);
    ro.observe(canvas);

    let raf = 0;
    const tick = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const dark = document.documentElement.classList.contains('dark');
      const restColor = dark ? 'rgba(255,255,255,0.28)' : 'rgba(10,10,10,0.22)';
      const activeColor = dark ? '#4DA3FF' : '#007AFF';
      const p = pointerRef.current;

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        const dx = d.x - p.x;
        const dy = d.y - p.y;
        const dist = Math.hypot(dx, dy);

        if (p.active && dist < repelRadius && dist > 0.01) {
          const force = (1 - dist / repelRadius) * 2.2;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }

        d.vx += (d.hx - d.x) * 0.09;
        d.vy += (d.hy - d.y) * 0.09;
        d.vx *= 0.82;
        d.vy *= 0.82;
        d.x += d.vx;
        d.y += d.vy;

        const disp = Math.hypot(d.x - d.hx, d.y - d.hy);
        ctx.beginPath();
        ctx.arc(d.x, d.y, disp > 3 ? 2.6 : 1.8, 0, Math.PI * 2);
        ctx.fillStyle = disp > 5 ? activeColor : restColor;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [repelRadius, spacing]);

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointerRef.current = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className={`relative h-56 w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      <span className="pointer-events-none absolute bottom-3 right-4 text-[11px] font-semibold text-[var(--text-subtle)]">
        Sweep cursor to scatter
      </span>
    </div>
  );
}
