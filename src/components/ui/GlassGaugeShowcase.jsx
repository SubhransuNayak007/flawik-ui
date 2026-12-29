import React, { useState } from 'react';
import GlassGauge from './GlassGauge';

export default function GlassGaugeShowcase() {
  const [value, setValue] = useState(74);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-4">
      <GlassGauge value={value} label="Cat nap charge" />
      <label className="flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[12px] text-[var(--text-secondary)]">
        <span className="font-semibold text-[var(--text-primary)]">Charge</span>
        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="w-28 accent-[var(--component-accent,#007aff)]"
        />
      </label>
    </div>
  );
}
