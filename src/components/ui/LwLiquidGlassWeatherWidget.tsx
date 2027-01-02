// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React from 'react';
import { CloudSun } from 'lucide-react';
export function LwLiquidGlassWeatherWidget() {
  return (
    <div className="w-[230px] rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)]/65 p-4 backdrop-blur-xl shadow-lg">
      <div className="flex items-center justify-between"><span className="text-[12px] font-medium text-[var(--text-secondary)]">Reading Room</span><CloudSun className="h-5 w-5 text-[var(--component-accent)]" /></div>
      <p className="mt-2 text-[30px] font-semibold leading-none text-[var(--text-primary)]">21°</p>
      <p className="mt-2 text-[11px] text-[var(--text-subtle)]">Clear sky · High 24° Low 15°</p>
    </div>
  );
}
export default LwLiquidGlassWeatherWidget;