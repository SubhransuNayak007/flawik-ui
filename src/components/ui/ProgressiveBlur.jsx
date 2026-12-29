import React from 'react';

/**
 * ProgressiveBlur — layered backdrop-blur gradient fading content gracefully into an edge.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function ProgressiveBlur({ layers = 4, direction = 'bottom', className = '' }) {
  const stops = Array.from({ length: layers }, (_, i) => i);
  const gradDir = direction === 'top' ? 'to top' : 'to bottom';

  return (
    <div aria-hidden="true" className={`pointer-events-none relative ${className}`}>
      {stops.map((i) => {
        const start = (i / layers) * 100;
        const end = ((i + 1) / layers) * 100;
        const blur = Math.pow(2, i) * 1.5;
        return (
          <div
            key={i}
            className="absolute inset-0"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: `linear-gradient(${gradDir}, transparent ${start}%, black ${end}%)`,
              WebkitMaskImage: `linear-gradient(${gradDir}, transparent ${start}%, black ${end}%)`,
            }}
          />
        );
      })}
    </div>
  );
}
