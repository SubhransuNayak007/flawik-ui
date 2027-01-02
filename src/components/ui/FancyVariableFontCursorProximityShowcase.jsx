import React, { useRef, useState } from 'react';
import FancyVariableFontCursorProximity from './FancyVariableFontCursorProximity';

export default function FancyVariableFontCursorProximityShowcase() {
  const containerRef = useRef(null);
  const [falloff, setFalloff] = useState('gaussian');

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div
        ref={containerRef}
        className="flex min-h-[160px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8"
      >
        <FancyVariableFontCursorProximity
          containerRef={containerRef}
          radius={90}
          falloff={falloff}
          fromFontVariationSettings="'wght' 300"
          toFontVariationSettings="'wght' 900"
          className="text-[30px] tracking-[-0.03em] text-[var(--text-primary)]"
        >
          Cats in Sunlight
        </FancyVariableFontCursorProximity>
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
          Move cursor near letters to thicken strokes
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
