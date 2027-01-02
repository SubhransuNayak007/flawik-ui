import React, { useState } from 'react';
import CossProgress from './CossProgress';

export default function CossProgressShowcase() {
  const [value, setValue] = useState(64);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-[320px] flex-col gap-4">
        <CossProgress value={value} label="Indexing cat library" />
        <div className="flex items-center justify-center gap-2">
          {[20, 64, 100].map((step) => (
            <button
              key={step}
              type="button"
              onClick={() => setValue(step)}
              className={`h-7 cursor-pointer rounded-md border px-2.5 text-[12px] font-semibold transition-[background-color,border-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                value === step
                  ? 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
                  : 'border-[var(--border)] bg-transparent text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
              }`}
            >
              {step}%
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
