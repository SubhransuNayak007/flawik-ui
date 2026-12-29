import React from 'react';
import { ChevronRight } from 'lucide-react';

/**
 * GlassList — frosted liquid glass grouped list with interactive rows and
 * subtle hairline dividers.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassList({ items = [], onSelect, className = '' }) {
  return (
    <ul
      className={`flex w-full max-w-[380px] flex-col divide-y divide-[var(--border)] overflow-hidden rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)]/78 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_16px_36px_-18px_rgba(0,0,0,0.4)] ${className}`}
    >
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect?.(item.id)}
            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[var(--elevated)]/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-semibold text-[var(--text-primary)]">{item.title}</p>
              {item.meta && <p className="mt-0.5 truncate text-[12px] text-[var(--text-subtle)]">{item.meta}</p>}
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}
