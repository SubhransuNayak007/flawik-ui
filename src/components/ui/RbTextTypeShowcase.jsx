import React, { useState } from 'react';
import RbTextType from './RbTextType';

export default function RbTextTypeShowcase() {
  const [speed, setSpeed] = useState('normal');
  const typingSpeed = speed === 'fast' ? 24 : 52;

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-6 px-4">
      <div className="flex min-h-[132px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 text-center">
        <RbTextType typingSpeed={typingSpeed} className="text-[20px]" />
      </div>

      <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['normal', 'fast'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSpeed(s)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              speed === s
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {s} cadence
          </button>
        ))}
      </div>
    </div>
  );
}
