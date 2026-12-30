import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * AnimataSlideArrow — sleek rounded action button sweeping an arrow badge across on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSlideArrow({ label = 'Get started' }) {
  return (
    <button type="button" className="group inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-5 pr-1.5 text-[13px] font-semibold text-[var(--text-primary)] shadow-sm">
      <span>{label}</span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-white transition-transform duration-200 group-hover:translate-x-0.5">
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </button>
  );
}
