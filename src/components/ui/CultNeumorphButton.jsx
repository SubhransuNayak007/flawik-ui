import React, { useState } from 'react';

/**
 * CultNeumorphButton — soft monochrome tactile button switching raised/pressed shadow depth.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultNeumorphButton() {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setOn((v) => !v)}
      className={`rounded-2xl border px-6 py-3 text-[14px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
        on
          ? 'border-[var(--component-accent)] bg-[var(--sunken)] text-[var(--component-accent)] shadow-[inset_2px_2px_6px_rgba(0,0,0,0.12),inset_-2px_-2px_6px_rgba(255,255,255,0.6)]'
          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[4px_4px_10px_rgba(0,0,0,0.08),-4px_-4px_10px_rgba(255,255,255,0.7)]'
      }`}
    >
      {on ? 'Active' : 'Press me'}
    </button>
  );
}
