import React from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * GlassBreadcrumbs — frosted glass path navigation pill with interactive
 * segment selection.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassBreadcrumbs({ items = [], activeIndex, onSelect, className = '' }) {
  const current = activeIndex ?? Math.max(0, items.length - 1);

  return (
    <nav
      aria-label="Breadcrumb"
      className={`inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 px-3 py-1.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_10px_24px_-14px_rgba(0,0,0,0.35)] ${className}`}
    >
      {items.map((label, idx) => {
        const isLast = idx === current;
        return (
          <React.Fragment key={`${label}-${idx}`}>
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />}
            <button
              type="button"
              onClick={() => onSelect?.(idx)}
              aria-current={isLast ? 'page' : undefined}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isLast
                  ? 'bg-[var(--elevated)] font-semibold text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {label}
            </button>
          </React.Fragment>
        );
      })}
    </nav>
  );
}
