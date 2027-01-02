// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwHeroParallax() {
  const [shift, setShift] = useState(0);
  return (
    <div className="w-full max-w-[380px] space-y-2.5 overflow-hidden">
      <div className="flex gap-2" style={{ transform: `translateX(${shift * -18}px)` }}>
        {['UI', 'Icons', 'Styles', 'Glass'].map((t) => <div key={t} className="w-24 shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-[12px] font-semibold text-[var(--text-primary)]">{t}</div>)}
      </div>
      <div className="flex gap-2" style={{ transform: `translateX(${shift * 18 - 20}px)` }}>
        {['Motion', 'Shaders', 'Tokens', 'CLI'].map((t) => <div key={t} className="w-24 shrink-0 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-[12px] font-semibold text-[var(--text-primary)]">{t}</div>)}
      </div>
      <input type="range" min={-1} max={1} step={0.05} value={shift} aria-label="Parallax shift" onChange={(e) => setShift(Number(e.target.value))} className="w-full accent-[#007aff]" />
    </div>
  );
}
export default LwHeroParallax;
