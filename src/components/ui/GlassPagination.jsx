import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * GlassPagination — liquid glass page selector with sliding optical active
 * pill and previous/next controls.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassPagination({ page = 1, total = 5, onChange, className = '' }) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Pagination"
      className={`inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 p-1 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_12px_28px_-16px_rgba(0,0,0,0.4)] ${className}`}
    >
      <button
        type="button"
        disabled={page <= 1}
        aria-label="Previous page"
        onClick={() => onChange?.(Math.max(1, page - 1))}
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pages.map((num) => {
        const active = num === page;
        return (
          <button
            key={num}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => onChange?.(num)}
            className={`relative grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[13px] font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
              active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`gpage-pill-${id}`}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 32 }}
                className="absolute inset-0 rounded-full bg-[var(--component-accent-fill,#0071eb)] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]"
              />
            )}
            <span className="relative z-10">{num}</span>
          </button>
        );
      })}

      <button
        type="button"
        disabled={page >= total}
        aria-label="Next page"
        onClick={() => onChange?.(Math.min(total, page + 1))}
        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--elevated)] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
