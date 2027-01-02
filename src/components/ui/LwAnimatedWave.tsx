// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useEffect, useRef } from 'react';

export interface AnimatedWaveProps {
  className?: string;
  speed?: number;
  amplitude?: number;
  waveCount?: number;
}

export function AnimatedWave({
  className = '',
  speed = 0.016,
  amplitude = 34,
  waveCount = 5,
}: AnimatedWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    let t = 0;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < waveCount; i++) {
        const ratio = i / Math.max(1, waveCount - 1);
        ctx.beginPath();
        const baseY = h * (0.42 + ratio * 0.28);
        for (let x = 0; x <= w; x += 6) {
          const n1 = Math.sin(x * 0.008 + t + i * 0.9) * amplitude;
          const n2 = Math.cos(x * 0.015 - t * 0.65 + i * 1.4) * (amplitude * 0.35);
          const y = baseY + n1 + n2;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          i === Math.floor(waveCount / 2)
            ? 'rgba(0, 122, 255, 0.55)'
            : `rgba(140, 140, 140, ${0.18 + ratio * 0.3})`;
        ctx.lineWidth = i === Math.floor(waveCount / 2) ? 2 : 1.25;
        ctx.stroke();
      }
      if (!reduce) {
        t += speed;
        raf = requestAnimationFrame(draw);
      }
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [speed, amplitude, waveCount]);

  return (
    <div className={`relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl bg-[var(--sunken)] ${className}`}>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

export default AnimatedWave;
