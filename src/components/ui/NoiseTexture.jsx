import React, { useId } from 'react';

/**
 * NoiseTexture — lightweight SVG feTurbulence film grain overlay for tactile surfaces.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function NoiseTexture({ opacity = 0.22, className = '' }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={`pointer-events-none h-full w-full ${className}`} style={{ opacity }}>
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}
