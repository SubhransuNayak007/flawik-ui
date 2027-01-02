import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_TABS = [
  { id: 'overview', label: 'Overview', content: 'Pure neutral chrome with a single blue active indicator.' },
  { id: 'specs', label: 'Specs', content: 'SF Pro Regular body copy paired with SF Pro Semibold labels.' },
  { id: 'notes', label: 'Notes', content: 'Copy-ready React 19 component with keyboard tab navigation.' },
];

/**
 * CultHaloTabs — halo-rimmed tab bar with spring-animated active pill and panel switcher.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloTabs({
  tabs = DEFAULT_TABS,
  defaultTab,
  className = '',
}) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id);
  const reduced = useReducedMotion();
  const current = tabs.find((t) => t.id === active) || tabs[0];

  return (
    <div className={`w-full max-w-[380px] ${className}`}>
      <div
        role="tablist"
        aria-label="Halo tabs"
        className="inline-flex w-full rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-1 shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007AFF)_10%,transparent)]"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(tab.id)}
              className={`relative flex-1 rounded-xl px-3 py-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                isActive
                  ? 'text-[var(--component-accent,#007AFF)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="cult-halo-tab-pill"
                  transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[var(--surface)] shadow-xs"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>
      {current && (
        <div
          role="tabpanel"
          className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[13px] text-[var(--text-secondary)]"
        >
          {current.content}
        </div>
      )}
    </div>
  );
}
