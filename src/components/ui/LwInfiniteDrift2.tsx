// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useEffect, useRef } from 'react';
export function InfiniteDrift2() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    let raf = 0, t = 0;
    const draw = () => {
      const r = c.getBoundingClientRect(); const dpr = Math.min(devicePixelRatio || 1, 2);
      if (c.width !== Math.floor(r.width * dpr)) { c.width = Math.max(1, Math.floor(r.width * dpr)); c.height = Math.max(1, Math.floor(r.height * dpr)); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = r.width, h = r.height;
      ctx.clearRect(0, 0, w, h);
      const cols = 6, rows = 4, cw = w / cols, ch = h / rows;
      for (let y = -1; y <= rows; y++) {
        for (let x = -1; x <= cols; x++) {
          const px = x * cw + ((t * 18) % cw);
          const py = y * ch + ((t * 10) % ch);
          const dx = (px + cw / 2 - w / 2) / (w / 2);
          const dy = (py + ch / 2 - h / 2) / (h / 2);
          const dist = Math.hypot(dx, dy);
          const scale = Math.max(0.55, 1.08 - dist * 0.35);
          ctx.strokeStyle = dist < 0.45 ? 'rgba(0,122,255,0.65)' : 'rgba(130,130,130,0.32)';
          ctx.lineWidth = 1;
          ctx.strokeRect(px + (cw * (1 - scale)) / 2 + 4, py + (ch * (1 - scale)) / 2 + 4, cw * scale - 8, ch * scale - 8);
        }
      }
      t += 0.03; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <div className="h-[220px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950"><canvas ref={ref} className="block h-full w-full" /></div>;
}
export default InfiniteDrift2;