import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';

const VIEWS = ['Overview', 'Conversions', 'Retention', 'Cats'];

export default function PivotSegmentBar() {
  const id = useId();
  const [active, setActive] = useState('Overview');

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        role="tablist"
        aria-label="Analytics pivot"
        className="inline-flex flex-wrap gap-1 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-1"
      >
        {VIEWS.map((view) => {
          const isActive = active === view;
          return (
            <button
              key={view}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(view)}
              className="relative rounded-xl px-4 py-1.5 text-[13px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
              style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
            >
              {isActive && (
                <motion.span
                  layoutId={`pivot-${id}`}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-xl bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{view}</span>
            </button>
          );
        })}
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Showing pivot: <span className="font-semibold text-[var(--component-accent,#007aff)]">{active}</span>
      </p>
    </div>
  );
}
