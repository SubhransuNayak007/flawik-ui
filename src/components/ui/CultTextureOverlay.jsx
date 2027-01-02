import React from 'react';

const TEXTURE_PATTERNS = {
  dots: 'bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.35)_1px,transparent_0)] bg-[length:8px_8px]',
  grid: 'bg-[linear-gradient(rgba(0,0,0,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.22)_1px,transparent_1px)] bg-[length:12px_12px]',
  noise: 'bg-[radial-gradient(circle_at_2px_2px,rgba(0,0,0,0.22)_1px,transparent_0)] bg-[length:6px_6px]',
  crosshatch:
    'bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,rgba(0,0,0,0.22)_2px,rgba(0,0,0,0.22)_4px),repeating-linear-gradient(-45deg,transparent,transparent_2px,rgba(0,0,0,0.22)_2px,rgba(0,0,0,0.22)_4px)]',
  diagonal:
    'bg-[repeating-linear-gradient(-45deg,rgba(0,0,0,0.18),rgba(0,0,0,0.18)_1px,transparent_1px,transparent_6px)]',
  halftone:
    'bg-[radial-gradient(circle,rgba(0,0,0,0.32)_25%,transparent_25%)] bg-[length:10px_10px]',
  horizontalLines:
    'bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.22)_0px,rgba(0,0,0,0.22)_1px,transparent_1px,transparent_4px)]',
  verticalLines:
    'bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.22)_0px,rgba(0,0,0,0.22)_1px,transparent_1px,transparent_4px)]',
  none: '',
};

/**
 * CultTextureOverlay — CSS-only monochrome pattern overlay (dots, grid, crosshatch, halftone, lines).
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTextureOverlay({
  texture = 'dots',
  opacity = 0.55,
  className = '',
}) {
  if (texture === 'none') return null;
  const pattern = TEXTURE_PATTERNS[texture] || TEXTURE_PATTERNS.dots;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${pattern} ${className}`}
      style={{ opacity }}
    />
  );
}
