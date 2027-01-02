import React, { useEffect, useRef } from 'react';

export interface RippleGridCanvasProps {
  spacing?: number;
  className?: string;
}

interface Ripple {
  x: number;
  y: number;
  start: number;
}

export default function RippleGridCanvas({
  spacing = 28,
  className = '',
}: RippleGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<Ripple[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    const tick = (now: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const dark = document.documentElement.classList.contains('dark');
      const baseDot = dark ? 'rgba(255,255,255,0.2)' : 'rgba(10,10,10,0.16)';
      const accent = dark ? '#4DA3FF' : '#007AFF';

      ripplesRef.current = ripplesRef.current.filter((rp) => now - rp.start < 1600);

      for (let y = spacing * 0.5; y < h; y += spacing) {
        for (let x = spacing * 0.5; x < w; x += spacing) {
          let boost = 0;
          for (let i = 0; i < ripplesRef.current.length; i += 1) {
            const rp = ripplesRef.current[i];
            const age = (now - rp.start) / 1000;
            const ringR = age * 210;
            const d = Math.abs(Math.hypot(x - rp.x, y - rp.y) - ringR);
            if (d < 34) {
              boost = Math.max(boost, (1 - d / 34) * Math.max(0, 1 - age / 1.6));
            }
          }

          const radius = 1.6 + boost * 3.8;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = boost > 0.25 ? accent : baseDot;
          ctx.globalAlpha = boost > 0.25 ? 0.35 + boost * 0.65 : 1;
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [spacing]);

  return (
    <div
      onPointerDown={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ripplesRef.current.push({
          x: e.clientX - r.left,
          y: e.clientY - r.top,
          start: performance.now(),
        });
      }}
      className={`relative h-56 w-full max-w-2xl cursor-pointer overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--elevated)] ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] backdrop-blur-sm">
          Click anywhere to send a ripple
        </span>
      </div>
    </div>
  );
}
