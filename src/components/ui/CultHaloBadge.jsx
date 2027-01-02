import React from 'react';

/**
 * CultHaloBadge — compact halo-rimmed status pill in monochrome or blue accent.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloBadge({
  children = 'Indexed',
  variant = 'accent',
  className = '',
}) {
  const isAccent = variant === 'accent';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-semibold ${
        isAccent
          ? 'border-[var(--component-accent,#007AFF)]/30 bg-[var(--component-accent,#007AFF)]/10 text-[var(--component-accent,#007AFF)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007AFF)_10%,transparent)]'
          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--text-primary)_5%,transparent)]'
      } ${className}`}
    >
      {children}
    </span>
  );
}
