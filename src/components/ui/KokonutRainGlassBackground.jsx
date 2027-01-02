import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * KokonutRainGlassBackground — rain-streaked frosted glass pane you can wipe clear with the pointer.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutRainGlassBackground({
  src = '/images/cats/moon-cat.jpg',
  title = 'Rain on the Reading Window',
  rain = 0.6,
  interactive = true,
  children,
  className = '',
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const wipesRef = useRef([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let width = 0;
    let height = 0;

    const drops = Array.from({ length: Math.max(18, Math.floor(rain * 55)) }, (_, i) => ({
      x: (i * 73) % 100,
      y: (i * 41) % 100,
      vy: 14 + (i % 5) * 8,
      r: 1.5 + (i % 3) * 0.9,
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(20, 20, 20, 0.42)';
      ctx.fillRect(0, 0, width, height);

      // Erase wiped trail
      wipesRef.current = wipesRef.current.filter((w) => now - w.t < 4500);
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      for (const w of wipesRef.current) {
        const alpha = 1 - (now - w.t) / 4500;
        const grad = ctx.createRadialGradient(w.x, w.y, 4, w.x, w.y, 34);
        grad.addColorStop(0, `rgba(0,0,0,${alpha})`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, 34, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Draw falling raindrops
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      for (const d of drops) {
        if (!reduceMotion) {
          d.y = (d.y + (d.vy * dt * 100) / Math.max(1, height)) % 100;
        }
        const px = (d.x / 100) * width;
        const py = (d.y / 100) * height;
        ctx.beginPath();
        ctx.ellipse(px, py, d.r, d.r * 1.8, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [rain, reduceMotion]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (!interactive) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        wipesRef.current.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          t: performance.now(),
        });
      }}
      className={`relative flex min-h-[240px] w-full items-end overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950 p-6 text-white ${className}`}
      {...props}
    >
      <img
        src={src}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="relative z-10">
        <h3 className="text-[18px] font-semibold tracking-tight">{title}</h3>
        {children ?? (
          <p className="mt-1 text-[12px] text-neutral-200">
            Move your pointer to wipe the condensation off the pane.
          </p>
        )}
      </div>
    </div>
  );
}
