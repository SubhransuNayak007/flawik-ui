import React from 'react';
import CultBaseTooltip from './CultBaseTooltip';

export default function CultBaseTooltipShowcase() {
  return (
    <div className="flex h-[160px] items-center justify-center gap-4 p-6">
      <CultBaseTooltip content="Verified tabby specimen" side="top">
        <button
          type="button"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Hover or focus me
        </button>
      </CultBaseTooltip>
    </div>
  );
}
