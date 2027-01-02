import React, { useState } from 'react';
import CultSvgShapes from './CultSvgShapes';

export default function CultSvgShapesShowcase() {
  const [variant, setVariant] = useState('orbit');

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6">
      <CultSvgShapes variant={variant} />
      <div className="flex gap-1.5">
        {['orbit', 'frames'].map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={variant === v}
            onClick={() => setVariant(v)}
            className={`rounded-lg border px-3 py-1 text-[11px] font-semibold capitalize focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              variant === v
                ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
            }`}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
