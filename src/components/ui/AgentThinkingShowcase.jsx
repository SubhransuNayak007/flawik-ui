import React, { useState } from 'react';
import AgentThinking from './AgentThinking';

const VARIANTS = [
  { id: 'wave', label: 'Wave', phrase: 'Counting salmon treats' },
  { id: 'spin', label: 'Spin', phrase: 'Checking the sunny rug' },
  { id: 'stars', label: 'Stars', phrase: 'Tracing a laser dot' },
  { id: 'infinity', label: 'Infinity', phrase: 'Listening for the can opener' },
];

export default function AgentThinkingShowcase() {
  const [variant, setVariant] = useState('wave');
  const [accent, setAccent] = useState(false);
  const current = VARIANTS.find((v) => v.id === variant) || VARIANTS[0];

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-6 px-4">
      <div className="flex min-h-[112px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <AgentThinking key={variant} variant={variant} label={current.phrase} accent={accent} />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {VARIANTS.map((v) => {
            const active = v.id === variant;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setVariant(v.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] transition-colors ${
                  active
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setAccent((a) => !a)}
          aria-pressed={accent}
          className={`cursor-pointer rounded-xl border px-3 py-1.5 text-[12px] font-medium transition-colors ${
            accent
              ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] text-[var(--component-accent,#007aff)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Blue accent
        </button>
      </div>
    </div>
  );
}
