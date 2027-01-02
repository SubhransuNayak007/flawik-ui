import React from 'react';

/**
 * AnimataAlgoliaBlueButton — tactile 3D-press primary accent button with inset bottom bevel.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAlgoliaBlueButton({ children = 'Explore Index', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative box-border inline-flex h-12 cursor-pointer touch-manipulation items-center justify-center overflow-hidden whitespace-nowrap rounded-md border-0 bg-[var(--component-accent-fill)] px-5 text-sm font-semibold leading-none text-[var(--text-inverse)] no-underline shadow-[0_2px_4px_rgba(0,0,0,0.18),0_7px_13px_-3px_rgba(0,0,0,0.14),0_-3px_0_inset_rgba(0,0,0,0.28)] transition-transform duration-150 ease-in-out hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_3px_7px_inset_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
    >
      {children}
    </button>
  );
}
