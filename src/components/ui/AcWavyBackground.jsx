import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * AcWavyBackground — Smooth canvas layered sine-wave ribbons with soft alpha
 * trails and configurable speed.
 */
export default function AcWavyBackground({
  speed = 'slow',
  waveOpacity = 0.45,
  children,
  className = '',
}) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = 0;
    let phase = 0;
    const stepSpeed = speed === 'fast' ? 0.032 : 0.014;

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
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const accent =
        getComputedStyle(canvas).getPropertyValue('--component-accent').trim() || '#007aff';
      const ink =
        getComputedStyle(canvas).getPropertyValue('--text-primary').trim() || '#0a0a0a';

      const layers = [
        { amp: 24, freq: 0.008, y: h * 0.45, color: ink, alpha: waveOpacity * 0.35, width: 22 },
        { amp: 18, freq: 0.011, y: h * 0.52, color: accent, alpha: waveOpacity * 0.65, width: 16 },
        { amp: 28, freq: 0.006, y: h * 0.6, color: ink, alpha: waveOpacity * 0.28, width: 26 },
      ];

      layers.forEach((layer, idx) => {
        ctx.save();
        ctx.globalAlpha = layer.alpha;
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = layer.width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 12) {
          const y =
            layer.y +
            Math.sin(x * layer.freq + phase * (idx + 1) * 0.6) * layer.amp +
            Math.cos(x * layer.freq * 0.5 - phase * 0.5) * (layer.amp * 0.4);
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });

      if (!reduceMotion) {
        phase += stepSpeed;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [speed, waveOpacity, reduceMotion]);

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full blur-[6px]"
      />
      <div className="relative z-10 text-center">{children}</div>
    </div>
  );
}
