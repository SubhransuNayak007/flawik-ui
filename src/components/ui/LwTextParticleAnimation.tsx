// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useEffect, useRef } from 'react';
export function TextParticleAnimation({ text = 'FLAWIK' }: { text?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    const w = 380, h = 140; c.width = w; c.height = h;
    ctx.fillStyle = '#ffffff'; ctx.font = '600 54px -apple-system, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2);
    const data = ctx.getImageData(0, 0, w, h).data;
    const pts: Array<{ ox: number; oy: number; x: number; y: number; vx: number; vy: number }> = [];
    for (let y = 0; y < h; y += 5) for (let x = 0; x < w; x += 5) {
      if (data[(y * w + x) * 4 + 3] > 120) pts.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
    }
    let mx = -999, my = -999, raf = 0;
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mx = ((e.clientX - r.left) / r.width) * w; my = ((e.clientY - r.top) / r.height) * h; };
    const leave = () => { mx = -999; my = -999; };
    c.addEventListener('pointermove', move); c.addEventListener('pointerleave', leave);
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < 46 && d > 0) { const f = (46 - d) * 0.12; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
        p.vx += (p.ox - p.x) * 0.08; p.vy += (p.oy - p.y) * 0.08;
        p.vx *= 0.84; p.vy *= 0.84; p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = d < 46 ? '#007aff' : '#d4d4d4';
        ctx.fillRect(p.x, p.y, 2.2, 2.2);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); c.removeEventListener('pointermove', move); c.removeEventListener('pointerleave', leave); };
  }, [text]);
  return <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950 p-2"><canvas ref={ref} className="block h-[140px] w-full max-w-[380px]" /></div>;
}
export default TextParticleAnimation;