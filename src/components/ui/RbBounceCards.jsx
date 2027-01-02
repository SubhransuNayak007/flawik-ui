import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_CARDS = [
  { id: 'miso', title: 'Miso', tag: 'Tabby' },
  { id: 'biscuit', title: 'Biscuit', tag: 'Ginger' },
  { id: 'nori', title: 'Nori', tag: 'Tuxedo' },
  { id: 'tuna', title: 'Tuna', tag: 'Calico' },
];

export default function RbBounceCards({ cards = DEFAULT_CARDS, className = '' }) {
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(null);

  return (
    <div className={`flex items-center justify-center py-6 ${className}`}>
      <div className="flex items-center -space-x-5">
        {cards.map((card, i) => {
          const isHov = hovered === i;
          const shift = hovered === null ? 0 : i < hovered ? -18 : i > hovered ? 18 : 0;
          const baseRotate = (i - (cards.length - 1) / 2) * 6;

          return (
            <motion.button
              key={card.id}
              type="button"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              animate={
                reduced
                  ? undefined
                  : {
                      x: shift,
                      y: isHov ? -14 : 0,
                      rotate: isHov ? 0 : baseRotate,
                      scale: isHov ? 1.07 : 1,
                    }
              }
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className={`relative flex h-[152px] w-[116px] cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                isHov
                  ? 'z-20 border-[var(--component-accent,#007aff)] bg-[var(--surface)]'
                  : 'border-[var(--border)] bg-[var(--elevated)]'
              }`}
            >
              <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
                {card.tag}
              </span>
              <span className="text-[15px] font-semibold text-[var(--text-primary)]">
                {card.title}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
