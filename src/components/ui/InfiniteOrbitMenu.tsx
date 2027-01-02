import React, { useState } from 'react';
import { motion } from 'framer-motion';

const NODES = ['Home', 'Cards', 'AI UI', 'Motion', 'Cats', 'Docs'];

export default function InfiniteOrbitMenu() {
  const [activeIdx, setActiveIdx] = useState(0);
  const rotation = -(activeIdx / NODES.length) * 360;
  const radius = 84;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-dashed border-[var(--border-strong)] bg-[var(--elevated)]">
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          className="relative h-full w-full"
        >
          {NODES.map((label, i) => {
            const angle = (i / NODES.length) * Math.PI * 2 - Math.PI / 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const active = i === activeIdx;

            return (
              <motion.button
                key={label}
                type="button"
                onClick={() => setActiveIdx(i)}
                animate={{ rotate: -rotation }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-1 text-[11px] font-semibold shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                  active
                    ? 'border-[var(--component-accent-fill,#0071eb)] bg-[var(--component-accent-fill,#0071eb)] text-white'
                    : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
                }`}
              >
                {label}
              </motion.button>
            );
          })}
        </motion.div>

        <div className="pointer-events-none absolute flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[11px] font-semibold text-[var(--text-primary)] shadow-sm">
          {NODES[activeIdx]}
        </div>
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">Click any orbiting pill to spin it to top center.</p>
    </div>
  );
}
