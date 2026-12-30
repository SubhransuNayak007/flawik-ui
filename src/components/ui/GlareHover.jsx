import React, { useState } from 'react';

/**
 * GlareHover — diagonal specular glare sheen that sweeps cleanly across a card on hover.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function GlareHover({ children, className = '' }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          transform: hovered ? 'translateX(120%) skewX(-20deg)' : 'translateX(-120%) skewX(-20deg)',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.38), transparent)',
        }}
      />
    </div>
  );
}
