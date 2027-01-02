// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useEffect, useRef } from 'react';

export function SparkleCursor({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const sparks: Array<{ x: number; y: number; vx: number; vy: number; life: number; size: number; blue: boolean }> = [];
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      for (let i = 0; i < 3; i++) {
        sparks.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 2.2,
          vy: (Math.random() - 0.5) * 2.2 - 0.4,
          life: 1,
          size: 2 + Math.random() * 2.5,
          blue: Math.random() > 0.55,
        });
      }
    };
    canvas.addEventListener('pointermove', onMove);

    let raf = 0;
    const loop = () => {
      const r = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.032;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = s.blue ? `rgba(0, 122, 255, ${s.life})` : `rgba(180, 180, 180, ${s.life})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className={`relative h-[220px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
      <span className="pointer-events-none absolute inset-0 grid place-items-center text-[13px] text-[var(--text-secondary)]">
        Move cursor inside to emit sparkles
      </span>
    </div>
  );
}

export default SparkleCursor;
