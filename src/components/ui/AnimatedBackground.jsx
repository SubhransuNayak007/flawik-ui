import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedBackground — shared layoutId sliding highlight following hover or selection.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function AnimatedBackground({ items = [], defaultValue, enableHover = true, onChange, className = '' }) {
  const layoutId = useId();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(defaultValue ?? items[0]?.id ?? '');
  const [hovered, setHovered] = useState(null);

  const current = enableHover && hovered !== null ? hovered : active;

  const pick = (id) => {
    setActive(id);
    onChange?.(id);
  };

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-1 ${className}`}
      onMouseLeave={() => setHovered(null)}
    >
      {items.map((item) => {
        const isHighlighted = current === item.id;
        const isSelected = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={isSelected}
            onMouseEnter={() => enableHover && setHovered(item.id)}
            onFocus={() => enableHover && setHovered(item.id)}
            onBlur={() => setHovered(null)}
            onClick={() => pick(item.id)}
            className="relative rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
          >
            {isHighlighted && (
              <motion.span
                layoutId={`${layoutId}-bg`}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]"
              />
            )}
            <span className={`relative z-10 ${isSelected ? 'text-[var(--component-accent)]' : 'text-[var(--text-primary)]'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
