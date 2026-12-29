import React, { useEffect, useRef } from 'react';

/**
 * FlickeringGrid — canvas grid of crisp monochrome squares softly flickering
 * with occasional blue accent glints. Adapted from magicuidesign/magicui (MIT).
 */
export default function FlickeringGrid({ squareSize = 6, gap = 6, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cols = 0;
    let rows = 0;
    let cells = [];

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect?.width || 400));
      const h = Math.max(1, Math.round(rect?.height || 260));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / (squareSize + gap));
      rows = Math.ceil(h / (squareSize + gap));
      cells = Array.from({ length: cols * rows }, () => ({
        alpha: Math.random() * 0.35 + 0.04,
        accent: Math.random() < 0.05,
      }));
    };

    const draw = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const step = squareSize + gap;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = cells[r * cols + c];
          if (!reduceMotion && Math.random() < 0.04) {
            cell.alpha = Math.random() * 0.42 + 0.04;
          }
          ctx.fillStyle = cell.accent
            ? `rgba(${isLight ? '0,122,255' : '77,163,255'},${cell.alpha * 1.4})`
            : `rgba(${isLight ? '23,23,23' : '250,250,250'},${cell.alpha})`;
          ctx.fillRect(c * step, r * step, squareSize, squareSize);
        }
      }
    };

    resize();
    draw();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const id = reduceMotion ? 0 : window.setInterval(draw, 95);
    return () => {
      ro.disconnect();
      if (id) window.clearInterval(id);
    };
  }, [squareSize, gap]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none block h-full w-full ${className}`} />;
}
