import React, { useState } from 'react';
import FancyFloat from './FancyFloat';

export default function FancyFloatShowcase() {
  const [speed, setSpeed] = useState(0.7);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex h-[220px] w-full items-center justify-center gap-6 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] [perspective:800px]">
        <FancyFloat speed={speed} timeOffset={0} amplitude={[6, 12, 8]}>
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-2 shadow-sm">
            <img
              src="/images/cats/moon-cat.jpg"
              alt="Floating moon cat"
              className="h-24 w-24 rounded-xl object-cover grayscale"
            />
          </div>
        </FancyFloat>

        <FancyFloat speed={speed} timeOffset={2.2} amplitude={[8, 14, 10]}>
          <div className="rounded-2xl border border-[var(--component-accent,#007aff)] bg-[var(--surface)] px-4 py-3 shadow-sm">
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">Zero-G Nap</p>
            <p className="text-[11px] text-[var(--component-accent,#007aff)]">6-axis sine drift</p>
          </div>
        </FancyFloat>
      </div>

      <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {[
          { label: 'Calm', val: 0.4 },
          { label: 'Medium', val: 0.7 },
          { label: 'Brisk', val: 1.4 },
        ].map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => setSpeed(opt.val)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              speed === opt.val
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
