import React, { useState } from 'react';

/**
 * CultCosmicButton — dark glossy tactile button carrying a cool blue rim reflection.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultCosmicButton({ label = 'Launch studio' }) {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => setCount((n) => n + 1)}
        className="relative overflow-hidden rounded-full border border-neutral-700 bg-neutral-950 px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_0_24px_rgba(77,163,255,0.22)] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4DA3FF]"
      >
        <span className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#4DA3FF] to-transparent" />
        {label}
      </button>
      <span className="text-[11px] text-[var(--text-secondary)]">Activated {count} times</span>
    </div>
  );
}
