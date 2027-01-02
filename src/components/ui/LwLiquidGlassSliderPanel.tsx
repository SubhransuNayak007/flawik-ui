// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
export function LwLiquidGlassSliderPanel() {
  const [val, setVal] = useState(64);
  return (
    <div className="w-full max-w-[280px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/65 p-4 backdrop-blur-xl">
      <div className="mb-2 flex justify-between text-[12px]"><span className="font-semibold text-[var(--text-primary)]">Slider Panel</span><span className="font-mono text-[var(--component-accent)]">{val}%</span></div>
      <input type="range" min={0} max={100} value={val} onChange={e => setVal(Number(e.target.value))} aria-label="Slider Panel" className="w-full accent-[#007aff]" />
    </div>
  );
}
export default LwLiquidGlassSliderPanel;