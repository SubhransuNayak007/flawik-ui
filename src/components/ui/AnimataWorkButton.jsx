import React from 'react';

/**
 * AnimataWorkButton — pill button with rising curved fill wave on hover and press.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataWorkButton({ label = 'Visit the archive', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group/work relative h-12 cursor-pointer overflow-hidden rounded-full bg-[var(--text-primary)] px-6 text-sm transition-transform duration-150 ease-out active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
    >
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-48 w-full origin-bottom translate-y-full overflow-hidden rounded-full bg-[var(--component-accent)]/30 transition-transform duration-300 ease-out group-hover/work:translate-y-14 group-active/work:translate-y-6"
      />
      <span className="relative font-semibold text-[var(--text-inverse)]">{label}</span>
    </button>
  );
}
