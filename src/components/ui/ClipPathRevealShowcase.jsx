import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import ClipPathReveal from './ClipPathReveal';

const PRESETS = [
  { id: 'iris', label: 'Iris' },
  { id: 'diagonal', label: 'Diagonal' },
  { id: 'split', label: 'Split' },
  { id: 'slide', label: 'Slide' },
];

export default function ClipPathRevealShowcase() {
  const [preset, setPreset] = useState('iris');
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-5 px-4">
      <div className="w-full overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--sunken)] p-2">
        <ClipPathReveal preset={preset} replayKey={replayKey}>
          <div className="flex h-[180px] flex-col items-center justify-center rounded-[20px] border border-[var(--border)] bg-[var(--surface)] px-6 text-center">
            <p className="text-[22px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
              Geometric reveal
            </p>
            <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
              Hardware-friendly clip-path masks with crisp ease-out timing.
            </p>
          </div>
        </ClipPathReveal>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {PRESETS.map((p) => {
            const active = p.id === preset;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPreset(p.id);
                  setReplayKey((k) => k + 1);
                }}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] transition-colors ${
                  active
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          aria-label="Replay reveal"
          className="grid h-8 w-8 cursor-pointer place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
