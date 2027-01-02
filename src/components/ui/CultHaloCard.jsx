import React from 'react';

/**
 * CultHaloCard — surface card with subtle outer halo ring and clean elevation.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloCard({
  title = 'Feline Specimen',
  subtitle = 'Monochrome & blue token card',
  children,
  className = '',
}) {
  return (
    <div
      className={`w-full max-w-[360px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_0_0_4px_color-mix(in_srgb,var(--component-accent,#007AFF)_8%,transparent)] ${className}`}
    >
      {title && (
        <div className="mb-3">
          <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{title}</h3>
          {subtitle && <p className="text-[12px] text-[var(--text-secondary)]">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}
