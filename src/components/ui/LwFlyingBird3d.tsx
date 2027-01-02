// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useEffect, useRef } from 'react';
export function LwFlyingBird3d() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    let raf = 0, t = 0;
    const draw = () => {
      const w = 340, h = 180; c.width = w; c.height = h;
      ctx.fillStyle = '#0a0a0a'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 9; i++) {
        const x = ((i * 44 + t * 52) % (w + 40)) - 20;
        const y = 60 + Math.sin(t * 1.4 + i) * 28 + (i % 3) * 16;
        const flap = Math.sin(t * 6 + i * 1.3) * 8;
        ctx.strokeStyle = i % 3 === 0 ? '#4da3ff' : '#d4d4d4';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x - 10, y + flap); ctx.quadraticCurveTo(x - 4, y - 4, x, y); ctx.quadraticCurveTo(x + 4, y - 4, x + 10, y + flap); ctx.stroke();
      }
      t += 0.03; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950"><canvas ref={ref} className="block h-[180px] w-full max-w-[340px]" /></div>;
}
export default LwFlyingBird3d;
