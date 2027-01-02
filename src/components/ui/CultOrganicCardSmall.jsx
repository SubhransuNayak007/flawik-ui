import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * CultOrganicCardSmall — compact contoured callout card for sidebars and grids.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultOrganicCardSmall({
  eyebrow = 'Shelf 03',
  title = 'Vase & Tabby Study',
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-full max-w-[260px] items-center justify-between gap-3 rounded-[18px_26px_18px_26px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-left shadow-xs transition-colors hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${className}`}
    >
      <div>
        <p className="font-mono text-[10.5px] text-[var(--text-subtle)]">{eyebrow}</p>
        <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">{title}</p>
      </div>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--component-accent,#007AFF)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight size={14} aria-hidden="true" />
      </span>
    </button>
  );
}
