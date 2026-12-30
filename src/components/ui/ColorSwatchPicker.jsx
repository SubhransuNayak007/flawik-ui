import React, { useState } from 'react';
import { Check } from 'lucide-react';

const SWATCHES = [
  { name: 'Ink', hex: '#0A0A0A' },
  { name: 'Graphite', hex: '#404040' },
  { name: 'Stone', hex: '#737373' },
  { name: 'Mist', hex: '#E5E5E5' },
  { name: 'Flawik Blue', hex: '#007AFF' },
];

/**
 * ColorSwatchPicker — strict monochrome + accent palette swatch selector with copy hex readout.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function ColorSwatchPicker() {
  const [selected, setSelected] = useState(SWATCHES[4]);
  return (
    <div className="w-full max-w-[290px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">{selected.name}</span>
        <span className="font-mono text-[12px] text-[var(--text-secondary)]">{selected.hex}</span>
      </div>
      <div className="flex items-center justify-between gap-2">
        {SWATCHES.map((sw) => {
          const isActive = sw.hex === selected.hex;
          const isLight = sw.hex === '#E5E5E5';
          return (
            <button
              key={sw.hex}
              type="button"
              aria-label={sw.name}
              aria-pressed={isActive}
              onClick={() => setSelected(sw)}
              style={{ backgroundColor: sw.hex }}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
                isActive ? 'scale-105 border-[var(--component-accent)] ring-2 ring-[var(--component-accent)]/30' : 'border-[var(--border)]'
              }`}
            >
              {isActive && <Check className={`h-4 w-4 ${isLight ? 'text-neutral-900' : 'text-white'}`} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
