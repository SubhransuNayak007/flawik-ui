import React from 'react';

/**
 * TwentyFirstErrorPage — minimal calm 404 error card returning cleanly home.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstErrorPage() {
  return (
    <div className="w-full max-w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center shadow-sm">
      <p className="font-mono text-[32px] font-semibold text-[var(--component-accent)]">404</p>
      <h3 className="mt-1 text-[16px] font-semibold text-[var(--text-primary)]">Page not found</h3>
      <p className="mt-1 text-[12px] text-[var(--text-secondary)]">The cat wandered off with this route.</p>
      <button type="button" className="mt-4 rounded-xl border border-[var(--border-strong)] bg-[var(--sunken)] px-4 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]">Return home</button>
    </div>
  );
}
