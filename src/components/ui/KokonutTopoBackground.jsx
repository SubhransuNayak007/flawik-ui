import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

function heightAt(x, y, t, hill) {
  let v =
    Math.sin(x * 0.011 + t * 0.25) * Math.cos(y * 0.012 - t * 0.18) * 0.55 +
    Math.sin((x + y) * 0.007 - t * 0.14) * 0.45;
  if (hill.amount > 0.01) {
    const d2 = (x - hill.x) ** 2 + (y - hill.y) ** 2;
    v += hill.amount * 0.65 * Math.exp(-d2 / (110 * 110));
  }
  return v;
}

/**
 * KokonutTopoBackground — animated topographic contour map that rises under the cursor.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutTopoBackground({
  className = '',
  children,
  interval = 0.2,
  speed = 1,
  interactive = true,
  labels = true,
  ...props
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const hillRef = useRef({ x: 0, y: 0, amount: 0, on: false });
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
      const t = reduceMotion ? 0 : ((now - start) / 1000) * speed;
      const hill = hillRef.current;
      hill.amount += ((hill.on && interactive ? 1 : 0) - hill.amount) * 0.1;

      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const minorStroke = isDark ? 'rgba(245, 245, 245, 0.12)' : 'rgba(23, 23, 23, 0.1)';
      const majorStroke = isDark ? 'rgba(77, 163, 255, 0.35)' : 'rgba(0, 122, 255, 0.28)';

      const cell = 14;
      const cols = Math.ceil(width / cell) + 1;
      const rows = Math.ceil(height / cell) + 1;
      const grid = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          grid[r * cols + c] = heightAt(c * cell, r * cell, t, hill);
        }
      }

      const levels = [];
      for (let lvl = -1; lvl <= 1.2; lvl += Math.max(0.08, interval)) {
        levels.push(lvl);
      }

      levels.forEach((lvl, idx) => {
        const isMajor = idx % 3 === 0;
        ctx.strokeStyle = isMajor ? majorStroke : minorStroke;
        ctx.lineWidth = isMajor ? 1.25 : 0.85;
        ctx.beginPath();

        for (let r = 0; r < rows - 1; r++) {
          for (let c = 0; c < cols - 1; c++) {
            const v0 = grid[r * cols + c] - lvl;
            const v1 = grid[r * cols + c + 1] - lvl;
            const v2 = grid[(r + 1) * cols + c + 1] - lvl;
            const v3 = grid[(r + 1) * cols + c] - lvl;
            const pts = [];
            const x = c * cell;
            const y = r * cell;
            if ((v0 < 0) !== (v1 < 0)) pts.push([x + (v0 / (v0 - v1)) * cell, y]);
            if ((v1 < 0) !== (v2 < 0)) pts.push([x + cell, y + (v1 / (v1 - v2)) * cell]);
            if ((v2 < 0) !== (v3 < 0)) pts.push([x + (v3 / (v3 - v2)) * cell, y + cell]);
            if ((v3 < 0) !== (v0 < 0)) pts.push([x, y + (v0 / (v0 - v3)) * cell]);
            if (pts.length >= 2) {
              ctx.moveTo(pts[0][0], pts[0][1]);
              ctx.lineTo(pts[1][0], pts[1][1]);
            }
          }
        }
        ctx.stroke();
      });

      if (labels) {
        ctx.fillStyle = isDark ? 'rgba(245, 245, 245, 0.38)' : 'rgba(23, 23, 23, 0.35)';
        ctx.font = '500 10px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText('540m', width * 0.14, height * 0.24);
        ctx.fillText('600m', width * 0.72, height * 0.76);
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [interactive, interval, labels, reduceMotion, speed]);

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return;
        hillRef.current.x = e.clientX - rect.left;
        hillRef.current.y = e.clientY - rect.top;
        hillRef.current.on = true;
      }}
      onPointerLeave={() => {
        hillRef.current.on = false;
      }}
      className={`relative flex min-h-[240px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 ${className}`}
      {...props}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="relative z-10 text-center">
        {children ?? (
          <>
            <h3 className="text-[18px] font-semibold text-[var(--text-primary)]">Cat Ridge Survey</h3>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              Hover to raise a contour hill across the map.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
