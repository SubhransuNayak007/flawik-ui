import React from 'react';

/**
 * CossScrollArea — bounded scrollable list pane framed with crisp sticky header.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossScrollArea() {
  return (
    <div className="w-full max-w-[280px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="border-b border-[var(--border)] bg-[var(--sunken)] px-4 py-2 text-[12px] font-semibold text-[var(--text-primary)]">Recent logs</div>
      <div className="max-h-36 divide-y divide-[var(--border)] overflow-y-auto px-4 text-[12px] text-[var(--text-secondary)]">
        {['08:00 East sill', '09:30 Water bowl', '11:00 Bookshelf scan', '13:15 Wool blanket', '15:45 Salmon snack', '18:00 Dusk watch'].map((row) => (
          <div key={row} className="py-2.5">{row}</div>
        ))}
      </div>
    </div>
  );
}
