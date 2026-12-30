import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

const PROMPTS = [
  'Summarize nap timings',
  'Convert tokens to Tailwind',
  'Audit focus rings',
  'Draft cat sitter note',
];

/**
 * KokonutAiSuggestions — quick prompt starter chips filling an inline preview readout.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiSuggestions() {
  const [selected, setSelected] = useState(PROMPTS[0]);
  return (
    <div className="flex w-full max-w-[360px] flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {PROMPTS.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={selected === p}
            onClick={() => setSelected(p)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              selected === p
                ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/12 text-[var(--component-accent)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            {p}
          </button>
        ))}
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">Queued: <span className="font-semibold text-[var(--text-primary)]">{selected}</span></p>
    </div>
  );
}
