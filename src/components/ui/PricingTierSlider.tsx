import React, { useState } from 'react';

const TIERS = [
  { name: 'Shelf 1', seats: 'Up to 25 components', note: 'Best for single-page prototypes' },
  { name: 'Shelf 2', seats: 'Up to 100 components', note: 'Ideal for growing design systems' },
  { name: 'Shelf 3', seats: 'Up to 500 components', note: 'Full multi-surface product kit' },
  { name: 'Archive', seats: 'All 1,041 components', note: 'Complete Flawik component catalog' },
];

export default function PricingTierSlider() {
  const [step, setStep] = useState(2);
  const current = TIERS[step];

  return (
    <div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
            Tier {step + 1} of {TIERS.length}
          </span>
          <h4 className="mt-1 text-[24px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">
            {current.name}
          </h4>
        </div>
        <span className="rounded-full bg-[var(--sunken)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
          Open MIT
        </span>
      </div>

      <p className="mt-2 text-[14px] font-semibold text-[var(--text-primary)]">{current.seats}</p>
      <p className="text-[12px] text-[var(--text-secondary)]">{current.note}</p>

      <div className="mt-6">
        <input
          type="range"
          min={0}
          max={TIERS.length - 1}
          step={1}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          aria-label="Select library tier"
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[var(--sunken)] accent-[var(--component-accent,#007aff)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        />
        <div className="mt-2 flex justify-between text-[11px] text-[var(--text-subtle)]">
          {TIERS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setStep(i)}
              className={`outline-none ${i === step ? 'font-semibold text-[var(--text-primary)]' : ''}`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
