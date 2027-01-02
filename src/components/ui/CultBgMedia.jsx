import React from 'react';

/**
 * CultBgMedia — full-bleed background media frame with configurable monochrome scrim overlay.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBgMedia({
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moon cat resting in soft studio light',
  overlay = 'dark',
  className = '',
  children,
}) {
  const overlayClass =
    overlay === 'light'
      ? 'bg-[var(--bg)]/35'
      : overlay === 'dark'
        ? 'bg-black/40'
        : 'bg-transparent';

  return (
    <div
      className={`relative min-h-[260px] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${overlayClass}`} />
      {children ? <div className="relative z-10 h-full w-full">{children}</div> : null}
    </div>
  );
}
