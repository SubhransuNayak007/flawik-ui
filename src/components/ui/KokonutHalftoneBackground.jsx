import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * KokonutHalftoneBackground — canvas halftone dot-matrix backdrop with optional cursor loupe.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutHalftoneBackground({
  className = '',
  children,
  cell = 10,
  angle = 45,
  loupe = true,
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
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

    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const ink = isDark ? 'rgba(245, 245, 245, 0.28)' : 'rgba(23, 23, 23, 0.22)';
      const accentInk = isDark ? 'rgba(77, 163, 255, 0.55)' : 'rgba(0, 122, 255, 0.45)';

      const cx = width * 0.68;
      const cy = height * 0.48;
      const r = Math.min(width, height) * 0.36;
      const step = Math.max(6, cell);
      const diag = Math.hypot(width, height);
      const ptr = pointerRef.current;

      for (let u = -diag; u < diag; u += step) {
        for (let v = -diag; v < diag; v += step) {
          const x = width * 0.5 + u * cos - v * sin;
          const y = height * 0.5 + u * sin + v * cos;
          if (x < -step || x > width + step || y < -step || y > height + step) continue;

          const nx = (x - cx) / r;
          const ny = (y - cy) / r;
          const d2 = nx * nx + ny * ny;
          let tone = 0.08;
          if (d2 < 1) {
            const nz = Math.sqrt(1 - d2);
            const lambert = Math.max(nx * -0.55 + ny * -0.6 + nz * 0.58, 0);
            tone = 0.12 + 0.88 * lambert;
          }

          const inLoupe =
            loupe && !reduceMotion && ptr.active && Math.hypot(x - ptr.x, y - ptr.y) < 76;
          const radius = (step * 0.44) * tone * (inLoupe ? 1.35 : 1);
          if (radius <= 0.35) continue;

          ctx.fillStyle = inLoupe ? accentInk : ink;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const renderLoop = () => {
      draw();
      if (!reduceMotion && loupe) {
        raf = requestAnimationFrame(renderLoop);
      }
    };

    renderLoop();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [angle, cell, loupe, reduceMotion]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        pointerRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className={`relative flex min-h-[260px] w-full items-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      {...props}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="relative z-10 max-w-sm">
        {children ?? (
          <>
            <p className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">Halftone edition</p>
            <h3 className="mt-1 text-[20px] font-semibold tracking-tight text-[var(--text-primary)]">
              Quiet archive print
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              Move across the dot screen to inspect finer ink density under the loupe.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
