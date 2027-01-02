import React, { useState } from 'react';
import RbFuzzyText from './RbFuzzyText';

export default function RbFuzzyTextShowcase() {
  const [intensity, setIntensity] = useState(0.25);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-5 px-4">
      <div className="w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-4 py-4">
        <RbFuzzyText text="CATNIP" intensity={intensity} />
      </div>

      <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {[
          { label: 'Calm', val: 0.12 },
          { label: 'Static', val: 0.42 },
        ].map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => setIntensity(opt.val)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              intensity === opt.val
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
