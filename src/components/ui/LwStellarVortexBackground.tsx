// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useEffect, useRef } from 'react';
export function LwStellarVortexBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    let raf = 0, t = 0, mx = 0.5, my = 0.5;
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mx = (e.clientX - r.left) / Math.max(1, r.width); my = (e.clientY - r.top) / Math.max(1, r.height); };
    c.addEventListener('pointermove', move);
    const draw = () => {
      const r = c.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.max(1, r.width), h = Math.max(1, r.height);
      if (c.width !== Math.floor(w * dpr)) { c.width = Math.floor(w * dpr); c.height = Math.floor(h * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, w, h);
      const mode = 'orbit';
      if (mode === 'orbit') {
        const cx = w * 0.5, cy = h * 0.5;
        for (let i = 0; i < 6; i++) {
          const rad = 18 + i * 16;
          ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(77,163,255,0.34)' : 'rgba(200,200,200,0.16)'; ctx.stroke();
          const px = cx + Math.cos(t * (1.4 - i * 0.14) + i) * rad;
          const py = cy + Math.sin(t * (1.4 - i * 0.14) + i) * rad;
          ctx.fillStyle = i === 2 ? '#007aff' : '#e5e5e5'; ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
        }
      } else if (mode === 'fall') {
        for (let i = 0; i < 54; i++) {
          const x = ((i * 53 + t * 18) % w);
          const y = ((i * 37 + t * (45 + (i % 4) * 14)) % h);
          ctx.strokeStyle = i % 4 === 0 ? '#4da3ff' : 'rgba(220,220,220,0.5)';
          ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8, y + 18); ctx.stroke();
        }
      } else if (mode === 'grid') {
        const s = 18;
        for (let y = 10; y < h; y += s) for (let x = 10; x < w; x += s) {
          const d = Math.hypot(x / w - mx, y / h - my);
          const a = d < 0.25 ? 0.85 : 0.14 + 0.12 * Math.sin(t + x * 0.05 + y * 0.05);
          ctx.fillStyle = d < 0.2 ? `rgba(0,122,255,${a})` : `rgba(200,200,200,${a})`;
          ctx.fillRect(x, y, 7, 7);
        }
      } else if (mode === 'cursor') {
        const cx = w * mx, cy = h * my;
        for (let i = 0; i < 14; i++) {
          const a = t * 2 + i * 0.45;
          const r2 = 6 + i * 4.5;
          ctx.fillStyle = i % 3 === 0 ? 'rgba(0,122,255,0.65)' : 'rgba(220,220,220,0.35)';
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (mode === 'wave') {
        for (let i = 0; i < 7; i++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 6) {
            const y = h * 0.5 + Math.sin(x * 0.014 + t + i * 0.55) * (24 + i * 5);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = i === 3 ? 'rgba(0,122,255,0.65)' : 'rgba(200,200,200,0.2)';
          ctx.lineWidth = i === 3 ? 2 : 1; ctx.stroke();
        }
      } else {
        for (let i = 0; i < 54; i++) {
          const x = w * ((i * 0.137 + Math.sin(t + i) * 0.06 + 1) % 1);
          const y = h * ((i * 0.293 + Math.cos(t * 0.8 + i) * 0.08 + 1) % 1);
          ctx.fillStyle = i % 5 === 0 ? '#007aff' : 'rgba(210,210,210,0.45)';
          ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      }
      t += 0.019; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); c.removeEventListener('pointermove', move); };
  }, []);
  return (
    <div className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950">
      <canvas ref={ref} className="block h-full w-full" />
      <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[11px] text-neutral-400">Stellar Vortex Background</span>
    </div>
  );
}
export default LwStellarVortexBackground;