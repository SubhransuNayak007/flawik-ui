import React, { useCallback, useEffect, useRef } from 'react';

export interface ClickSparkStageProps {
  children: React.ReactNode;
  sparkCount?: number;
  sparkRadius?: number;
  sparkSize?: number;
  durationMs?: number;
  className?: string;
}

interface Spark {
  x: number;
  y: number;
  angle: number;
  start: number;
}

export default function ClickSparkStage({
  children,
  sparkCount = 10,
  sparkRadius = 34,
  sparkSize = 10,
  durationMs = 420,
  className = '',
}: ClickSparkStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const sparksRef = useRef<Spark[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    let raf = 0;
    const tick = (now: number) => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const dark = document.documentElement.classList.contains('dark');
      const color = dark ? '#4DA3FF' : '#007AFF';
      const ink = dark ? '#FFFFFF' : '#0A0A0A';

      sparksRef.current = sparksRef.current.filter((s) => now - s.start < durationMs);

      for (let i = 0; i < sparksRef.current.length; i += 1) {
        const s = sparksRef.current[i];
        const t = (now - s.start) / durationMs;
        const ease = 1 - Math.pow(1 - t, 3);
        const dist = ease * sparkRadius;
        const len = sparkSize * (1 - t);

        const x1 = s.x + Math.cos(s.angle) * dist;
        const y1 = s.y + Math.sin(s.angle) * dist;
        const x2 = s.x + Math.cos(s.angle) * (dist + len);
        const y2 = s.y + Math.sin(s.angle) * (dist + len);

        ctx.strokeStyle = i % 2 === 0 ? color : ink;
        ctx.globalAlpha = 1 - t;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [durationMs, sparkRadius, sparkSize]);

  const spawn = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const r = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const now = performance.now();
      for (let i = 0; i < sparkCount; i += 1) {
        sparksRef.current.push({
          x,
          y,
          angle: (Math.PI * 2 * i) / sparkCount,
          start: now,
        });
      }
    },
    [sparkCount]
  );

  return (
    <div ref={wrapRef} onPointerDown={spawn} className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />
      {children}
    </div>
  );
}
