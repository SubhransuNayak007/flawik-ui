// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwMagnifyingZoom() {
  const [pos, setPos] = useState({ x: 50, y: 50, show: false });
  return (
    <div onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100, show: true }); }}
      onPointerLeave={() => setPos((p) => ({ ...p, show: false }))}
      className="relative h-[180px] w-full max-w-[320px] cursor-crosshair overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-neutral-950 text-white">
      <div className="grid h-full grid-cols-6 gap-2 p-4 opacity-80">
        {Array.from({ length: 18 }, (_, i) => <span key={i} className={`rounded-md ${i % 5 === 0 ? 'bg-[var(--component-accent)]/60' : 'bg-neutral-800'}`} />)}
      </div>
      {pos.show && (
        <div className="pointer-events-none absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--component-accent)] bg-white/10 shadow-xl backdrop-blur-[1px]"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }} />
      )}
      <span className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[10px] text-neutral-400">Move pointer to zoom lens</span>
    </div>
  );
}
export default LwMagnifyingZoom;
