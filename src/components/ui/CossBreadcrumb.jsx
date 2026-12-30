import React from 'react';
import { ChevronRight } from 'lucide-react';

const CRUMBS = ['Library', 'Elements', 'Buttons', 'Ripple Button'];

/**
 * CossBreadcrumb — accessible hierarchy trail with crisp chevron separators.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[13px]">
      {CRUMBS.map((label, i) => {
        const last = i === CRUMBS.length - 1;
        return (
          <span key={label} className="inline-flex items-center gap-1.5">
            <span className={last ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}>
              {label}
            </span>
            {!last && <ChevronRight className="h-3.5 w-3.5 text-[var(--text-subtle)]" aria-hidden="true" />}
          </span>
        );
      })}
    </nav>
  );
}
