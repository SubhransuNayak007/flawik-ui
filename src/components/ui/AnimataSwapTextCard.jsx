import React, { useState } from 'react';

/**
 * AnimataSwapTextCard — interactive hover/click card swapping headline and supporting caption.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSwapTextCard() {
  const [alt, setAlt] = useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setAlt(true)}
      onMouseLeave={() => setAlt(false)}
      onClick={() => setAlt((v) => !v)}
      className="w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-left shadow-sm transition-colors hover:border-[var(--component-accent)]"
    >
      <p className="text-[11px] font-semibold text-[var(--component-accent)]">{alt ? 'Detail' : 'Hover or click'}</p>
      <h3 className="mt-1.5 text-[18px] font-semibold text-[var(--text-primary)]">{alt ? 'East windowsill at 9 AM' : 'Favorite nap spot'}</h3>
    </button>
  );
}
