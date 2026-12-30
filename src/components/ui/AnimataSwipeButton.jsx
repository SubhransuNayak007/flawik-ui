import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * AnimataSwipeButton — sleek button sliding an accent background curtain in on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSwipeButton({ label = 'Explore styles' }) {
  return (
    <button
      type="button"
      className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-[var(--component-accent-fill)] transition-transform duration-300 group-hover:scale-x-100"
      />
      <span className="relative z-10 transition-colors group-hover:text-white">{label}</span>
      <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:text-white" aria-hidden="true" />
    </button>
  );
}
