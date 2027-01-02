import React, { useState } from 'react';
import CultBgMedia from './CultBgMedia';

export default function CultBgMediaShowcase() {
  const [overlay, setOverlay] = useState('dark');

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-3 p-4">
      <CultBgMedia
        src="/images/cats/moon-cat.jpg"
        alt="Moon cat portrait"
        overlay={overlay}
        className="h-[240px]"
      >
        <div className="flex h-full flex-col justify-end p-5">
          <p className={`text-[15px] font-semibold ${overlay === 'light' ? 'text-[var(--text-primary)]' : 'text-white'}`}>
            Nocturnal Cat Study
          </p>
          <p className={`text-[12px] ${overlay === 'light' ? 'text-[var(--text-secondary)]' : 'text-white/80'}`}>
            Scrim: {overlay}
          </p>
        </div>
      </CultBgMedia>
      <div className="flex items-center justify-center gap-1.5">
        {['none', 'light', 'dark'].map((mode) => (
          <button
            key={mode}
            type="button"
            aria-pressed={overlay === mode}
            onClick={() => setOverlay(mode)}
            className={`rounded-lg border px-3 py-1 text-[12px] font-semibold capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              overlay === mode
                ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}
