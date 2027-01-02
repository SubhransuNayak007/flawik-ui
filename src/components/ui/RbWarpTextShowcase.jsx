import React, { useState } from 'react';
import RbWarpText from './RbWarpText';

const LENSES = ['bulge', 'pinch', 'swirl'];

export default function RbWarpTextShowcase() {
  const [lens, setLens] = useState('bulge');

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-6">
      <div className="flex w-full max-w-[560px] flex-col items-center gap-4">
        <div className="relative h-[220px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]">
          <RbWarpText
            text={'SOFT\nPURR'}
            lens={lens}
            warpStrength={0.09}
            pointerStrength={0.48}
            refraction={0.016}
            chromatic={0}
            ripple
            clickRipple
            fontSize="clamp(2.5rem, 6vw, 4.75rem)"
          />
        </div>

        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {LENSES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLens(item)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                lens === item
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
