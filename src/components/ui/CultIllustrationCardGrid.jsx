import React, { useState } from 'react';

const CELLS = [
  { id: 'c1', title: 'Moon Cat', tag: '01' },
  { id: 'c2', title: 'Tabby Index', tag: '02' },
  { id: 'c3', title: 'Shelf Notes', tag: '03' },
  { id: 'c4', title: 'Neutral Ramp', tag: '04' },
];

/**
 * CultIllustrationCardGrid — interactive 2x2 isometric-feel specimen grid with active highlight.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultIllustrationCardGrid({ className = '' }) {
  const [selected, setSelected] = useState('c1');

  return (
    <div className={`grid w-full max-w-[340px] grid-cols-2 gap-2.5 ${className}`}>
      {CELLS.map((cell) => {
        const active = cell.id === selected;
        return (
          <button
            key={cell.id}
            type="button"
            aria-pressed={active}
            onClick={() => setSelected(cell.id)}
            className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              active
                ? 'border-[var(--component-accent,#007AFF)] bg-[var(--elevated)]'
                : 'border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--elevated)]'
            }`}
          >
            <span
              className={`font-mono text-[10.5px] font-semibold ${
                active ? 'text-[var(--component-accent,#007AFF)]' : 'text-[var(--text-subtle)]'
              }`}
            >
              {cell.tag}
            </span>
            <span className="mt-4 text-[13px] font-semibold text-[var(--text-primary)]">
              {cell.title}
            </span>
          </button>
        );
      })}
    </div>
  );
}
