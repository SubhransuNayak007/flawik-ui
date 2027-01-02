// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useEffect, useRef, useState } from 'react';

export function LwShaderCard() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<'contour' | 'silk'>('contour');

  useEffect(() => {
    const c = ref.current;
    if (!c) return undefined;
    const ctx = c.getContext('2d');
    if (!ctx) return undefined;
    let raf = 0;
    let t = 0;
    const draw = () => {
      const w = 360;
      const h = 210;
      c.width = w;
      c.height = h;
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, w, h);
      if (mode === 'contour') {
        for (let i = 0; i < 12; i++) {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 6) {
            const y = 26 + i * 16 + Math.sin(x * 0.02 + t + i * 0.45) * 14 + Math.cos(x * 0.008 - t * 0.5) * 8;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = i === 5 || i === 6 ? 'rgba(77,163,255,0.68)' : 'rgba(220,220,220,0.22)';
          ctx.lineWidth = i === 5 ? 1.8 : 1;
          ctx.stroke();
        }
      } else {
        for (let i = 0; i < 6; i++) {
          const g = ctx.createLinearGradient(0, i * 32, w, h);
          g.addColorStop(0, 'rgba(20,20,20,0)');
          g.addColorStop(0.5, i % 2 === 0 ? 'rgba(0,122,255,0.24)' : 'rgba(220,220,220,0.16)');
          g.addColorStop(1, 'rgba(20,20,20,0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(0, h);
          for (let x = 0; x <= w; x += 8) {
            ctx.lineTo(x, h * 0.25 + i * 24 + Math.sin(x * 0.015 + t + i) * 26);
          }
          ctx.lineTo(w, h);
          ctx.closePath();
          ctx.fill();
        }
      }
      t += 0.02;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  return (
    <div className="relative h-[210px] w-full max-w-[360px] overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-950 text-white shadow-xl">
      <canvas ref={ref} className="block h-full w-full" />
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5">
        <div className="pointer-events-auto flex items-center justify-between">
          <span className="font-mono text-[11px] text-neutral-300">Shader Card</span>
          <div className="flex gap-1 rounded-full border border-neutral-700 bg-neutral-900/80 p-0.5">
            {(['contour', 'silk'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${mode === m ? 'bg-[var(--component-accent-fill)] text-white' : 'text-neutral-400'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[17px] font-semibold">Live Surface</p>
          <p className="mt-0.5 text-[12px] text-neutral-400">Switch between topographic contour and folded silk.</p>
        </div>
      </div>
    </div>
  );
}

export default LwShaderCard;
