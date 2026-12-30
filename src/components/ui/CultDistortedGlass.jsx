import React, { useId } from 'react';

/**
 * CultDistortedGlass — frosted glass slab subtly refracting background copy via SVG displacement.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultDistortedGlass() {
  const id = useId();
  return (
    <div className="relative flex h-44 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id={id}>
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="6" />
        </filter>
      </svg>
      <p className="select-none text-[42px] font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
        Refract
      </p>
      <div
        className="absolute inset-x-10 h-16 rounded-2xl border border-white/40 bg-white/15 shadow-lg backdrop-blur-md"
        style={{ filter: `url(#${id})` }}
      />
    </div>
  );
}
