import React, { useState } from 'react';
import RbEchoText from './RbEchoText';

export default function RbEchoTextShowcase() {
  const [trail, setTrail] = useState('auto');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[520px] flex-col items-center gap-6">
        <div className="flex min-h-[180px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-10">
          <RbEchoText
            key={trail}
            text="Soft Paws"
            trail={trail}
            echoes={10}
            offset={28}
            tint="var(--component-accent, #007AFF)"
          />
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {['auto', 'pointer'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTrail(t)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                trail === t
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
