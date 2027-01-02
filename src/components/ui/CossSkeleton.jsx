import React from 'react';

/**
 * CossSkeleton — neutral pulse placeholder blocks for loading library entries.
 * Adapted from cosscom/ui (MIT).
 */
export function Skeleton({ className = '', ...props }) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-[var(--sunken)] motion-reduce:animate-none ${className}`}
      {...props}
    />
  );
}

export default function CossSkeleton({ label = 'Loading cat card' }) {
  return (
    <div
      role="status"
      aria-label={label}
      className="flex w-full max-w-[300px] items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
    >
      <Skeleton className="h-11 w-11 shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3.5 w-3/5" />
        <Skeleton className="h-3 w-4/5" />
      </div>
      <span className="sr-only">{label}</span>
    </div>
  );
}
