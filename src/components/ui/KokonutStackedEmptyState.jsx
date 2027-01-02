import React from 'react';
import { PenLine } from 'lucide-react';

/**
 * KokonutStackedEmptyState — layered card-stack empty state with primary and secondary actions.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutStackedEmptyState({
  icon: Icon = PenLine,
  title = 'No cat notes yet',
  description = 'Log a sunlit bench observation or catalog a new library resident.',
  actions,
  className = '',
}) {
  return (
    <div className={`flex w-full max-w-[320px] flex-col items-center text-center ${className}`}>
      <div className="relative mb-5 h-24 w-48">
        <div
          aria-hidden="true"
          className="absolute inset-x-4 top-0 h-20 -rotate-3 rounded-2xl border border-[var(--border)] bg-[var(--sunken)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-2 top-1.5 h-20 rotate-2 rounded-2xl border border-[var(--border)] bg-[var(--elevated)]"
        />
        <div className="relative top-3 flex h-20 items-center gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 shadow-sm">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--component-accent-fill,#0071eb)] text-white">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex-1 space-y-1.5 text-left" aria-hidden="true">
            <div className="h-2.5 w-20 rounded-full bg-[var(--border-strong)]" />
            <div className="h-2 w-14 rounded-full bg-[var(--border)]" />
          </div>
        </div>
      </div>

      <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{title}</h3>
      <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">{description}</p>

      <div className="mt-4 flex items-center gap-2">
        {actions ?? (
          <>
            <button
              type="button"
              className="h-8 cursor-pointer rounded-lg bg-[var(--component-accent-fill,#0071eb)] px-3.5 text-[12px] font-semibold text-white hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              Write note
            </button>
            <button
              type="button"
              className="h-8 cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-[12px] font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              Import folio
            </button>
          </>
        )}
      </div>
    </div>
  );
}
