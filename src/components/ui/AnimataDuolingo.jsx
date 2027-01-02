import React from 'react';

/**
 * AnimataDuolingo — chunky 3D-press pill button with bottom lip depression on active press.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataDuolingo({ children = 'Start Lesson', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative isolate box-border inline-block h-11 cursor-pointer touch-manipulation whitespace-nowrap rounded-lg border-b-4 border-solid border-black/25 bg-[var(--component-accent-fill)] px-5 py-2.5 text-center text-sm font-semibold leading-5 text-[var(--text-inverse)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] disabled:cursor-auto"
    >
      {children}
    </button>
  );
}
