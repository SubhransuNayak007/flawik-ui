import React, { useRef, useState } from 'react';
import FancyTextCursorProximity from './FancyTextCursorProximity';

export default function FancyTextCursorProximityShowcase() {
  const containerRef = useRef(null);
  const [falloff, setFalloff] = useState('gaussian');

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div
        ref={containerRef}
        className="flex min-h-[160px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8"
      >
        <FancyTextCursorProximity
          containerRef={containerRef}
          radius={90}
          falloff={falloff}
          styles={{
            y: { from: 0, to: -10 },
            opacity: { from: 0.45, to: 1 },
          }}
          className="text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
        >
          Moon Cat Watch
        </FancyTextCursorProximity>
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
          Move cursor near letters to lift and brighten
        </p>
      </div>

      <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['linear', 'exponential', 'gaussian'].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setFalloff(mode)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              falloff === mode
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}
