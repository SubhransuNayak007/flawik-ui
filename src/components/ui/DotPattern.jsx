import React, { useId } from 'react';

/**
 * DotPattern — crisp SVG radial dot grid with optional soft edge mask.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function DotPattern({ gap = 16, radius = 1.25, className = '' }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={`pointer-events-none h-full w-full text-[var(--border-strong)] ${className}`}>
      <defs>
        <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse">
          <circle cx={gap / 2} cy={gap / 2} r={radius} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
