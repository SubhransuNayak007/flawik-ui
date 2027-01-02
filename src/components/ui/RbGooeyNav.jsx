import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function RbGooeyNav({
  items = ['Miso', 'Biscuit', 'Nori', 'Tuna'],
  className = '',
}) {
  const filterId = useId();
  const layoutId = useId();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(items[0]);

  return (
    <div className={`relative inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5 ${className}`}>
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
            />
          </filter>
        </defs>
      </svg>

      <div className="relative flex items-center gap-1">
        {items.map((item) => {
          const isActive = active === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setActive(item)}
              className={`relative z-10 cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isActive ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={layoutId}
                  transition={
                    reduced ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 24 }
                  }
                  style={{ filter: reduced ? 'none' : `url(#${filterId})` }}
                  className="absolute inset-0 -z-10 rounded-full bg-[var(--component-accent-fill,#0071eb)]"
                />
              )}
              {item}
            </button>
          );
        })}
      </div>
    </div>
  );
}
