import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * AnimataAiButton — monochrome pill button lifting a subtle blue sparkle halo on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAiButton() {
  const [n, setN] = useState(0);
  return (
    <button
      type="button"
      onClick={() => setN((v) => v + 1)}
      className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] shadow-sm transition-transform hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      <Sparkles className="h-4 w-4 text-[var(--component-accent)] transition-transform group-hover:rotate-12" aria-hidden="true" />
      <span>Generate{n > 0 ? ` (${n})` : ''}</span>
    </button>
  );
}
