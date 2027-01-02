import React from 'react';

const INTENTS = {
  default:
    'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] shadow-[inset_0_-2px_0_0_var(--sunken),0_1px_4px_rgba(0,0,0,0.06)]',
  accent:
    'border-[var(--component-accent,#007AFF)]/35 bg-[var(--component-accent,#007AFF)]/10 text-[var(--component-accent,#007AFF)] shadow-[inset_0_-2px_0_0_rgba(0,122,255,0.16),0_1px_4px_rgba(0,122,255,0.08)]',
  subtle:
    'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)]',
};

/**
 * CultNeumorphEyebrow — tactile pill badge with subtle inset bottom lip.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultNeumorphEyebrow({
  children = 'New Specimen',
  intent = 'default',
  className = '',
}) {
  return (
    <span
      className={`inline-flex h-6 w-fit items-center rounded-full border px-2.5 text-[12px] font-semibold ${
        INTENTS[intent] || INTENTS.default
      } ${className}`}
    >
      {children}
    </span>
  );
}
