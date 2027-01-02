import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * CultBgAnimatedFractalDotGrid — interactive canvas dot matrix with radial pointer wave and optional noise.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBgAnimatedFractalDotGrid({
  dotSize = 4,
  dotSpacing = 18,
  dotOpacity = 0.35,
  waveIntensity = 22,
  waveRadius = 150,
  dotColor = 'rgba(115, 115, 115, 0.7)',
  glowColor = 'rgba(0, 122, 255, 0.9)',
  enableNoise = true,
  noiseOpacity = 0.04,
  className = '',
  children,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const mouseRef = useRef({ x: -9999, y: -9999, inside: false });
  const [size, setSize] = useState({ width: 0, height: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize({ width: Math.floor(rect.width), height: Math.floor(rect.height) });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const draw = useCallback(
    (time) => {
      const canvas = canvasRef.current;
      if (!canvas || size.width === 0 || size.height === 0) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== size.width * dpr || canvas.height !== size.height * dpr) {
        canvas.width = size.width * dpr;
        canvas.height = size.height * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size.width, size.height);

      const cols = Math.ceil(size.width / dotSpacing) + 1;
      const rows = Math.ceil(size.height / dotSpacing) + 1;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const active = mouseRef.current.inside && !reduced;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const bx = i * dotSpacing;
          const by = j * dotSpacing;
          const dx = bx - mx;
          const dy = by - my;
          const dist = Math.hypot(dx, dy);

          let x = bx;
          let y = by;
          let r = dotSize / 2;
          let isLit = false;

          if (active && dist < waveRadius) {
            const factor = 1 - dist / waveRadius;
            const wave = Math.sin(dist * 0.06 - time * 0.005) * waveIntensity * factor;
            const angle = Math.atan2(dy, dx);
            x += Math.cos(angle) * wave * 0.45;
            y += Math.sin(angle) * wave * 0.45;
            r = (dotSize / 2) * (1 + factor * 0.8);
            isLit = factor > 0.25;
          }

          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.globalAlpha = isLit ? Math.min(1, dotOpacity + 0.45) : dotOpacity;
          ctx.fillStyle = isLit ? glowColor : dotColor;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    },
    [size, dotSpacing, dotSize, dotOpacity, waveIntensity, waveRadius, dotColor, glowColor, reduced]
  );

  useEffect(() => {
    let rafId;
    const loop = (t) => {
      draw(t);
      if (!reduced) {
        rafId = requestAnimationFrame(loop);
      }
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [draw, reduced]);

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top, inside: true };
      }}
      onMouseLeave={() => {
        mouseRef.current.inside = false;
      }}
      className={`relative h-full w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      {enableNoise && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: noiseOpacity,
            backgroundImage:
              'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
            backgroundSize: '4px 4px',
          }}
        />
      )}
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
