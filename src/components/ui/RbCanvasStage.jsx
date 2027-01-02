import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Shared Canvas2D stage with DPR scaling, IntersectionObserver offscreen pause,
 * reduced-motion support, and normalized pointer tracking.
 */
export default function RbCanvasStage({
  onDraw,
  onResize,
  className = '',
  style,
  ariaLabel = 'Interactive canvas stage',
  interactive = true,
  children,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({
    x: 0.5,
    y: 0.5,
    px: 0,
    py: 0,
    vx: 0,
    vy: 0,
    active: false,
    down: false,
  });
  const drawRef = useRef(onDraw);
  const resizeRef = useRef(onResize);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    drawRef.current = onDraw;
    resizeRef.current = onResize;
  }, [onDraw, onResize]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = true;
    let rafId = 0;
    let startTime = performance.now();
    let lastTime = startTime;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (resizeRef.current) {
        resizeRef.current({ width, height, dpr, ctx });
      }
    };

    updateSize();

    const ro = new ResizeObserver(() => updateSize());
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const renderFrame = (now) => {
      if (visible && drawRef.current) {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        const elapsed = (now - startTime) / 1000;
        drawRef.current(ctx, {
          width,
          height,
          dpr,
          time: reducedMotion ? 0 : elapsed,
          dt: reducedMotion ? 0 : dt,
          reducedMotion: Boolean(reducedMotion),
          pointer: pointerRef.current,
        });
      }
      lastTime = now;
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (reducedMotion) {
      renderFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, [reducedMotion]);

  const handlePointerMove = (e) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const nx = rect.width > 0 ? px / rect.width : 0.5;
    const ny = rect.height > 0 ? py / rect.height : 0.5;
    const prev = pointerRef.current;
    pointerRef.current = {
      ...prev,
      x: nx,
      y: ny,
      px,
      py,
      vx: px - prev.px,
      vy: py - prev.py,
      active: true,
    };
  };

  const handlePointerDown = (e) => {
    if (!interactive) return;
    handlePointerMove(e);
    pointerRef.current.down = true;
  };

  const handlePointerUp = () => {
    pointerRef.current.down = false;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    pointerRef.current.down = false;
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden ${className}`}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none block h-full w-full"
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
