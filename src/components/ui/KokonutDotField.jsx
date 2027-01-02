import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * KokonutDotField — spring-coupled dot grid that ripples on pointer swipe and click shockwave.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutDotField({
  className = '',
  children,
  spacing = 18,
  interactive = true,
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const ptrRef = useRef({ x: -999, y: -999, vx: 0, vy: 0, active: false });
  const shockRef = useRef(null);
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

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const dotColor = isDark ? 'rgba(245, 245, 245, 0.35)' : 'rgba(23, 23, 23, 0.28)';
      const accentColor = isDark ? 'rgba(77, 163, 255, 0.85)' : 'rgba(0, 122, 255, 0.8)';

      const t = reduceMotion ? 0 : now * 0.0012;
      const shock = shockRef.current;
      const shockAge = shock ? (now - shock.t) / 1000 : 99;
      const shockRadius = shockAge * 360;

      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          let ox = 0;
          let oy = 0;
          let highlight = false;

          if (interactive && !reduceMotion) {
            const dx = x - ptrRef.current.x;
            const dy = y - ptrRef.current.y;
            const dist = Math.hypot(dx, dy);
            if (ptrRef.current.active && dist < 70 && dist > 0.1) {
              const push = (1 - dist / 70) * 10;
              ox += (dx / dist) * push;
              oy += (dy / dist) * push;
              highlight = true;
            }
            if (shock && shockAge < 1.1) {
              const sdx = x - shock.x;
              const sdy = y - shock.y;
              const sdist = Math.hypot(sdx, sdy);
              const band = Math.abs(sdist - shockRadius);
              if (band < 28 && sdist > 0.1) {
                const wave = (1 - band / 28) * (1 - shockAge / 1.1) * 11;
                ox += (sdx / sdist) * wave;
                oy += (sdy / sdist) * wave;
                highlight = true;
              }
            }
          }

          const pulse = 0.5 + 0.5 * Math.sin(x * 0.025 + y * 0.025 + t);
          const r = 1.2 + pulse * 1.1 + (highlight ? 0.8 : 0);

          ctx.fillStyle = highlight ? accentColor : dotColor;
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduceMotion) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [interactive, reduceMotion, spacing]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        ptrRef.current.x = e.clientX - rect.left;
        ptrRef.current.y = e.clientY - rect.top;
        ptrRef.current.active = true;
      }}
      onPointerLeave={() => {
        ptrRef.current.active = false;
      }}
      onClick={(e) => {
        if (!interactive) return;
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        shockRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          t: performance.now(),
        };
      }}
      className={`relative flex min-h-[240px] w-full cursor-crosshair items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      {...props}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none relative z-10 text-center">
        {children ?? (
          <>
            <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">Catnip Dot Field</h3>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              Swipe or click anywhere to send a ripple across the grid.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
