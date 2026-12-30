import React, { useState } from 'react';
import { Check } from 'lucide-react';

const MODELS = [
  { id: 'fast', name: 'Swift Mini', note: 'Lowest latency' },
  { id: 'balanced', name: 'Studio Core', note: 'Balanced reasoning' },
  { id: 'deep', name: 'Deep Thinker', note: 'Longest context' },
];

/**
 * KokonutAiModelSelector — crisp radio menu card switching active AI model tiers.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiModelSelector() {
  const [selected, setSelected] = useState('balanced');
  return (
    <div className="w-full max-w-[290px] space-y-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-sm">
      {MODELS.map((m) => {
        const active = selected === m.id;
        return (
          <button
            key={m.id}
            type="button"
            aria-pressed={active}
            onClick={() => setSelected(m.id)}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              active ? 'bg-[var(--component-accent)]/12' : 'hover:bg-[var(--sunken)]'
            }`}
          >
            <div>
              <p className={`text-[13px] font-semibold ${active ? 'text-[var(--component-accent)]' : 'text-[var(--text-primary)]'}`}>{m.name}</p>
              <p className="text-[11px] text-[var(--text-secondary)]">{m.note}</p>
            </div>
            {active && <Check className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}
