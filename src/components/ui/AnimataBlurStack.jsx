import React, { useState } from 'react';

const ITEMS = ['Layer 01', 'Layer 02', 'Layer 03'];

/**
 * AnimataBlurStack — stacked card deck sharpening the focused item while softening others.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataBlurStack() {
  const [focus, setFocus] = useState(0);
  return (
    <div className="w-full max-w-[260px] space-y-2">
      {ITEMS.map((label, i) => (
        <button
          key={label}
          type="button"
          onMouseEnter={() => setFocus(i)}
          onClick={() => setFocus(i)}
          className={`w-full rounded-xl border px-4 py-3 text-left text-[13px] font-semibold transition-opacity ${
            focus === i
              ? 'border-[var(--component-accent)] bg-[var(--surface)] text-[var(--text-primary)] opacity-100 shadow-sm'
              : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)] opacity-55'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
