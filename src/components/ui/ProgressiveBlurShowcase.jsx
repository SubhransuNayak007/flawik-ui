import React from 'react';
import ProgressiveBlur from './ProgressiveBlur';

export default function ProgressiveBlurShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative h-56 w-full max-w-[320px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div className="h-full overflow-y-auto p-4 pb-20 text-[13px] leading-relaxed text-[var(--text-primary)]">
          <p className="font-semibold">Afternoon log</p>
          <p className="mt-2 text-[var(--text-secondary)]">08:10 Inspected east windowsill for warm patches.</p>
          <p className="mt-2 text-[var(--text-secondary)]">09:40 Supervised keyboard typing from arm rest.</p>
          <p className="mt-2 text-[var(--text-secondary)]">11:15 Brief sprint down the hallway after shadow.</p>
          <p className="mt-2 text-[var(--text-secondary)]">13:00 Extended curl on folded wool sweater.</p>
          <p className="mt-2 text-[var(--text-secondary)]">15:30 Requested salmon treat inspection.</p>
          <p className="mt-2 text-[var(--text-secondary)]">17:00 Returned to window bench for dusk watch.</p>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20">
          <ProgressiveBlur className="h-full w-full" layers={5} direction="bottom" />
        </div>
        <span className="pointer-events-none absolute bottom-3 left-4 text-[12px] font-semibold text-[var(--text-primary)]">
          Scroll to preview edge blur
        </span>
      </div>
    </div>
  );
}
