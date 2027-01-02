// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React from 'react';
export function LwLiquidGlassPanel() {
  return (
    <div className="relative h-[160px] w-full max-w-[320px] overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)]/70 p-5 backdrop-blur-xl shadow-xl">
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#007aff]/25 blur-2xl" />
      <p className="relative text-[14px] font-semibold text-[var(--text-primary)]">Liquid Glass Panel</p>
      <p className="relative mt-1 text-[12px] text-[var(--text-secondary)]">Layered refraction surface with crisp inner highlight.</p>
    </div>
  );
}
export default LwLiquidGlassPanel;
