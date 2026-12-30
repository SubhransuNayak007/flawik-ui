import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Trash2 } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const PARTICLE_COUNT = 190;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutFlowField — real-time HTML5 Canvas vector flow field with persistent
 * neutral and blue ink trails, pointer swirl attraction, and turbulence control.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutFlowField({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const [turb, setTurb] = useState(1.2);
  const [running, setRunning] = useState(!reduceMotion);
  const [clearTick, setClearTick] = useState(0);

  const stateRef = useRef({ turb, running, px: -1, py: -1 });
  useEffect(() => {
    stateRef.current.turb = turb;
    stateRef.current.running = running;
  }, [turb, running]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const W = 420;
    const H = 210;
    canvas.width = W;
    canvas.height = H;

    ctx.fillStyle = '#0A0A0A';
    ctx.fillRect(0, 0, W, H);

    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      x: (i * 73) % W,
      y: (i * 41) % H,
      blue: i % 3 === 0,
      speed: 0.9 + (i % 5) * 0.22,
    }));

    let raf = 0;
    let t = 0;

    const step = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.08)';
      ctx.fillRect(0, 0, W, H);
      const { turb: tb, px, py } = stateRef.current;
      t += 0.008 * tb;

      for (const p of particles) {
        const ox = p.x;
        const oy = p.y;
        let angle =
          Math.sin(p.x * 0.011 * tb + t) * 2.1 +
          Math.cos(p.y * 0.014 * tb - t * 0.7) * 1.9;

        if (px >= 0 && py >= 0) {
          const dx = px - p.x;
          const dy = py - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            const target = Math.atan2(dy, dx) + Math.PI * 0.35;
            const blend = 1 - dist / 110;
            angle = angle * (1 - blend) + target * blend;
          }
        }

        p.x += Math.cos(angle) * p.speed * 1.6;
        p.y += Math.sin(angle) * p.speed * 1.6;

        if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) {
          p.x = Math.random() * W;
          p.y = Math.random() * H;
          continue;
        }

        ctx.strokeStyle = p.blue ? 'rgba(77, 163, 255, 0.85)' : 'rgba(229, 229, 229, 0.45)';
        ctx.lineWidth = p.blue ? 1.35 : 0.9;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
    };

    const tick = () => {
      if (stateRef.current.running && !reduceMotion) {
        step();
      }
      if (!reduceMotion) {
        raf = requestAnimationFrame(tick);
      }
    };

    for (let k = 0; k < 22; k++) step();
    if (!reduceMotion) {
      raf = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(raf);
  }, [clearTick, reduceMotion]);

  const handleMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    stateRef.current.px = ((e.clientX - rect.left) / rect.width) * 420;
    stateRef.current.py = ((e.clientY - rect.top) / rect.height) * 210;
  };

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Flow Field Canvas</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Move pointer across canvas to bend ink currents</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? 'Pause flow field' : 'Play flow field'}
            className={`flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
          >
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setClearTick((c) => c + 1)}
            aria-label="Clear ink trails"
            className={`flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onPointerMove={handleMove}
        onPointerLeave={() => { stateRef.current.px = -1; stateRef.current.py = -1; }}
        aria-label="Interactive monochrome and blue flow field canvas"
        className="block h-[200px] w-full cursor-crosshair rounded-2xl border border-[var(--border)] bg-[#0A0A0A]"
      />

      <label htmlFor="flow-turb" className="mt-3 flex items-center gap-3">
        <span className="text-[12px] text-[var(--text-secondary)]">Turbulence</span>
        <input
          id="flow-turb"
          type="range"
          min={0.4}
          max={2.6}
          step={0.1}
          value={turb}
          onChange={(e) => setTurb(Number(e.target.value))}
          className={`h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
        />
        <span className="w-9 text-right font-mono text-[11px] tabular-nums text-[var(--text-primary)]">
          {turb.toFixed(1)}
        </span>
      </label>
    </div>
  );
}
