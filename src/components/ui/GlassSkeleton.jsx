import React from 'react';

/**
 * GlassSkeleton — frosted liquid glass loading skeleton placeholder with
 * reduced-motion safe subtle pulse.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassSkeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full max-w-[340px] rounded-[26px] border border-[var(--border)] bg-[var(--surface)]/75 p-5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 shrink-0 rounded-full bg-[var(--elevated)] animate-pulse motion-reduce:animate-none" />
        <div className="flex flex-1 flex-col gap-2">
          <div className="h-3.5 w-2/3 rounded-full bg-[var(--elevated)] animate-pulse motion-reduce:animate-none" />
          <div className="h-3 w-1/2 rounded-full bg-[var(--sunken)] animate-pulse motion-reduce:animate-none" />
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2.5">
        <div className="h-3 w-full rounded-full bg-[var(--elevated)] animate-pulse motion-reduce:animate-none" />
        <div className="h-3 w-5/6 rounded-full bg-[var(--sunken)] animate-pulse motion-reduce:animate-none" />
        <div className="h-24 w-full rounded-2xl bg-[var(--sunken)] animate-pulse motion-reduce:animate-none" />
      </div>
    </div>
  );
}
