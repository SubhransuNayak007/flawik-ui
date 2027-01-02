import React, { useState } from 'react';

const OPTIONS = ['Morning', 'Noon', 'Evening'];

/**
 * CossGroup — attached horizontal or vertical button/text control group.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossGroup({ orientation = 'horizontal' }) {
  const [selected, setSelected] = useState('Morning');

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        role="group"
        aria-label="Feeding time"
        data-slot="group"
        data-orientation={orientation}
        className={`inline-flex overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] ${
          orientation === 'vertical' ? 'flex-col divide-y divide-[var(--border)]' : 'flex-row divide-x divide-[var(--border)]'
        }`}
      >
        <span
          data-slot="group-text"
          className="inline-flex items-center bg-[var(--elevated)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-secondary)]"
        >
          Feed
        </span>
        {OPTIONS.map((option) => {
          const isActive = selected === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelected(option)}
              className={`cursor-pointer px-3 py-1.5 text-[13px] font-semibold outline-none transition-colors focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--component-accent,#007AFF)] ${
                isActive
                  ? 'bg-[var(--component-accent-fill,#0071EB)] text-white'
                  : 'bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)]'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Selected window: {selected}
      </p>
    </div>
  );
}
