import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';

const LINKS = ['Overview', 'Tokens', 'Buttons', 'Cards', 'Motion', 'Cat Index'];

export default function LineIndicatorSidebar() {
  const layoutId = useId();
  const [active, setActive] = useState('Motion');

  return (
    <nav
      aria-label="Section sidebar"
      className="w-full max-w-[220px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
    >
      <p className="mb-3 px-3 text-[11px] font-semibold text-[var(--text-subtle)]">On this page</p>
      <div className="relative flex flex-col border-l border-[var(--border)]">
        {LINKS.map((label) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              type="button"
              aria-current={isActive ? 'location' : undefined}
              onClick={() => setActive(label)}
              className="relative px-4 py-2 text-left text-[13px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] rounded-r-lg"
              style={{
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {isActive && (
                <motion.span
                  layoutId={`line-sb-${layoutId}`}
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-y-1 -left-[1px] w-[2px] rounded-full bg-[var(--component-accent,#007aff)]"
                  aria-hidden="true"
                />
              )}
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
