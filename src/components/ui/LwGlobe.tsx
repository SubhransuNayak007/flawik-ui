// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useEffect, useRef } from 'react';

export interface GlobeProps {
  className?: string;
  size?: number;
}

export function Globe({ className = '', size = 260 }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const points: Array<[number, number, number]> = [];
    const total = 420;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      points.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
    }

    let angle = 0;
    let dragging = false;
    let lastX = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      angle += (e.clientX - lastX) * 0.01;
      lastX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };
    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let raf = 0;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.4;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(130, 130, 130, 0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      for (let i = 0; i < points.length; i++) {
        const [x, y, z] = points[i];
        const rx = x * cos - z * sin;
        const rz = x * sin + z * cos;
        if (rz < -0.15) continue;
        const alpha = Math.max(0.12, (rz + 1) * 0.45);
        const px = cx + rx * radius;
        const py = cy + y * radius;
        ctx.beginPath();
        ctx.arc(px, py, i % 37 === 0 ? 2.6 : 1.4, 0, Math.PI * 2);
        ctx.fillStyle = i % 37 === 0 ? `rgba(0, 122, 255, ${alpha})` : `rgba(128, 128, 128, ${alpha})`;
        ctx.fill();
      }
      if (!reduce && !dragging) angle += 0.004;
      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [size]);

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ width: size, height: size }}
        className="cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}

export default Globe;
