import React, { useState } from 'react';
import FancySimpleMarquee from './FancySimpleMarquee';

const ITEMS = ['SF Pro', 'Monochrome', 'Blue Accent', 'Physics', 'Zero Deps', 'Flawik'];

export default function FancySimpleMarqueeShowcase() {
  const [direction, setDirection] = useState('left');

  return (
    <div className="flex w-full max-w-[540px] flex-col items-center gap-4 px-4">
      <div className="w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] py-8">
        <FancySimpleMarquee direction={direction} baseVelocity={7} slowdownOnHover draggable>
          <div className="flex items-center gap-3 pr-3">
            {ITEMS.map((item, i) => (
              <span
                key={item}
                className={`rounded-full border px-4 py-1.5 text-[13px] font-semibold ${
                  i === 2
                    ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                    : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)]'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </FancySimpleMarquee>
      </div>

      <button
        type="button"
        onClick={() => setDirection((d) => (d === 'left' ? 'right' : 'left'))}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Direction: {direction === 'left' ? 'Left' : 'Right'}
      </button>
    </div>
  );
}
