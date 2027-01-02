import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * KokonutDrapeBackground — pleated curtain folds that sway in a breeze and part on pointer hover.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutDrapeBackground({
  className = '',
  children,
  wind = 1,
  pleats = 14,
  interactive = true,
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const ptrRef = useRef({ x: 0.5, y: 0.5, active: false });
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
    const start = performance.now();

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

    const draw = (now) => {
      const t = reduceMotion ? 0 : ((now - start) / 1000) * wind;
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const cols = pleats * 4;
      const colW = width / cols;

      for (let c = 0; c < cols; c++) {
        const u = c / cols;
        const phase = u * pleats * Math.PI * 2;
        const sway = Math.sin(t * 1.4 + u * 5) * 0.18;
        const push =
          interactive && ptrRef.current.active && !reduceMotion
            ? Math.exp(-(((u - ptrRef.current.x) * 4) ** 2)) * 0.35
            : 0;
        const shade = 0.5 + 0.5 * Math.sin(phase + sway + push * 3);
        const alpha = isDark ? 0.04 + shade * 0.12 : 0.03 + shade * 0.1;

        ctx.fillStyle = isDark
          ? `rgba(245, 245, 245, ${alpha})`
          : `rgba(23, 23, 23, ${alpha})`;
        ctx.fillRect(c * colW, 0, colW + 1, height);
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [interactive, pleats, reduceMotion, wind]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        ptrRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
          active: true,
        };
      }}
      onPointerLeave={() => {
        ptrRef.current.active = false;
      }}
      className={`relative flex min-h-[240px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      {...props}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="relative z-10 text-center">
        {children ?? (
          <>
            <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">Sunlit Reading Curtain</h3>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              Soft linen folds that shift gently as you brush across.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
