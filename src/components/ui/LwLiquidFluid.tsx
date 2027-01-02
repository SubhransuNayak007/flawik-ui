// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useEffect, useRef } from 'react';

export function LiquidFluid({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const pointer = { x: 0.5, y: 0.5, vx: 0, vy: 0 };
    let raf = 0;
    let t = 0;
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
      const nx = (e.clientX - r.left) / Math.max(1, r.width);
      const ny = (e.clientY - r.top) / Math.max(1, r.height);
      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
      pointer.x = nx;
      pointer.y = ny;
    };
    canvas.addEventListener('pointermove', onMove);

    const draw = () => {
      const r = canvas.getBoundingClientRect();
      const w = r.width;
      const h = r.height;
      ctx.fillStyle = 'rgba(10, 10, 10, 0.14)';
      ctx.fillRect(0, 0, w, h);

      const blobs = 4;
      for (let i = 0; i < blobs; i++) {
        const angle = t * (0.6 + i * 0.15) + i * 1.57;
        const bx = w * (pointer.x * 0.4 + 0.3) + Math.cos(angle) * w * 0.18;
        const by = h * (pointer.y * 0.4 + 0.3) + Math.sin(angle * 1.2) * h * 0.18;
        const rad = Math.min(w, h) * (0.28 + (i % 2) * 0.08);
        const grad = ctx.createRadialGradient(bx, by, 4, bx, by, rad);
        if (i === 0) {
          grad.addColorStop(0, 'rgba(0, 122, 255, 0.52)');
          grad.addColorStop(1, 'rgba(0, 122, 255, 0)');
        } else {
          grad.addColorStop(0, 'rgba(210, 210, 210, 0.25)');
          grad.addColorStop(1, 'rgba(210, 210, 210, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(bx, by, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      t += 0.025;
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className={`relative h-[240px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950 ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

export default LiquidFluid;
