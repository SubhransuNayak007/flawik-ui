import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LayoutGrid, Cat, BookOpen, SlidersHorizontal } from 'lucide-react';

const DEFAULT_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'cats', label: 'Cats', icon: Cat },
  { id: 'index', label: 'Index', icon: BookOpen },
  { id: 'prefs', label: 'Prefs', icon: SlidersHorizontal },
];

/**
 * CultGradientButtonGroup — recessed monochrome dock with tactile gradient-bezel active pill.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultGradientButtonGroup({
  items = DEFAULT_ITEMS,
  defaultActive = 'cats',
  onChange,
  className = '',
}) {
  const [active, setActive] = useState(defaultActive);
  const reduced = useReducedMotion();

  const select = (id) => {
    setActive(id);
    if (onChange) onChange(id);
  };

  return (
    <div
      role="tablist"
      aria-label="Dock navigation"
      className={`inline-flex items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-1.5 shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)] ${className}`}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => select(item.id)}
            className={`relative inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
              isActive
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="cult-grad-btn-pill"
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-xl border border-[var(--border-strong)] bg-gradient-to-b from-[var(--surface)] to-[var(--elevated)] shadow-sm"
              />
            )}
            <Icon
              size={14}
              aria-hidden="true"
              className={`relative z-10 ${
                isActive ? 'text-[var(--component-accent,#007AFF)]' : ''
              }`}
            />
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
