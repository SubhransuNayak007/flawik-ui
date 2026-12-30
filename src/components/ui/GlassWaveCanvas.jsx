import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassWaveCanvas — interactive optical wave model rendered on HTML5 Canvas
 * displaying layered refraction ribbons inspired by `glass-wave-renderer.ts`.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassWaveCanvas({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const [amplitude, setAmplitude] = useState(26);
  const [playing, setPlaying] = useState(!reduceMotion);
  const cfgRef = useRef({ amplitude, playing });

  useEffect(() => {
    cfgRef.current = { amplitude, playing };
  }, [amplitude, playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const W = 420;
    const H = 180;
    canvas.width = W;
    canvas.height = H;

    let raf = 0;
    let t = 0.6;
    const layers = [
      { color: 'rgba(0, 113, 235, 0.28)', freq: 0.018, speed: 0.9, yOff: 96 },
      { color: 'rgba(77, 163, 255, 0.45)', freq: 0.024, speed: -1.1, yOff: 108 },
      { color: 'rgba(229, 229, 229, 0.35)', freq: 0.015, speed: 0.65, yOff: 120 },
    ];

    const draw = () => {
      ctx.fillStyle = '#0A0A0A';
      ctx.fillRect(0, 0, W, H);
      const { amplitude: amp } = cfgRef.current;

      for (const l of layers) {
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (let x = 0; x <= W; x += 6) {
          const y = l.yOff + Math.sin(x * l.freq + t * l.speed) * amp + Math.cos(x * 0.01 - t * 0.6) * (amp * 0.3);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = l.color;
        ctx.fill();

        ctx.beginPath();
        for (let x = 0; x <= W; x += 6) {
          const y = l.yOff + Math.sin(x * l.freq + t * l.speed) * amp + Math.cos(x * 0.01 - t * 0.6) * (amp * 0.3);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    };

    draw();
    if (reduceMotion) return undefined;
    const loop = () => {
      if (cfgRef.current.playing) t += 0.032;
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Glass Wave Model</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Layered refraction ribbons over obsidian ink</p>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause wave' : 'Play wave'}
          className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>

      <canvas
        ref={canvasRef}
        aria-label="Layered liquid glass wave canvas"
        className="block h-[176px] w-full rounded-2xl border border-[var(--border)] bg-[#0A0A0A]"
      />

      <label htmlFor="glass-wave-amp" className="mt-3 flex items-center gap-3">
        <span className="text-[12px] text-[var(--text-secondary)]">Amplitude</span>
        <input
          id="glass-wave-amp"
          type="range"
          min={8}
          max={44}
          step={1}
          value={amplitude}
          onChange={(e) => setAmplitude(Number(e.target.value))}
          className={`h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent,#007aff)] ${FOCUS}`}
        />
        <span className="w-9 text-right font-mono text-[11px] tabular-nums text-[var(--text-primary)]">{amplitude}</span>
      </label>
    </div>
  );
}
