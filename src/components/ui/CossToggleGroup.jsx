import React, { useState } from 'react';

const OPTS = ['Left', 'Center', 'Right'];

/**
 * CossToggleGroup — segmented single-choice toggle bar styled in monochrome + blue.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossToggleGroup() {
  const [active, setActive] = useState('Center');
  return (
    <div className="inline-flex overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xs">
      {OPTS.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={active === o}
          onClick={() => setActive(o)}
          className={`px-4 py-2 text-[13px] font-semibold transition-colors ${
            active === o ? 'bg-[var(--component-accent-fill)] text-white' : 'text-[var(--text-primary)] hover:bg-[var(--sunken)]'
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
