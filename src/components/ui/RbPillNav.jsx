import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbPillNav({
  items = ['All', 'Text', 'Motion', 'Cards', 'Shaders'],
  className = '',
}) {
  const layoutId = useId();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(items[0]);

  return (
    <nav
      aria-label="Category filter"
      className={`inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1 ${className}`}
    >
      {items.map((item) => {
        const isActive = active === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setActive(item)}
            className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              isActive ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 420, damping: 30 }
                }
                className="absolute inset-0 rounded-full bg-[var(--component-accent-fill,#0071eb)]"
              />
            )}
            <span className="relative z-10">{item}</span>
          </button>
        );
      })}
    </nav>
  );
}
