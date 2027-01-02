import React, { useRef } from 'react';
import FancyCursorAttractorAndGravity, {
  FancyCursorAttractorBody,
} from './FancyCursorAttractorAndGravity';

const CATS = [
  { name: 'Moon Cat', x: '25%', y: '25%', accent: true },
  { name: 'Miso', x: '70%', y: '28%' },
  { name: 'Nori', x: '35%', y: '70%' },
  { name: 'Yuzu', x: '68%', y: '72%' },
  { name: 'Soba', x: '50%', y: '20%' },
  { name: 'Mochi', x: '20%', y: '52%' },
];

export default function FancyCursorAttractorAndGravityShowcase() {
  const simRef = useRef(null);

  return (
    <div className="flex w-full max-w-[500px] flex-col items-center gap-4 px-4">
      <div className="relative h-[250px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <FancyCursorAttractorAndGravity ref={simRef} cursorFieldRadius={100} cursorStrength={0.4}>
          {CATS.map((cat) => (
            <FancyCursorAttractorBody key={cat.name} x={cat.x} y={cat.y}>
              <div
                className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold shadow-sm ${
                  cat.accent
                    ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                    : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)]'
                }`}
              >
                {cat.name}
              </div>
            </FancyCursorAttractorBody>
          ))}
        </FancyCursorAttractorAndGravity>
        <p className="pointer-events-none absolute right-4 bottom-3 text-[11px] text-[var(--text-subtle)]">
          Move cursor to scatter or drag pills
        </p>
      </div>

      <button
        type="button"
        onClick={() => simRef.current?.reset()}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Reset positions
      </button>
    </div>
  );
}
