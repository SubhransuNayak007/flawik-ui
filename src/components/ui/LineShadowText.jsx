import React from 'react';

/**
 * LineShadowText — editorial display word backed by an offset diagonal hatch shadow.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function LineShadowText({ children = 'Shadow', className = '' }) {
  return (
    <span className={`relative inline-block font-semibold ${className}`}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[0.06em] top-[0.06em] select-none bg-clip-text text-transparent"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, var(--component-accent) 0 1px, transparent 1px 4px)',
          WebkitBackgroundClip: 'text',
        }}
      >
        {children}
      </span>
      <span className="relative z-10 text-[var(--text-primary)]">{children}</span>
    </span>
  );
}
