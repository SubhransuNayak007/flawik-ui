import React, { useId } from 'react';

/**
 * GridPattern — hairline architectural SVG grid background.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function GridPattern({ size = 28, className = '' }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={`pointer-events-none h-full w-full text-[var(--border)] ${className}`}>
      <defs>
        <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
          <path d={`M ${size} 0 L 0 0 0 ${size}`} fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
