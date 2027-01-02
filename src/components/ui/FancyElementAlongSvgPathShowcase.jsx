import React, { useState } from 'react';
import FancyElementAlongSvgPath, { FancyElementAlongSvgPathItem } from './FancyElementAlongSvgPath';

const PATH = 'M 24 90 C 90 16, 230 16, 296 90';

export default function FancyElementAlongSvgPathShowcase() {
  const [direction, setDirection] = useState('normal');

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex h-[200px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="relative h-[140px] w-[320px]">
          <FancyElementAlongSvgPath
            path={PATH}
            viewBox="0 0 320 140"
            width={320}
            height={140}
            showPath
            direction={direction}
            duration={4}
          >
            <FancyElementAlongSvgPathItem>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-[11px] font-semibold text-white shadow-sm">
                1
              </div>
            </FancyElementAlongSvgPathItem>
          </FancyElementAlongSvgPath>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setDirection((d) => (d === 'normal' ? 'reverse' : 'normal'))}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Direction: {direction === 'normal' ? 'Forward' : 'Reverse'}
      </button>
    </div>
  );
}
