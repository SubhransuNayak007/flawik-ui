import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * CultCanvasFractalGrid — reactive dot-matrix grid on HTML5 Canvas glowing
 * blue around the pointer with wave ripple oscillation.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultCanvasFractalGrid({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const ptrRef = useRef({ x: 210, y: 100 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const W = 420;
    const H = 200;
    canvas.width = W;
    canvas.height = H;

    let raf = 0;
    let t = 0;
    const draw = () => {
      ctx.fillStyle = '#0A0A0A';
      ctx.fillRect(0, 0, W, H);
      const { x: px, y: py } = ptrRef.current;
      const step = 20;
      for (let y = 14; y < H; y += step) {
        for (let x = 14; x < W; x += step) {
          const d = Math.hypot(x - px, y - py);
          const prox = Math.max(0, 1 - d / 115);
          const wave = 0.5 + 0.5 * Math.sin(d * 0.06 - t);
          const r = 1.6 + prox * 3.8 + wave * 0.6;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = prox > 0.25 ? `rgba(77, 163, 255, ${0.35 + prox * 0.65})` : `rgba(163, 163, 163, ${0.18 + wave * 0.22})`;
          ctx.fill();
        }
      }
    };

    draw();
    if (reduceMotion) return undefined;
    const loop = () => {
      t += 0.06;
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  const onMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    ptrRef.current.x = ((e.clientX - rect.left) / rect.width) * 420;
    ptrRef.current.y = ((e.clientY - rect.top) / rect.height) * 200;
  };

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="pb-2.5">
        <p className="text-[14px] font-semibold text-[var(--text-primary)]">Canvas Fractal Grid</p>
        <p className="text-[11px] text-[var(--text-secondary)]">Sweep pointer to expand harmonic dot field</p>
      </div>
      <canvas
        ref={canvasRef}
        onPointerMove={onMove}
        aria-label="Interactive dot fractal grid canvas"
        className="block h-[200px] w-full cursor-crosshair rounded-2xl border border-[var(--border)] bg-[#0A0A0A]"
      />
    </div>
  );
}
