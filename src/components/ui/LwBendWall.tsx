// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwBendWall() {
  const [curve, setCurve] = useState(22);
  return (
    <div className="flex w-full max-w-[360px] flex-col items-center gap-3">
      <div className="grid w-full grid-cols-3 gap-2" style={{ perspective: '600px' }}>
        {Array.from({ length: 6 }, (_, i) => {
          const col = (i % 3) - 1;
          return (
            <div key={i} className="h-14 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] transition-transform duration-200"
              style={{ transform: `rotateY(${-col * curve}deg) translateZ(${Math.abs(col) * (curve / 3)}px)` }} />
          );
        })}
      </div>
      <input type="range" min={0} max={38} value={curve} aria-label="Wall curve" onChange={(e) => setCurve(Number(e.target.value))} className="w-full accent-[#007aff]" />
    </div>
  );
}
export default LwBendWall;
