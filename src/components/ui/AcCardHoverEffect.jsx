import React, { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * AcCardHoverEffect — Grid of cards with a shared Framer Motion layoutId
 * surface pill gliding seamlessly behind the hovered or focused card.
 */
export default function AcCardHoverEffect({
  items = [],
  className = '',
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const reduceMotion = useReducedMotion();
  const groupId = useId();

  return (
    <div className={`grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {items.map((item, idx) => (
        <a
          key={item.title}
          href={item.href || '#'}
          onClick={(e) => {
            if (!item.href || item.href.startsWith('#')) e.preventDefault();
          }}
          onMouseEnter={() => setHoveredIdx(idx)}
          onMouseLeave={() => setHoveredIdx(null)}
          onFocus={() => setHoveredIdx(idx)}
          onBlur={() => setHoveredIdx(null)}
          className="relative block rounded-2xl p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <AnimatePresence>
            {hoveredIdx === idx && (
              <motion.span
                layoutId={`hover-pill-${groupId}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={
                  reduceMotion
                    ? { duration: 0.01 }
                    : { type: 'spring', stiffness: 380, damping: 32 }
                }
                className="absolute inset-0 rounded-2xl border border-[var(--component-accent,#007aff)]/40 bg-[var(--sunken)]"
              />
            )}
          </AnimatePresence>

          <div className="relative z-10 h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
              {item.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {item.description}
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
