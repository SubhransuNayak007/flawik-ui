import React, { useId } from 'react';

/**
 * HexagonPattern — subtle honeycomb SVG geometric wallpaper tile.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function HexagonPattern({ className = '' }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={`pointer-events-none h-full w-full text-[var(--border)] ${className}`}>
      <defs>
        <pattern id={id} width="56" height="48.5" patternUnits="userSpaceOnUse">
          <path d="M28 0 L56 14 L56 34.5 L28 48.5 L0 34.5 L0 14 Z" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
