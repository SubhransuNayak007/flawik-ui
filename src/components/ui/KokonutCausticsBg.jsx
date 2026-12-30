import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutCausticsBg — real-time Canvas 2D shimmering caustic light ribbons in
 * pure obsidian ink and Flawik blue with live intensity slider.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutCausticsBg({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const [intensity, setIntensity] = useState(1.25);
  const intRef = useRef(intensity);
  useEffect(() => { intRef.current = intensity; }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const W = 180;
    const H = 96;
    canvas.width = W;
    canvas.height = H;
    const img = ctx.createImageData(W, H);
    const data = img.data;

    let raf = 0;
    let t = 0.8;
    const render = () => {
      const k = intRef.current;
      for (let y = 0; y < H; y++) {
        const ny = y * 0.08;
        for (let x = 0; x < W; x++) {
          const nx = x * 0.065;
          const v1 = Math.sin(nx * 1.4 + t + Math.sin(ny * 1.2 - t * 0.6));
          const v2 = Math.cos(ny * 1.6 - t * 0.8 + Math.cos(nx * 1.1 + t * 0.5));
          const ridge = 1 - Math.abs((v1 + v2) * 0.5);
          const glow = Math.pow(Math.max(0, ridge), 3.4) * k;
          const blue = Math.min(1, glow * 0.88);
          const base = Math.min(255, Math.round(10 + glow * 80));
          const idx = (y * W + x) * 4;
          data[idx] = Math.round(base * (1 - blue * 0.72));
          data[idx + 1] = Math.min(255, Math.round(base + glow * 135));
          data[idx + 2] = Math.min(255, Math.round(base + glow * 245));
          data[idx + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    render();
    if (reduceMotion) return undefined;
    const tick = () => {
      t += 0.032;
      render();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0A0A0A]">
        <canvas ref={canvasRef} aria-label="Shimmering caustic light canvas" className="block h-[180px] w-full" />
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-[#0A0A0A]/70 px-3 py-1.5 backdrop-blur-md">
          <span className="text-[12px] font-semibold text-white">Caustics field</span>
          <span className="font-mono text-[11px] tabular-nums text-[#4DA3FF]">{intensity.toFixed(2)}x</span>
        </div>
      </div>

      <label htmlFor="caustics-int" className="mt-3 flex items-center gap-3">
        <span className="text-[12px] text-[var(--text-secondary)]">Intensity</span>
        <input
          id="caustics-int"
          type="range"
          min={0.5}
          max={2.2}
          step={0.05}
          value={intensity}
          onChange={(e) => setIntensity(Number(e.target.value))}
          className={`h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
        />
      </label>
    </div>
  );
}
