import React, { useState } from 'react';
import RbTextLoop from './RbTextLoop';

const SHAPES = ['wave', 'circle', 'infinity', 'arch'];

export default function RbTextLoopShowcase() {
  const [shape, setShape] = useState('wave');
  const [ribbon, setRibbon] = useState(true);

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div className="flex h-[220px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]">
          <RbTextLoop
            text="Flawik Cats"
            shape={shape}
            ribbon={ribbon}
            ribbonColor="#0071EB"
            ribbonWidth={76}
            fontSize={42}
            speed={85}
            pauseOnHover
            draggable
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
            {SHAPES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setShape(item)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                  shape === item
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRibbon((v) => !v)}
            className={`cursor-pointer rounded-xl border border-[var(--border)] px-3 py-1.5 text-[12px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              ribbon
                ? 'bg-[var(--component-accent-fill,#0071EB)] font-semibold text-[#FFFFFF]'
                : 'bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)]'
            }`}
          >
            {ribbon ? 'Ribbon on' : 'Ribbon off'}
          </button>
        </div>
      </div>
    </div>
  );
}
