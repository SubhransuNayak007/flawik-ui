// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwParallaxScroll() {
  const [p, setP] = useState(0);
  return (
    <div className="w-full max-w-[340px] space-y-2.5">
      <div className="grid grid-cols-3 gap-2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-3 h-[130px]">
        <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)]" style={{ transform: `translateY(${p * -18}px)` }} />
        <div className="rounded-lg bg-[var(--component-accent-fill)]/25 border border-[var(--component-accent)]/40" style={{ transform: `translateY(${p * 18}px)` }} />
        <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)]" style={{ transform: `translateY(${p * -10}px)` }} />
      </div>
      <input type="range" min={-1} max={1} step={0.05} value={p} aria-label="Parallax depth" onChange={(e) => setP(Number(e.target.value))} className="w-full accent-[#007aff]" />
    </div>
  );
}
export default LwParallaxScroll;
