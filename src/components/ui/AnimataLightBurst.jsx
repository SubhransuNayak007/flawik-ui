import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataLightBurst — interactive radial light-ray burst behind display text that tracks the pointer.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataLightBurst({
  text = 'FLAWIK',
  spread = 0.65,
  rays = 36,
  pointer = true,
  className = '',
  textClassName = '',
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const targetRef = useRef({ x: 0.5, y: 0.5 });
  const currentRef = useRef({ x: 0.5, y: 0.5 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let time = 0;

    const draw = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * (reduceMotion ? 1 : 0.12);
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * (reduceMotion ? 1 : 0.12);

      const cx = currentRef.current.x * w;
      const cy = currentRef.current.y * h;
      const maxR = Math.hypot(w, h) * 0.55 * Math.max(0.2, Math.min(1, spread));

      ctx.clearRect(0, 0, w, h);

      const accent = getComputedStyle(container).getPropertyValue('--component-accent').trim() || '#007aff';
      const rayCount = Math.max(8, Math.round(rays));

      for (let i = 0; i < rayCount; i++) {
        const baseAngle = (i / rayCount) * Math.PI * 2;
        const wobble = reduceMotion ? 0 : Math.sin(time * 0.9 + i * 1.7) * 0.04;
        const angle = baseAngle + wobble;
        const halfWidth = (Math.PI / rayCount) * 0.55;
        const intensity = 0.06 + 0.08 * (0.5 + 0.5 * Math.sin(i * 2.3 + time * 1.2));

        const grad = ctx.createRadialGradient(cx, cy, 4 * dpr, cx, cy, maxR);
        grad.addColorStop(0, accent);
        grad.addColorStop(1, 'transparent');

        ctx.save();
        ctx.globalAlpha = intensity;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, maxR, angle - halfWidth, angle + halfWidth);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      if (!reduceMotion) {
        time += 0.016;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (raf) cancelAnimationFrame(raf);
    };
  }, [spread, rays, reduceMotion]);

  const handlePointerMove = (e) => {
    if (!pointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    targetRef.current = {
      x: (e.clientX - rect.left) / Math.max(1, rect.width),
      y: (e.clientY - rect.top) / Math.max(1, rect.height),
    };
  };

  const handlePointerLeave = () => {
    if (pointer) targetRef.current = { x: 0.5, y: 0.5 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'relative flex h-44 w-full items-center justify-center overflow-hidden rounded-2xl bg-[var(--surface)]',
        className,
      )}
      {...props}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <span
        className={cn(
          'relative z-10 select-none text-4xl font-semibold tracking-tight text-[var(--text-primary)]',
          textClassName,
        )}
      >
        {text}
      </span>
    </div>
  );
}
