// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwContainerScroll() {
  const [p, setP] = useState(0.5);
  return (
    <div className="flex w-full max-w-[360px] flex-col items-center gap-3" style={{ perspective: '800px' }}>
      <div className="flex h-[150px] w-full flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-950 p-4 text-white shadow-xl transition-transform duration-150"
        style={{ transform: `rotateX(${(1 - p) * 26}deg) scale(${0.88 + p * 0.12})` }}>
        <span className="font-mono text-[10px] text-neutral-400">Preview Frame</span>
        <div className="h-16 rounded-xl border border-neutral-800 bg-neutral-900/80 p-3 text-[12px] text-neutral-300">Scroll tilt: {Math.round((1 - p) * 26)}°</div>
      </div>
      <input type="range" min={0} max={1} step={0.02} value={p} aria-label="Scroll progress" onChange={(e) => setP(Number(e.target.value))} className="w-full accent-[#007aff]" />
    </div>
  );
}
export default LwContainerScroll;
