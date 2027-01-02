import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * CossSpinner — minimal monochrome loading spinner with status role.
 * Adapted from cosscom/ui (MIT).
 */
export function Spinner({ className = '', label = 'Loading', ...props }) {
  return (
    <Loader2
      role="status"
      aria-label={label}
      data-slot="spinner"
      className={`h-4 w-4 animate-spin text-[var(--text-primary)] motion-reduce:animate-none ${className}`}
      {...props}
    />
  );
}

export default function CossSpinner({ label = 'Loading library catalog' }) {
  return (
    <div className="inline-flex items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text-primary)]">
      <Spinner label={label} className="text-[var(--component-accent,#007AFF)]" />
      <span>{label}</span>
    </div>
  );
}
