import React, { useState } from 'react';
import { GlassLens } from '../glass-lens';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const OPTIONS = ['Day', 'Week', 'Month', 'Year'];

export function GlassLensDemo() {
  const [value, setValue] = useState('Week');
  return (
    <div className="relative isolate flex h-64 w-full max-w-xl items-center justify-center px-4">
      <LiquidGlassGridBackdrop />
      <div
        role="radiogroup"
        aria-label="Lens period"
        data-glass-host
        className="relative isolate inline-flex items-center rounded-full bg-black/[0.06] p-1 dark:bg-white/[0.08]"
      >
        <GlassLens value={value} />
        {OPTIONS.map((o) => {
          const active = o === value;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setValue(o)}
              className="relative cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-200"
            >
              {active && (
                <span
                  data-glass-highlight
                  className="absolute inset-0 rounded-full bg-white shadow-xs [[data-glass-moving]_&]:opacity-0 dark:bg-neutral-900"
                />
              )}
              <span className="relative z-20">{o}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
