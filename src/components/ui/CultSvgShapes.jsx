import React from 'react';

/**
 * CultSvgShapes — geometric monochrome + blue architectural SVG shape collection.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultSvgShapes({
  variant = 'orbit',
  className = '',
}) {
  return (
    <svg
      viewBox="0 0 240 140"
      fill="none"
      aria-hidden="true"
      className={`h-auto w-full max-w-[280px] text-[var(--text-primary)] ${className}`}
    >
      {variant === 'orbit' ? (
        <>
          <circle cx="120" cy="70" r="52" stroke="var(--border-strong)" strokeWidth="1.25" strokeDasharray="4 4" />
          <circle cx="120" cy="70" r="32" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="152" cy="70" r="7" fill="var(--component-accent,#007AFF)" />
          <rect x="44" y="54" width="32" height="32" rx="8" stroke="var(--border-strong)" strokeWidth="1.25" fill="var(--surface)" />
        </>
      ) : (
        <>
          <rect x="28" y="24" width="84" height="92" rx="14" stroke="var(--border-strong)" strokeWidth="1.25" fill="var(--surface)" />
          <rect x="92" y="36" width="120" height="68" rx="14" stroke="currentColor" strokeWidth="1.5" fill="var(--elevated)" />
          <circle cx="152" cy="70" r="14" fill="var(--component-accent,#007AFF)" fillOpacity="0.16" stroke="var(--component-accent,#007AFF)" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}
