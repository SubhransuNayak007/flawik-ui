import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const COUNT = 48;
const W = 420;
const H = 200;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataBoidsEcosystem — real Craig Reynolds flocking simulation on HTML5
 * Canvas with separation, alignment, cohesion, and interactive Attract/Avoid pointer mode.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataBoidsEcosystem({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const [pointerMode, setPointerMode] = useState('attract');
  const [speed, setSpeed] = useState(2.2);

  const cfgRef = useRef({ pointerMode, speed, px: -1, py: -1 });
  useEffect(() => {
    cfgRef.current.pointerMode = pointerMode;
    cfgRef.current.speed = speed;
  }, [pointerMode, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    canvas.width = W;
    canvas.height = H;

    const boids = Array.from({ length: COUNT }, (_, i) => {
      const a = (i / COUNT) * Math.PI * 2;
      return {
        x: (i * 53) % W,
        y: (i * 37) % H,
        vx: Math.cos(a) * 1.6,
        vy: Math.sin(a) * 1.6,
        accent: i % 4 === 0,
      };
    });

    const draw = () => {
      ctx.fillStyle = '#0A0A0A';
      ctx.fillRect(0, 0, W, H);
      for (const b of boids) {
        const ang = Math.atan2(b.vy, b.vx);
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(6.5, 0);
        ctx.lineTo(-4.5, 3.2);
        ctx.lineTo(-2.5, 0);
        ctx.lineTo(-4.5, -3.2);
        ctx.closePath();
        ctx.fillStyle = b.accent ? '#4DA3FF' : '#E5E5E5';
        ctx.fill();
        ctx.restore();
      }
    };

    const step = () => {
      const { pointerMode: mode, speed: maxSpd, px, py } = cfgRef.current;
      for (let i = 0; i < boids.length; i++) {
        const b = boids[i];
        let sepX = 0, sepY = 0, aliX = 0, aliY = 0, cohX = 0, cohY = 0, n = 0;
        for (let j = 0; j < boids.length; j++) {
          if (i === j) continue;
          const o = boids[j];
          const dx = o.x - b.x;
          const dy = o.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 46 && d > 0.1) {
            aliX += o.vx; aliY += o.vy;
            cohX += o.x; cohY += o.y;
            n++;
            if (d < 20) {
              sepX -= dx / d;
              sepY -= dy / d;
            }
          }
        }
        if (n > 0) {
          b.vx += ((aliX / n - b.vx) * 0.04) + (((cohX / n) - b.x) * 0.0028) + sepX * 0.09;
          b.vy += ((aliY / n - b.vy) * 0.04) + (((cohY / n) - b.y) * 0.0028) + sepY * 0.09;
        }
        if (px >= 0 && py >= 0) {
          const dx = px - b.x;
          const dy = py - b.y;
          const d = Math.hypot(dx, dy);
          if (d < 95 && d > 1) {
            const sign = mode === 'attract' ? 1 : -1.8;
            b.vx += (dx / d) * 0.14 * sign;
            b.vy += (dy / d) * 0.14 * sign;
          }
        }
        const spd = Math.hypot(b.vx, b.vy) || 0.001;
        b.vx = (b.vx / spd) * Math.min(maxSpd, Math.max(0.8, spd));
        b.vy = (b.vy / spd) * Math.min(maxSpd, Math.max(0.8, spd));
        b.x = (b.x + b.vx + W) % W;
        b.y = (b.y + b.vy + H) % H;
      }
      draw();
    };

    draw();
    if (reduceMotion) return undefined;
    let raf = 0;
    const loop = () => {
      step();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  const onMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    cfgRef.current.px = ((e.clientX - rect.left) / rect.width) * W;
    cfgRef.current.py = ((e.clientY - rect.top) / rect.height) * H;
  };

  return (
    <div className={`w-full max-w-[460px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Boids Flock Ecosystem</p>
          <p className="text-[11px] text-[var(--text-secondary)]">48 agents steered by separation, alignment, cohesion</p>
        </div>
        <div className="flex rounded-xl bg-[var(--sunken)] p-0.5">
          {['attract', 'repel'].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={pointerMode === m}
              onClick={() => setPointerMode(m)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize transition-colors ${
                pointerMode === m ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onPointerMove={onMove}
        onPointerLeave={() => { cfgRef.current.px = -1; cfgRef.current.py = -1; }}
        aria-label="Interactive boids flocking simulation"
        className="block h-[200px] w-full cursor-crosshair rounded-2xl border border-[var(--border)] bg-[#0A0A0A]"
      />

      <label htmlFor="boids-speed" className="mt-3 flex items-center gap-3">
        <span className="text-[12px] text-[var(--text-secondary)]">Cruise speed</span>
        <input
          id="boids-speed"
          type="range"
          min={1.0}
          max={4.0}
          step={0.1}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className={`h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent)] ${FOCUS}`}
        />
        <span className="w-10 text-right font-mono text-[11px] tabular-nums text-[var(--text-primary)]">
          {speed.toFixed(1)}
        </span>
      </label>
    </div>
  );
}
