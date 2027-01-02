import React, { useRef } from 'react';
import FancyVariableFontAndCursor from './FancyVariableFontAndCursor';

export default function FancyVariableFontAndCursorShowcase() {
  const containerRef = useRef(null);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center px-4">
      <div
        ref={containerRef}
        className="flex min-h-[160px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8"
      >
        <FancyVariableFontAndCursor
          containerRef={containerRef}
          fontVariationMapping={{
            x: { name: 'wght', min: 200, max: 900 },
            y: { name: 'opsz', min: 14, max: 32 },
          }}
          className="text-[32px] tracking-[-0.03em] text-[var(--text-primary)]"
        >
          Variable Weight
        </FancyVariableFontAndCursor>
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
          Move cursor horizontally to vary font weight
        </p>
      </div>
    </div>
  );
}
