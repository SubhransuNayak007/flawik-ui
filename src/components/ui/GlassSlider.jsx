import React from 'react';

/**
 * GlassSlider — frosted liquid glass range slider with glowing accent track,
 * floating optical thumb, and live readout.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassSlider({
  value = 50,
  min = 0,
  max = 100,
  step = 1,
  label = 'Level',
  unit = '%',
  onChange,
  className = '',
}) {
  const pct = ((value - min) / Math.max(max - min, 1)) * 100;

  return (
    <div className={`flex w-full flex-col gap-2.5 ${className}`}>
      <div className="flex items-center justify-between text-[13px]">
        <span className="font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="font-mono text-[12.5px] tabular-nums text-[var(--component-accent,#007aff)]">
          {value}{unit}
        </span>
      </div>
      <div className="relative flex h-9 items-center">
        <div className="h-3 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--sunken)] shadow-[inset_0_1px_4px_rgba(0,0,0,0.16)]">
          <div
            className="h-full rounded-full bg-[var(--component-accent-fill,#0071eb)]"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div
          aria-hidden="true"
          style={{ left: `calc(${pct}% - 14px)` }}
          className="pointer-events-none absolute h-7 w-7 rounded-full border border-black/15 bg-white shadow-[0_6px_16px_-4px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.95)]"
        />
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange?.(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 focus-visible:outline-none"
        />
      </div>
    </div>
  );
}
