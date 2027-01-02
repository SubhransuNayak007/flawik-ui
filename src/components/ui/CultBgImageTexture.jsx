import React from 'react';

const TEXTURE_SVGS = {
  'fabric-of-squares':
    "url(\"data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h8v8H0V0zm8 8h8v8H8V8z' fill='%23737373' fill-opacity='0.14'/%3E%3C/svg%3E\")",
  'grid-noise':
    "url(\"data:image/svg+xml,%3Csvg width='12' height='12' viewBox='0 0 12 12' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M12 0H0v12' fill='none' stroke='%23737373' stroke-opacity='0.2' stroke-width='1'/%3E%3C/svg%3E\")",
  inflicted:
    "url(\"data:image/svg+xml,%3Csvg width='14' height='14' viewBox='0 0 14 14' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 14L14 0M-2 2L2 -2M12 16L16 12' stroke='%23737373' stroke-opacity='0.2' stroke-width='1'/%3E%3C/svg%3E\")",
  'debut-light':
    "url(\"data:image/svg+xml,%3Csvg width='10' height='10' viewBox='0 0 10 10' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='2' cy='2' r='1' fill='%23737373' fill-opacity='0.22'/%3E%3C/svg%3E\")",
  groovepaper:
    "url(\"data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 8 8' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 4h8' stroke='%23737373' stroke-opacity='0.18' stroke-width='1'/%3E%3C/svg%3E\")",
};

/**
 * CultBgImageTexture — repeatable SVG texture layer for tactile monochrome surfaces.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultBgImageTexture({
  variant = 'fabric-of-squares',
  opacity = 0.6,
  className = '',
  children,
}) {
  const bg = variant !== 'none' ? TEXTURE_SVGS[variant] : null;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      {bg && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: bg,
            backgroundRepeat: 'repeat',
            opacity,
          }}
        />
      )}
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}
