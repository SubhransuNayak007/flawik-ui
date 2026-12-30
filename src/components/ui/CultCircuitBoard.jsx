import React from 'react';

/**
 * CultCircuitBoard — geometric monochrome SVG circuit trace pattern backdrop.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultCircuitBoard() {
  return (
    <div className="relative flex h-44 w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <svg aria-hidden="true" viewBox="0 0 340 176" className="absolute inset-0 h-full w-full text-[var(--border-strong)]">
        <path d="M0 40 H90 L110 60 H200 L220 40 H340" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M0 130 H70 L95 105 H235 L260 130 H340" fill="none" stroke="var(--component-accent)" strokeOpacity="0.45" strokeWidth="1.4" />
        <circle cx="90" cy="40" r="3" fill="currentColor" />
        <circle cx="220" cy="40" r="3" fill="currentColor" />
        <circle cx="95" cy="105" r="3.5" fill="var(--component-accent)" />
        <circle cx="235" cy="105" r="3.5" fill="var(--component-accent)" />
      </svg>
      <span className="relative z-10 rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 px-3.5 py-1.5 text-[14px] font-semibold text-[var(--text-primary)] backdrop-blur-xs">
        Circuit Grid
      </span>
    </div>
  );
}
