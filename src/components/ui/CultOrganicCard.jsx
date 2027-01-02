import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * CultOrganicCard — large editorial media card with contoured notched corner action.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultOrganicCard({
  title = 'Moon Cat Monograph',
  description = 'Field notes on quiet nocturnal habits and monochrome sunlight.',
  image = '/images/cats/moon-cat.jpg',
  className = '',
  onAction,
}) {
  return (
    <div
      className={`group relative flex w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm ${className}`}
    >
      <div className="relative h-44 w-full overflow-hidden bg-[var(--sunken)]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-end justify-between gap-3 p-4">
        <div>
          <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{title}</h3>
          <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        </div>
        <button
          type="button"
          aria-label={`Open ${title}`}
          onClick={onAction}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[14px_18px_14px_18px] bg-[var(--component-accent-fill,#0071EB)] text-white transition-transform group-hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
