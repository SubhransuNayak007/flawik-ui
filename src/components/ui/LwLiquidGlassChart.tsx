// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
const BARS = [38, 62, 48, 86, 70, 92];
export function LwLiquidGlassChart() {
  const [sel, setSel] = useState(3);
  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/65 p-4 backdrop-blur-xl">
      <div className="mb-2 flex justify-between text-[12px]"><span className="font-semibold text-[var(--text-primary)]">Chart</span><span className="font-mono text-[var(--component-accent)]">{BARS[sel]}%</span></div>
      <div className="grid h-24 grid-cols-6 items-end gap-1.5">{BARS.map((b,i) => <button key={i} type="button" onClick={() => setSel(i)} className={`rounded-t-md ${i===sel?'bg-[var(--component-accent-fill)]':'bg-[var(--border-strong)]'}`} style={{ height: `${b}%` }} />)}</div>
    </div>
  );
}
export default LwLiquidGlassChart;