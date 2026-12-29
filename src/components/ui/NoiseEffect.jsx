import React, { useEffect, useRef } from 'react';

/**
 * Animated film-grain noise overlay rendered on an offscreen-scaled 2D canvas.
 */
export default function NoiseEffect({ opacity = 0.14, speed = 80, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const w = 160;
    const h = 100;
    canvas.width = w;
    canvas.height = h;
    const img = ctx.createImageData(w, h);
    const data = img.data;

    const draw = () => {
      for (let i = 0; i < data.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    };

    draw();
    if (typeof window === 'undefined' || speed <= 0) return undefined;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let id = 0;

    const sync = () => {
      if (id) {
        window.clearInterval(id);
        id = 0;
      }
      if (!motionQuery.matches) {
        id = window.setInterval(draw, speed);
      }
    };

    sync();
    motionQuery.addEventListener('change', sync);
    return () => {
      if (id) window.clearInterval(id);
      motionQuery.removeEventListener('change', sync);
    };
  }, [speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity, imageRendering: 'pixelated' }}
    />
  );
}
