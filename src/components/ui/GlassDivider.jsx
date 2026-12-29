import React from 'react';

/**
 * GlassDivider — frosted specular hairline divider with optional inline label.
 * Adapted from liquefy-ui (MIT).
 */
export default function GlassDivider({ label, className = '' }) {
  return (
    <div className={`flex w-full items-center gap-3 ${className}`} role="separator">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--border-strong)] to-[var(--border-strong)]" />
      {label && (
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-3 py-0.5 text-[11.5px] font-semibold text-[var(--text-subtle)] backdrop-blur-lg">
          {label}
        </span>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--border-strong)] to-[var(--border-strong)]" />
    </div>
  );
}
