import React from 'react';

/**
 * CossFieldset — semantic grouped form section with legend, label, and helper copy.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossFieldset() {
  return (
    <fieldset className="w-full max-w-[300px] space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <legend className="px-1 text-[12px] font-semibold text-[var(--text-primary)]">Profile details</legend>
      <div>
        <label htmlFor="coss-cat-name" className="block text-[12px] font-medium text-[var(--text-secondary)]">Cat name</label>
        <input id="coss-cat-name" defaultValue="Miso" className="mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-1.5 text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--component-accent)]" />
      </div>
      <p className="text-[11px] text-[var(--text-subtle)]">Displayed across windowsill schedules.</p>
    </fieldset>
  );
}
