import React, { useState } from 'react';
import FancyMarqueeAlongSvgPath from './FancyMarqueeAlongSvgPath';

const PATH = 'M 30 95 C 90 15, 230 175, 290 95';
const ITEMS = ['Moon Cat', 'Vase', 'SF Pro', 'Tokens'];

export default function FancyMarqueeAlongSvgPathShowcase() {
  const [direction, setDirection] = useState('normal');

  return (
    <div className="flex w-full max-w-[500px] flex-col items-center gap-4 px-4">
      <div className="flex h-[220px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="relative h-[160px] w-[320px]">
          <FancyMarqueeAlongSvgPath
            path={PATH}
            viewBox="0 0 320 160"
            width={320}
            height={160}
            baseVelocity={10}
            direction={direction}
            repeat={2}
            slowdownOnHover
          >
            {ITEMS.map((label, i) => (
              <div
                key={label}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold shadow-sm ${
                  i === 0
                    ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                    : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)]'
                }`}
              >
                {label}
              </div>
            ))}
          </FancyMarqueeAlongSvgPath>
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
