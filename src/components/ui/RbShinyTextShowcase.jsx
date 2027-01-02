import React, { useState } from 'react';
import RbShinyText from './RbShinyText';

const MODES = [
  { id: 'loop', label: 'Loop' },
  { id: 'hover', label: 'Hover' },
  { id: 'pointer', label: 'Pointer' },
];

export default function RbShinyTextShowcase() {
  const [mode, setMode] = useState('loop');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div className="flex h-[200px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[#0A0A0A] px-6">
          <RbShinyText
            text="Sunbeam Nap Edition"
            color="#525252"
            shineColor="#FFFFFF"
            speed={2.2}
            shineWidth={38}
            trigger={mode === 'hover' ? 'hover' : 'loop'}
            followPointer={mode === 'pointer'}
            className="text-center text-[clamp(1.6rem,4vw,2.5rem)] font-semibold tracking-[-0.02em]"
          />
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                mode === item.id
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
