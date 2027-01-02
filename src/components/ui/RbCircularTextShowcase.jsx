import React, { useState } from 'react';
import RbCircularText from './RbCircularText';

export default function RbCircularTextShowcase() {
  const [onHover, setOnHover] = useState('slow');

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-6 px-4">
      <div className="flex min-h-[210px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6">
        <RbCircularText text="FLAWIK * CATS * LIBRARY * " onHover={onHover} size={168} />
      </div>

      <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['slow', 'fast', 'pause'].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setOnHover(mode)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              onHover === mode
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Hover: {mode}
          </button>
        ))}
      </div>
    </div>
  );
}
