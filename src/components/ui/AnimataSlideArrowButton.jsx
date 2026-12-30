import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * AnimataSlideArrowButton — pill CTA whose circular arrow capsule slides
 * cleanly across the button fill on hover or focus.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSlideArrowButton({ className = '' }) {
  const [clicks, setClicks] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setClicks((n) => n + 1)}
      className={`group relative inline-flex h-12 min-w-[196px] cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)] pl-6 pr-12 text-[13.5px] font-semibold text-[var(--text-primary)] shadow-[0_10px_24px_-16px_rgba(0,0,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-left scale-x-0 bg-[var(--component-accent-fill,#0071eb)] transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
      <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
        {clicks ? `Opened (${clicks})` : 'Explore library'}
      </span>
      <span
        aria-hidden="true"
        className="absolute right-1.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[var(--component-accent-fill,#0071eb)]"
      >
        <ArrowRight className="h-4 w-4" />
      </span>
    </button>
  );
}
