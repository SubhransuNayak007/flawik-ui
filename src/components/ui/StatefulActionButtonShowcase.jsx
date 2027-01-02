import React, { useState } from 'react';
import StatefulActionButton from './StatefulActionButton';

export default function StatefulActionButtonShowcase() {
  const [outcome, setOutcome] = useState('success');

  return (
    <div className="flex flex-col items-center gap-5 px-4 py-6">
      <StatefulActionButton simulateOutcome={outcome} />
      <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1 text-[12px] font-semibold">
        {['success', 'error'].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setOutcome(mode)}
            className={`rounded-full px-3 py-1 capitalize outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              outcome === mode
                ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Simulate {mode}
          </button>
        ))}
      </div>
    </div>
  );
}
