// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useEffect, useRef } from 'react';
export function LwAnimatedParticles() {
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
      const mode = "particles";
      if (mode === 'bars') {
        const n = 22;
        for (let i = 0; i < n; i++) {
          const v = 0.25 + 0.65 * Math.pow(Math.sin(t + i * 0.35) * 0.5 + 0.5, 1.5);
          ctx.fillStyle = i === Math.floor(mx * n) ? 'rgba(0,122,255,0.72)' : 'rgba(180,180,180,0.28)';
          const bw = w / n - 3;
          ctx.fillRect(i * (w / n) + 1.5, h * (1 - v), bw, h * v);
        }
      } else if (mode === 'rays') {
        const cx = w * mx, cy = -20;
        for (let i = 0; i < 9; i++) {
          const a = -0.9 + i * 0.22 + Math.sin(t * 0.6 + i) * 0.08;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(a) * h * 1.4, cy + Math.cos(a) * h * 1.4);
          ctx.strokeStyle = i % 3 === 0 ? 'rgba(77,163,255,0.28)' : 'rgba(220,220,220,0.12)';
          ctx.lineWidth = 18; ctx.stroke();
        }
      } else if (mode === 'grain' || mode === 'cursor') {
        const step = 12;
        for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
          const dx = x / w - mx, dy = y / h - my;
          const wave = Math.sin(x * 0.04 + t) * Math.cos(y * 0.04 - t * 0.8) * 0.5 + 0.5;
          const d = Math.hypot(dx, dy);
          if (wave > 0.58 || d < 0.16) {
            ctx.fillStyle = d < 0.18 ? '#007aff' : `rgba(200,200,200,${0.15 + wave * 0.35})`;
            ctx.fillRect(x, y, 5, 5);
          }
        }
      } else if (mode === 'particles') {
        for (let i = 0; i < 48; i++) {
          const px = ((i * 73 + t * 22) % w);
          const py = ((i * 41 + Math.sin(t + i) * 28 + h) % h);
          ctx.fillStyle = i % 4 === 0 ? '#4da3ff' : 'rgba(220,220,220,0.6)';
          ctx.beginPath(); ctx.arc(px, py, i % 5 === 0 ? 2.6 : 1.4, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        for (let i = 0; i < 5; i++) {
          const bx = w * (0.2 + 0.15 * i) + Math.sin(t * 0.7 + i * 1.4) * 44;
          const by = h * 0.5 + Math.cos(t * 0.6 + i * 1.9) * 38;
          const g = ctx.createRadialGradient(bx, by, 4, bx, by, 96);
          g.addColorStop(0, i === 2 ? 'rgba(0,122,255,0.45)' : 'rgba(210,210,210,0.22)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bx, by, 96, 0, Math.PI * 2); ctx.fill();
        }
      }
      t += 0.025; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); c.removeEventListener('pointermove', move); };
  }, []);
  return (
    <div className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950">
      <canvas ref={ref} className="block h-full w-full" />
      <span className="pointer-events-none absolute bottom-3 left-3 font-mono text-[11px] text-neutral-400">Animated Particles</span>
    </div>
  );
}
export default LwAnimatedParticles;