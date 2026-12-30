import React, { useState } from 'react';

const ITEMS = [
  { id: 'react', label: 'React 19', content: 'Pure JSX components with zero framework lock-in.' },
  { id: 'tailwind', label: 'Tailwind v4', content: 'Tokens bind cleanly to CSS custom properties.' },
  { id: 'motion', label: 'Motion', content: 'Spring animations honoring reduced-motion automatically.' },
];

/**
 * FumaTabs — understated documentation underline tab switcher.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaTabs() {
  const [id, setId] = useState('react');
  const current = ITEMS.find((x) => x.id === id);

  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex border-b border-[var(--border)] px-3">
        {ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === id}
            onClick={() => setId(item.id)}
            className={`border-b-2 px-3 py-2.5 text-[12px] font-semibold transition-colors ${
              item.id === id
                ? 'border-[var(--component-accent)] text-[var(--component-accent)]'
                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="p-4 text-[13px] leading-relaxed text-[var(--text-secondary)]">{current?.content}</p>
    </div>
  );
}
