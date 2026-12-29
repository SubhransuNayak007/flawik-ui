import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * GlassButtonGroup — merged liquid glass pill group with a shared sliding
 * highlight lens that glides smoothly to the hovered or active action.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassButtonGroup({ items = [], activeId, onSelect, className = '' }) {
  const [hovered, setHovered] = useState(null);
  const reduceMotion = useReducedMotion();
  const id = useId();
  const lensId = hovered ?? activeId ?? items[0]?.id;

  return (
    <div
      role="group"
      onMouseLeave={() => setHovered(null)}
      className={`inline-flex items-center gap-0.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/65 p-1 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_14px_32px_-16px_rgba(0,0,0,0.45)] ${className}`}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeId === item.id;
        const showLens = lensId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect?.(item.id)}
            onMouseEnter={() => setHovered(item.id)}
            onFocus={() => setHovered(item.id)}
            aria-pressed={isActive}
            className={`relative flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
              isActive ? 'text-white' : 'text-[var(--text-primary)]'
            }`}
          >
            {showLens && (
              <motion.span
                layoutId={`gbg-lens-${id}`}
                transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                className={`absolute inset-0 rounded-full ${
                  isActive
                    ? 'bg-[var(--component-accent-fill,#0071eb)] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]'
                    : 'bg-[var(--elevated)] border border-[var(--border)]'
                }`}
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
