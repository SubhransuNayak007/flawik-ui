import { useState } from 'react';
import SmoothAiCore from './SmoothAiCore';

const STATES = ['idle', 'listening', 'thinking', 'streaming', 'done', 'error'];

export default function SmoothAiCoreShowcase() {
  const [state, setState] = useState('thinking');

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <SmoothAiCore state={state} />
      <div className="flex flex-wrap justify-center gap-1.5">
        {STATES.map((s) => (
          <button
            className={`cursor-pointer rounded-full border px-2.5 py-1 text-xs font-semibold capitalize outline-none transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              state === s
                ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
            key={s}
            onClick={() => setState(s)}
            type="button"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
