import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * KokonutBackgroundPaths — flowing multi-layer bezier ribbon paths that part around the cursor.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutBackgroundPaths({
  className = '',
  children,
  count = 18,
  speed = 1,
  interactive = true,
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, amount: 0, on: false });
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
    let start = performance.now();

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
      const t = reduceMotion ? 0 : ((now - start) / 1000) * speed;
      const ptr = pointerRef.current;
      ptr.amount += ((ptr.on ? 1 : 0) - ptr.amount) * 0.1;

      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const strokeBase = isDark ? '245, 245, 245' : '23, 23, 23';

      for (let i = 0; i < count; i++) {
        const s = i / Math.max(1, count - 1) - 0.5;
        const alpha = 0.08 + (i % 3) * 0.06;
        ctx.strokeStyle =
          i === Math.floor(count / 2)
            ? isDark
              ? 'rgba(77, 163, 255, 0.55)'
              : 'rgba(0, 122, 255, 0.45)'
            : `rgba(${strokeBase}, ${alpha})`;
        ctx.lineWidth = i === Math.floor(count / 2) ? 1.5 : 1;

        ctx.beginPath();
        const steps = 40;
        for (let j = 0; j <= steps; j++) {
          const u = j / steps;
          const x = u * (width + 24) - 12;
          const wave = Math.sin(u * Math.PI * 2.2 + t * 0.55 + s * 2.4) * (height * 0.16);
          const tilt = (u - 0.5) * height * 0.25;
          let y = height * 0.5 + s * height * 0.55 + wave + tilt;

          if (interactive && ptr.amount > 0.01) {
            const dx = x - ptr.x;
            const dy = y - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 130) {
              const push = (1 - dist / 130) * 38 * ptr.amount;
              y += (dy >= 0 ? 1 : -1) * push;
            }
          }

          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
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
  }, [count, interactive, reduceMotion, speed]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        pointerRef.current.x = e.clientX - rect.left;
        pointerRef.current.y = e.clientY - rect.top;
        pointerRef.current.on = true;
      }}
      onPointerLeave={() => {
        pointerRef.current.on = false;
      }}
      className={`relative flex min-h-[240px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      {...props}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="relative z-10 text-center">
        {children ?? (
          <>
            <h3 className="text-[20px] font-semibold tracking-tight text-[var(--text-primary)]">
              Quiet Ribbon Paths
            </h3>
            <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
              Move your pointer across the lines to part the flow.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
