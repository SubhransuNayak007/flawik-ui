import React from 'react';

/**
 * SafariMockup — minimalist monochrome browser window chrome with address bar.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function SafariMockup({ url = 'flawik.ui/styles', children, className = '' }) {
  return (
    <div className={`w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-md ${className}`}>
      <div className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--sunken)] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-neutral-400/70" />
        </div>
        <div className="flex-1 truncate rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-center text-[11px] font-mono text-[var(--text-secondary)]">
          {url}
        </div>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}
