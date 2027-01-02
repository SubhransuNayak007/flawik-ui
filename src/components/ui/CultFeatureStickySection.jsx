import React, { useState } from 'react';

const ITEMS = [
  {
    id: 'catalog',
    title: '01 · Feline Catalog',
    desc: 'Structured index of cat portraits, coat notes, and quiet shelf times.',
    image: '/images/cats/moon-cat.jpg',
  },
  {
    id: 'vessels',
    title: '02 · Ceramic Vessels',
    desc: 'Monochrome architectural studies paired with clean hairline borders.',
    image: '/images/arch/vase.jpg',
  },
  {
    id: 'tokens',
    title: '03 · Neutral Tokens',
    desc: 'Pure grey ramp with a single #007AFF blue reserved for active focus.',
    image: '/images/cats/moon-cat.jpg',
  },
];

/**
 * CultFeatureStickySection — interactive two-column sticky feature selector with synchronized preview.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultFeatureStickySection({
  items = ITEMS,
  className = '',
}) {
  const [active, setActive] = useState(0);
  const current = items[active] || items[0];

  return (
    <div
      className={`grid w-full max-w-[600px] gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 md:grid-cols-2 ${className}`}
    >
      <div className="flex flex-col gap-2">
        {items.map((item, i) => {
          const isSelected = i === active;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActive(i)}
              className={`rounded-2xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                isSelected
                  ? 'border-[var(--component-accent,#007AFF)] bg-[var(--elevated)]'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--elevated)]'
              }`}
            >
              <p
                className={`text-[13px] font-semibold ${
                  isSelected ? 'text-[var(--component-accent,#007AFF)]' : 'text-[var(--text-primary)]'
                }`}
              >
                {item.title}
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                {item.desc}
              </p>
            </button>
          );
        })}
      </div>

      <div className="relative min-h-[220px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--sunken)]">
        <img
          src={current.image}
          alt={current.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3.5 text-white">
          <p className="text-[12.5px] font-semibold">{current.title}</p>
        </div>
      </div>
    </div>
  );
}
