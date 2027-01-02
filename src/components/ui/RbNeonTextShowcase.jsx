import React, { useState } from 'react';
import RbNeonText from './RbNeonText';

export default function RbNeonTextShowcase() {
  const [on, setOn] = useState(true);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[520px] flex-col items-center gap-6">
        <div className="flex min-h-[180px] w-full items-center justify-center rounded-[24px] border border-[#262626] bg-[#0A0A0A] px-6 py-8">
          <RbNeonText
            text="PURR CLUB"
            on={on}
            flicker={0.5}
            faultyLetters={2}
            color="#4DA3FF"
            clickable
          />
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {[
            { label: 'Power on', value: true },
            { label: 'Power off', value: false },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setOn(opt.value)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                on === opt.value
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
