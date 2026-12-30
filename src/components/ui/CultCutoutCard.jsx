import React from 'react';

/**
 * CultCutoutCard — ticket-style notched monochrome card displaying metadata cleanly.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultCutoutCard() {
  return (
    <div className="relative w-[300px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <span aria-hidden="true" className="absolute -left-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--sunken)]" />
      <span aria-hidden="true" className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-[var(--border)] bg-[var(--sunken)]" />
      <p className="text-[11px] font-semibold text-[var(--component-accent)]">Sunbeam pass</p>
      <h3 className="mt-1 text-[18px] font-semibold text-[var(--text-primary)]">East Sill Seat 04</h3>
      <div className="my-3.5 border-t border-dashed border-[var(--border-strong)]" />
      <div className="flex justify-between font-mono text-[12px] text-[var(--text-secondary)]">
        <span>08:15 AM</span>
        <span>MISO</span>
      </div>
    </div>
  );
}
