import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * AnimataShiningButton — pill CTA with a sweeping specular sheen and focus ring reveal on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataShiningButton({ label = 'Open Reading Log', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group/shine relative flex h-12 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[var(--text-primary)] px-6 text-sm font-semibold text-[var(--text-inverse)] outline-2 outline-offset-4 outline-[var(--component-accent)]/0 outline-solid transition-colors duration-300 hover:outline-[var(--component-accent)]/100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)]"
    >
      <span>{label}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-500 ease-in-out group-hover/shine:translate-x-1.5 group-hover/shine:scale-110"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-12 -translate-x-20 rotate-[30deg] scale-y-150 bg-white/15 transition-transform duration-700 ease-in-out group-hover/shine:translate-x-[260%]"
      />
    </button>
  );
}
