import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * MagicInteractiveHoverButton — tactile button swapping label for arrow slide on hover.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicInteractiveHoverButton({ label = 'Browse catalog' }) {
  return (
    <button
      type="button"
      className="group relative overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--component-accent)] hover:bg-[var(--component-accent-fill)] hover:text-white focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      <span className="inline-block transition-transform duration-200 group-hover:-translate-x-2">{label}</span>
      <ArrowRight className="ml-1.5 inline-block h-4 w-4 -translate-x-1 opacity-0 transition-transform duration-200 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
    </button>
  );
}
