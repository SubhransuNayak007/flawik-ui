import React, { useEffect, useRef } from 'react';

/**
 * MagicFloating3dParticles — Canvas 2D perspective 3D particle cloud
 * drifting smoothly and tilting toward pointer position.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicFloating3dParticles({ className = '' }) {
  const canvasRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const pts = Array.from({ length: 90 }, (_, i) => ({
      x: (Math.random() - 0.5) * 280,
      y: (Math.random() - 0.5) * 180,
      z: Math.random() * 260 + 40,
      r: 1.5 + (i % 4) * 0.7,
      blue: i % 5 === 0,
    }));

    let raf = 0;
    let t = 0;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const dark = document.documentElement.getAttribute('data-theme') === 'dark' || document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2 + pointer.current.x * 26;
      const cy = h / 2 + pointer.current.y * 18;

      for (const p of pts) {
        if (!reduce) {
          p.z -= 0.45;
          if (p.z < 20) p.z = 300;
        }
        const scale = 220 / p.z;
        const px = cx + (p.x + Math.sin(t + p.y * 0.02) * 8) * scale;
        const py = cy + (p.y + Math.cos(t + p.x * 0.02) * 6) * scale;
        const alpha = Math.max(0.12, Math.min(0.9, 1 - p.z / 320));
        ctx.beginPath();
        ctx.arc(px, py, p.r * scale, 0, Math.PI * 2);
        // Canvas cannot read CSS vars directly; values match AGENTS.md neutral ramp + blue accent.
        ctx.fillStyle = p.blue
          ? dark ? `rgba(77,163,255,${alpha})` : `rgba(0,122,255,${alpha})`
          : dark ? `rgba(255,255,255,${alpha * 0.75})` : `rgba(10,10,10,${alpha * 0.65})`;
        ctx.fill();
      }
      t += 0.015;
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        pointer.current = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
      }}
      onPointerLeave={() => { pointer.current = { x: 0, y: 0 }; }}
      className={`relative h-56 w-full max-w-[380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      <canvas ref={canvasRef} width={380} height={224} className="h-full w-full" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] backdrop-blur-md">
          Move pointer for parallax depth
        </span>
      </div>
    </div>
  );
}
