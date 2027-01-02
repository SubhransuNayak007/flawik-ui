import React from 'react';

/**
 * AnimataAlgoliaWhiteButton — tactile 3D-press surface button with neutral inset bevel.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAlgoliaWhiteButton({ children = 'Browse Catalog', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-12 cursor-pointer touch-manipulation items-center justify-center overflow-hidden whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-semibold leading-none text-[var(--text-primary)] no-underline shadow-[0_2px_4px_rgba(0,0,0,0.08),0_7px_13px_-3px_rgba(0,0,0,0.06),0_-3px_0_inset_var(--border-strong)] transition-transform duration-150 ease-in-out hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_3px_7px_inset_rgba(0,0,0,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
    >
      {children}
    </button>
  );
}
