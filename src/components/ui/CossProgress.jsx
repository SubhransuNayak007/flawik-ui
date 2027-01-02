import React, { useId } from 'react';

/**
 * CossProgress — accessible progress bar with label, formatted value, and GPU scaleX indicator.
 * Adapted from cosscom/ui (MIT).
 */
export function ProgressLabel({ className = '', children, ...props }) {
  return (
    <span
      data-slot="progress-label"
      className={`text-[13px] font-semibold text-[var(--text-primary)] ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

export function ProgressValue({ className = '', children, ...props }) {
  return (
    <span
      data-slot="progress-value"
      className={`text-[13px] tabular-nums text-[var(--text-secondary)] ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

export function ProgressTrack({ className = '', children, ...props }) {
  return (
    <div
      data-slot="progress-track"
      className={`block h-1.5 w-full overflow-hidden rounded-full bg-[var(--sunken)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function ProgressIndicator({ value = 0, max = 100, className = '' }) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  return (
    <div
      data-slot="progress-indicator"
      className={`h-full w-full origin-left rounded-full bg-[var(--component-accent,#007AFF)] transition-transform duration-300 motion-reduce:transition-none ${className}`}
      style={{ transform: `scaleX(${ratio})` }}
    />
  );
}

export default function CossProgress({
  label = 'Indexing cat library',
  value = 68,
  max = 100,
  showValue = true,
  className = '',
}) {
  const labelId = useId();
  const clamped = Math.max(0, Math.min(max, value));
  const percent = max > 0 ? Math.round((clamped / max) * 100) : 0;

  return (
    <div
      data-slot="progress"
      role="progressbar"
      aria-labelledby={labelId}
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={max}
      className={`flex w-full max-w-[320px] flex-col gap-2 ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <ProgressLabel id={labelId}>{label}</ProgressLabel>
        {showValue && <ProgressValue>{percent}%</ProgressValue>}
      </div>
      <ProgressTrack>
        <ProgressIndicator value={clamped} max={max} />
      </ProgressTrack>
    </div>
  );
}
