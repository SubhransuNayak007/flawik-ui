import React from 'react';

/**
 * StripedPattern — crisp diagonal architectural hatch surface.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function StripedPattern({ spacing = 12, className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-full w-full ${className}`}
      style={{
        backgroundImage: `repeating-linear-gradient(-45deg, var(--border) 0, var(--border) 1px, transparent 1px, transparent ${spacing}px)`,
      }}
    />
  );
}
