import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const PAGES = [
  { title: 'Step 1 of 3', body: 'Choose your preferred sunlit room for morning naps.' },
  { title: 'Step 2 of 3', body: 'Set salmon treat reminders for late afternoon.' },
  { title: 'Step 3 of 3', body: 'All set — enjoy calm monochrome telemetry.' },
];

/**
 * KiboDialogStack — inline multi-step dialog card stepping smoothly between screens.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboDialogStack() {
  const [idx, setIdx] = useState(0);
  const page = PAGES[idx];

  return (
    <div className="w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-lg">
      <p className="text-[12px] font-semibold text-[var(--component-accent)]">{page.title}</p>
      <p className="mt-2 min-h-[44px] text-[14px] leading-relaxed text-[var(--text-primary)]">{page.body}</p>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[12px] font-semibold text-[var(--text-secondary)] disabled:opacity-35 hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back
        </button>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % PAGES.length)}
          className="inline-flex items-center gap-1 rounded-lg bg-[var(--component-accent-fill)] px-3 py-1 text-[12px] font-semibold text-white"
        >
          {idx === PAGES.length - 1 ? 'Done' : 'Next'}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
