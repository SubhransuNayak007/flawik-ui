import React, { useId } from 'react';

const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFlowChart — accessible chart frame with loading, empty, and error
 * states, keyboard hint, and live-region announcement slot.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFlowChart({
  name = 'flow',
  status = 'ready',
  onRetry,
  loadingLabel = 'Loading chart…',
  emptyLabel = 'No chart data available.',
  errorLabel = 'Could not load chart.',
  summary,
  keyboardHint = 'Use arrow keys to inspect data points.',
  announcement = '',
  before,
  after,
  children,
  className = '',
  'aria-label': ariaLabel = 'Flow chart',
  ...props
}) {
  const summaryId = useId();
  const hintId = useId();

  return (
    <div
      {...props}
      className={cn('relative flex w-full flex-col gap-3', className)}
      data-chart={name}
      data-slot="chart"
      data-status={status}
    >
      {summary ? (
        <p id={summaryId} className="sr-only">
          {summary}
        </p>
      ) : null}
      {before}
      <div className="relative w-full">
        {status === 'ready' ? (
          <div
            aria-describedby={[summary ? summaryId : null, hintId].filter(Boolean).join(' ') || undefined}
            aria-label={ariaLabel}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            role="group"
            tabIndex={0}
          >
            {children}
            <p id={hintId} className="mt-2 text-[11px] text-[var(--text-subtle)]">
              {keyboardHint}
            </p>
          </div>
        ) : (
          <div className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              {status === 'loading' ? loadingLabel : status === 'error' ? errorLabel : emptyLabel}
            </p>
            {status === 'error' && onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              >
                Retry
              </button>
            ) : null}
          </div>
        )}
      </div>
      {after}
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
