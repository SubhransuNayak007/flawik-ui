import React from 'react';
import CultSquiggleArrow from './CultSquiggleArrow';

export default function CultSquiggleArrowShowcase() {
  return (
    <div className="flex items-center justify-center gap-3 p-6">
      <span className="text-[13px] font-semibold text-[var(--text-primary)]">Look here</span>
      <CultSquiggleArrow />
      <span className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)]">
        Moon Cat
      </span>
    </div>
  );
}
