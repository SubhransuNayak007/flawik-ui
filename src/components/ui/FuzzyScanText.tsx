import React, { useEffect, useRef, useState } from 'react';

export interface FuzzyScanTextProps {
  text?: string;
  baseIntensity?: number;
  hoverIntensity?: number;
  fontSize?: number;
  className?: string;
}

export default function FuzzyScanText({
  text = 'WHISKERS',
  baseIntensity = 0.28,
  hoverIntensity = 0.04,
  fontSize = 64,
  className = '',
}: FuzzyScanTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoveredRef = useRef(false);
  const [labelText] = useState(text);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offscreen = document.createElement('canvas');
    const octx = offscreen.getContext('2d');
    if (!octx) return;

    let raf = 0;
    const padX = 28;
    const padY = 16;

    const renderSource = () => {
      const dark = document.documentElement.classList.contains('dark');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const font = `700 ${fontSize}px "SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      octx.font = font;
      const metrics = octx.measureText(text);
      const w = Math.ceil(metrics.width + padX * 2);
      const h = Math.ceil(fontSize * 1.35 + padY * 2);

      offscreen.width = w * dpr;
      offscreen.height = h * dpr;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.clearRect(0, 0, w, h);
      octx.font = font;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = dark ? '#FFFFFF' : '#0A0A0A';
      octx.fillText(text, w * 0.5, h * 0.52);

      return { w, h, dpr };
    };

    let dims = renderSource();
    const observer = new MutationObserver(() => {
      dims = renderSource();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });

    const draw = () => {
      const { w, h, dpr } = dims;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const intensity = reduced ? 0 : hoveredRef.current ? hoverIntensity : baseIntensity;
      const slicePx = Math.max(1, Math.round(dpr * 2));
      const maxShift = intensity * 30 * dpr;

      for (let sy = 0; sy < canvas.height; sy += slicePx) {
        const dx = Math.round((Math.random() - 0.5) * 2 * maxShift);
        ctx.drawImage(
          offscreen,
          0,
          sy,
          canvas.width,
          slicePx,
          dx,
          sy,
          canvas.width,
          slicePx
        );
      }

      if (!reduced && intensity > 0.1) {
        const bandY = Math.floor(Math.random() * h) * dpr;
        ctx.fillStyle = 'rgba(0, 122, 255, 0.25)';
        ctx.fillRect(0, bandY, w * dpr, 2 * dpr);
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [baseIntensity, fontSize, hoverIntensity, text]);

  return (
    <div
      className={`inline-flex max-w-full items-center justify-center overflow-hidden rounded-xl px-2 py-1 ${className}`}
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
      }}
      role="img"
      aria-label={labelText}
    >
      <canvas ref={canvasRef} className="block max-w-full h-auto" aria-hidden="true" />
    </div>
  );
}
