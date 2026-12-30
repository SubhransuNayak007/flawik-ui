import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const COUNT = 210;
const MODES = ['sphere', 'torus', 'helix'];

function buildTargets(mode) {
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < COUNT; i++) {
    const t = i / COUNT;
    if (mode === 'sphere') {
      const y = 1 - t * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      pts.push([Math.cos(theta) * radius, y, Math.sin(theta) * radius]);
    } else if (mode === 'torus') {
      const u = t * Math.PI * 2 * 10;
      const v = (i % 21) / 21 * Math.PI * 2;
      const R = 0.72;
      const r = 0.34;
      pts.push([(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v) * 1.4, (R + r * Math.cos(v)) * Math.sin(u)]);
    } else {
      const angle = t * Math.PI * 8;
      const strand = i % 2 === 0 ? 1 : -1;
      const y = (t - 0.5) * 1.9;
      pts.push([Math.cos(angle) * 0.58 * strand, y, Math.sin(angle) * 0.58 * strand]);
    }
  }
  return pts;
}

/**
 * InteractiveOrbCanvas — interactive 3D-projected particle system morphing smoothly
 * between Sphere, Torus, and Helix with drag-to-orbit inertia and pointer repulsion.
 */
export default function InteractiveOrbCanvas({ className = '' }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState('sphere');
  const [repel, setRepel] = useState(true);

  const stateRef = useRef({
    rotX: 0.28,
    rotY: 0,
    velX: 0,
    velY: 0.0045,
    dragging: false,
    lastX: 0,
    lastY: 0,
    px: -999,
    py: -999,
    repel: true,
    cur: buildTargets('sphere').map((p) => [...p]),
    target: buildTargets('sphere'),
  });

  useEffect(() => {
    stateRef.current.target = buildTargets(mode);
  }, [mode]);

  useEffect(() => {
    stateRef.current.repel = repel;
  }, [repel]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      const st = stateRef.current;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.36;

      if (!st.dragging && !reduceMotion) {
        st.rotY += st.velY;
        st.rotX += st.velX;
        st.velX *= 0.94;
        st.velY = st.velY * 0.96 + 0.004 * 0.04;
      }

      const cosY = Math.cos(st.rotY);
      const sinY = Math.sin(st.rotY);
      const cosX = Math.cos(st.rotX);
      const sinX = Math.sin(st.rotX);

      ctx.clearRect(0, 0, w, h);

      const projected = [];
      for (let i = 0; i < COUNT; i++) {
        const c = st.cur[i];
        const t = st.target[i];
        const lerp = reduceMotion ? 1 : 0.075;
        c[0] += (t[0] - c[0]) * lerp;
        c[1] += (t[1] - c[1]) * lerp;
        c[2] += (t[2] - c[2]) * lerp;

        const x1 = c[0] * cosY - c[2] * sinY;
        const z1 = c[0] * sinY + c[2] * cosY;
        const y2 = c[1] * cosX - z1 * sinX;
        const z2 = c[1] * sinX + z1 * cosX;

        const depth = 2.8 / (2.8 - z2);
        let sx = cx + x1 * scale * depth;
        let sy = cy + y2 * scale * depth;

        if (st.repel && !reduceMotion) {
          const dx = sx - st.px;
          const dy = sy - st.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 68 && dist > 0.1) {
            const force = ((68 - dist) / 68) * 18;
            sx += (dx / dist) * force;
            sy += (dy / dist) * force;
          }
        }

        projected.push({ sx, sy, z2, depth, accent: i % 5 === 0 });
      }

      projected.sort((a, b) => a.z2 - b.z2);

      // Subtle connecting filaments between near accent points
      ctx.lineWidth = 0.75;
      for (let i = 0; i < projected.length; i += 4) {
        const a = projected[i];
        const b = projected[(i + 7) % projected.length];
        if (!a || !b) continue;
        const dist = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (dist < 56) {
          ctx.strokeStyle = `rgba(77, 163, 255, ${(1 - dist / 56) * 0.24})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      for (const p of projected) {
        const alpha = Math.max(0.16, Math.min(1, 0.35 + (p.z2 + 1) * 0.36));
        const r = Math.max(1.2, 1.55 * p.depth);
        ctx.fillStyle = p.accent
          ? `rgba(77, 163, 255, ${alpha})`
          : `rgba(255, 255, 255, ${alpha * 0.88})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.accent ? r * 1.2 : r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) raf = window.requestAnimationFrame(draw);
    };

    raf = window.requestAnimationFrame(draw);
    return () => {
      ro.disconnect();
      window.cancelAnimationFrame(raf);
    };
  }, [reduceMotion]);

  const onDown = (e) => {
    const st = stateRef.current;
    st.dragging = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const st = stateRef.current;
    st.px = e.clientX - rect.left;
    st.py = e.clientY - rect.top;
    if (st.dragging) {
      const dx = e.clientX - st.lastX;
      const dy = e.clientY - st.lastY;
      st.velY = dx * 0.008;
      st.velX = dy * 0.008;
      st.rotY += st.velY;
      st.rotX = Math.max(-1.2, Math.min(1.2, st.rotX + st.velX));
      st.lastX = e.clientX;
      st.lastY = e.clientY;
    }
  };

  const onUp = () => {
    stateRef.current.dragging = false;
  };

  return (
    <div className={`w-full max-w-[440px] overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 shadow-2xl ${className}`}>
      <div className="relative h-[260px] w-full cursor-grab touch-none active:cursor-grabbing">
        <canvas
          ref={canvasRef}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={() => { stateRef.current.px = -999; stateRef.current.py = -999; }}
          className="h-full w-full"
          aria-label="Interactive 3D morphing particle canvas"
        />
        <span className="pointer-events-none absolute left-4 top-3.5 font-mono text-[11px] font-semibold text-neutral-400">
          {COUNT} nodes, {mode}
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-800 bg-neutral-950/90 px-4 py-3">
        <div className="flex gap-1">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`rounded-lg px-3 py-1 text-[12px] font-semibold capitalize transition-colors focus-visible:outline-2 focus-visible:outline-[#4DA3FF] ${
                mode === m ? 'bg-[#0071EB] text-white' : 'bg-neutral-900 text-neutral-300 hover:bg-neutral-800'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-pressed={repel}
          onClick={() => setRepel((v) => !v)}
          className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#4DA3FF] ${
            repel ? 'border-[#4DA3FF]/50 bg-[#4DA3FF]/15 text-[#4DA3FF]' : 'border-neutral-700 text-neutral-400'
          }`}
        >
          Repel {repel ? 'on' : 'off'}
        </button>
      </div>
    </div>
  );
}
