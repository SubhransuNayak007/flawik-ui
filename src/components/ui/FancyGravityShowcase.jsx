import React, { useRef } from 'react';
import FancyGravity, { FancyGravityBody } from './FancyGravity';

const TAGS = [
  { label: 'Flawik', x: '22%', y: '18%', angle: -8, accent: true },
  { label: 'Moon Cat', x: '48%', y: '14%', angle: 6 },
  { label: 'SF Pro', x: '72%', y: '22%', angle: -4 },
  { label: 'Tokens', x: '32%', y: '34%', angle: 10 },
  { label: 'Motion', x: '60%', y: '32%', angle: -12 },
];

export default function FancyGravityShowcase() {
  const gravityRef = useRef(null);

  return (
    <div className="flex w-full max-w-[500px] flex-col items-center gap-4 px-4">
      <div className="relative h-[240px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <FancyGravity ref={gravityRef} gravity={{ x: 0, y: 0.38 }}>
          {TAGS.map((tag) => (
            <FancyGravityBody key={tag.label} x={tag.x} y={tag.y} angle={tag.angle}>
              <div
                className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold shadow-sm ${
                  tag.accent
                    ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                    : 'border-[var(--border)] bg-[var(--elevated)] text-[var(--text-primary)]'
                }`}
              >
                {tag.label}
              </div>
            </FancyGravityBody>
          ))}
        </FancyGravity>
      </div>

      <button
        type="button"
        onClick={() => gravityRef.current?.reset()}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Drop again
      </button>
    </div>
  );
}
