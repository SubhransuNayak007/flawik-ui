import React, { useRef, useState } from 'react';
import FancyScreensaver from './FancyScreensaver';

export default function FancyScreensaverShowcase() {
  const containerRef = useRef(null);
  const [speed, setSpeed] = useState(2.2);

  return (
    <div className="flex w-full max-w-[500px] flex-col items-center gap-4 px-4">
      <div
        ref={containerRef}
        className="relative h-[240px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]"
      >
        <FancyScreensaver containerRef={containerRef} speed={speed} startPosition={{ x: 20, y: 25 }}>
          <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--component-accent,#007aff)] bg-[var(--elevated)] px-3.5 py-2 shadow-sm">
            <img
              src="/images/cats/moon-cat.jpg"
              alt="Moon cat"
              className="h-8 w-8 rounded-lg object-cover grayscale"
            />
            <span className="text-[13px] font-semibold text-[var(--text-primary)]">Flawik</span>
          </div>
        </FancyScreensaver>
      </div>

      <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {[
          { label: 'Slow', val: 1.4 },
          { label: 'Normal', val: 2.2 },
          { label: 'Fast', val: 3.8 },
        ].map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => setSpeed(opt.val)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              speed === opt.val
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
