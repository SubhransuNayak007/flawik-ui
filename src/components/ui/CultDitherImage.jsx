import React from 'react';

/**
 * CultDitherImage — monochrome ordered-dither figure using CSS grayscale contrast + dot matrix screen overlay.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultDitherImage({
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moon cat dithered portrait',
  caption = 'Moon cat · 4px dot matrix',
  cellSize = 4,
  reveal = false,
  className = '',
}) {
  return (
    <figure className={`w-full max-w-[300px] ${className}`}>
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-black">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover grayscale contrast-150 brightness-95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-screen"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.65) 1px, transparent 1px)`,
            backgroundSize: `${cellSize}px ${cellSize}px`,
            maskImage: reveal
              ? 'linear-gradient(to right, black 50%, transparent 90%)'
              : undefined,
            WebkitMaskImage: reveal
              ? 'linear-gradient(to right, black 50%, transparent 90%)'
              : undefined,
          }}
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-center text-[12px] text-[var(--text-secondary)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
