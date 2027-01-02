import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * AnimataExternalLinkButton — pill button with diagonal launch arrow lift on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataExternalLinkButton({ text = 'Open Archive', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group/link flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-6 text-sm font-semibold text-[var(--text-inverse)] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
    >
      <span>{text}</span>
      <ArrowUpRight
        className="h-4 w-4 opacity-75 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:scale-110 group-hover/link:text-[var(--component-accent)] group-hover/link:opacity-100"
        aria-hidden="true"
      />
    </button>
  );
}
