import React, { useState } from 'react';

/**
 * AnimataDuolingoButton — chunky tactile 3D push-button compressing flush into its base.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataDuolingoButton({ label = 'Feed cat' }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setDone((v) => !v)}
      className="rounded-2xl border-b-4 border-[#0051B3] bg-[var(--component-accent-fill)] px-6 py-3 text-[14px] font-semibold text-white transition-transform active:translate-y-[3px] active:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
    >
      {done ? 'Fed!' : label}
    </button>
  );
}
