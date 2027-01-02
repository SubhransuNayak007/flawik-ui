import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

const DEFAULT_STEPS = [
  'Checked East Window Bench occupancy (2 cats asleep)',
  'Verified afternoon sunlight angle on Floor 2',
  'Matched quiet-hour acoustic rules for Folio 4B',
];

/**
 * KokonutAiReasoning — collapsible chain-of-thought reasoning block with source pills and final answer.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiReasoning({
  seconds = 3,
  steps = DEFAULT_STEPS,
  answer = 'East Window Bench 4B is the quietest sunlit spot right now.',
  sources = ['cat-index.md', 'floor-2-map.md'],
  className = '',
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className={`w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between text-left text-[12px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
          Thought for {seconds}s
        </span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="mt-2.5 space-y-1.5 border-l-2 border-[var(--border-strong)] pl-3 text-[12px] text-[var(--text-secondary)]">
          {steps.map((s, i) => (
            <div key={i}>{s}</div>
          ))}
        </div>
      )}

      <p className="mt-3 text-[13px] leading-relaxed text-[var(--text-primary)]">{answer}</p>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {sources.map((src) => (
          <span
            key={src}
            className="rounded-full border border-[var(--border)] bg-[var(--sunken)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]"
          >
            {src}
          </span>
        ))}
      </div>
    </div>
  );
}
