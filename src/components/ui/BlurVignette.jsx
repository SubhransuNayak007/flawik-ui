import React from 'react';

/**
 * Progressive soft edge-blur vignette overlay for cards and imagery.
 */
export default function BlurVignette({
  blur = 10,
  height = '44%',
  children,
  className = '',
}) {
  return (
    <div className={`relative overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_14px_34px_-20px_rgba(0,0,0,0.28)] ${className}`}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0"
        style={{
          height,
          backdropFilter: `blur(${blur}px)`,
          WebkitBackdropFilter: `blur(${blur}px)`,
          maskImage: 'linear-gradient(to bottom, transparent, black 85%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 85%)',
        }}
      />
    </div>
  );
}
