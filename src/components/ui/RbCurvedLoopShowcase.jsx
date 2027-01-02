import React, { useState } from 'react';
import RbCurvedLoop from './RbCurvedLoop';

export default function RbCurvedLoopShowcase() {
  const [curve, setCurve] = useState(38);

  return (
    <div className="flex w-full max-w-[540px] flex-col items-center gap-5 px-4">
      <div className="flex min-h-[140px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-4">
        <RbCurvedLoop curveHeight={curve} />
      </div>

      <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {[
          { label: 'Gentle arc', val: 22 },
          { label: 'Deep wave', val: 52 },
        ].map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => setCurve(opt.val)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              curve === opt.val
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
