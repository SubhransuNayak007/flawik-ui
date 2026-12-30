import React, { useState } from 'react';

/**
 * SpoilerText — blurred inline spoiler reveal that smoothly sharpens on click.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function SpoilerText({ children = 'Miso hid the spare pen under the rug.', className = '' }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setRevealed((r) => !r)}
      aria-expanded={revealed}
      className={`inline cursor-pointer rounded-lg px-2 py-0.5 text-left transition-[filter,background-color,color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
        revealed
          ? 'bg-transparent blur-0 text-[var(--text-primary)]'
          : 'bg-[var(--elevated)] blur-[6px] select-none text-[var(--text-primary)] hover:blur-[4px]'
      } ${className}`}
    >
      {children}
    </button>
  );
}
